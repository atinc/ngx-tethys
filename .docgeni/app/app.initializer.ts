import { isPlatformBrowser, registerLocaleData } from '@angular/common';
import localeDe from '@angular/common/locales/de';
import localeEn from '@angular/common/locales/en';
import localeJa from '@angular/common/locales/ja';
import localeZh from '@angular/common/locales/zh';
import localeZhHans from '@angular/common/locales/zh-Hans';
import localeZhHant from '@angular/common/locales/zh-Hant';
import { MutationObserverFactory } from '@angular/cdk/observers';
import { DestroyRef, DOCUMENT, inject, PLATFORM_ID } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { DomSanitizer } from '@angular/platform-browser';
import { NavigationEnd, Router } from '@angular/router';
import { ThyI18nService } from 'ngx-tethys/i18n';
import { ThyIconRegistry } from 'ngx-tethys/icon';
import { ThyTheme, ThyThemeStore } from 'ngx-tethys/core';
import { TinyDate } from 'ngx-tethys/util';

registerLocaleData(localeZh, 'zh');
registerLocaleData(localeZhHans, 'zh-Hans');
registerLocaleData(localeZhHant, 'zh-Hant');
registerLocaleData(localeEn, 'en');
registerLocaleData(localeJa, 'ja');
registerLocaleData(localeDe, 'de');

export function initializeApp() {
    const iconRegistry = inject(ThyIconRegistry);
    const sanitizer = inject(DomSanitizer);
    const router = inject(Router);
    const destroyRef = inject(DestroyRef);
    const i18n = inject(ThyI18nService);
    const thyThemeStore = inject(ThyThemeStore);
    const document = inject(DOCUMENT);
    const platformId = inject(PLATFORM_ID);

    const iconSvgUrl = `assets/icons/defs/svg/sprite.defs.svg`;
    iconRegistry.addSvgIconSet(sanitizer.bypassSecurityTrustResourceUrl(iconSvgUrl));

    syncThemeFromDocument(thyThemeStore, document);
    if (isPlatformBrowser(platformId)) {
        observeTheme(thyThemeStore, document, destroyRef);
    }

    router.events.pipe(takeUntilDestroyed(destroyRef)).subscribe(event => {
        if (event instanceof NavigationEnd) {
            const localeId = router.url.split('/')[1];
            i18n.setLocale(localeId);
            TinyDate.setDefaultLocale(localeId);
        }
    });
}

function readDocumentTheme(document: Document): ThyTheme {
    return document.documentElement?.getAttribute('theme') === ThyTheme.dark ? ThyTheme.dark : ThyTheme.light;
}

function syncThemeFromDocument(thyThemeStore: ThyThemeStore, document: Document) {
    thyThemeStore.setTheme(readDocumentTheme(document));
}

function observeTheme(thyThemeStore: ThyThemeStore, document: Document, destroyRef: DestroyRef) {
    const root = document.documentElement;
    if (!root) {
        return;
    }

    const observer = new MutationObserverFactory().create(mutations => {
        for (const mutation of mutations ?? []) {
            if (mutation.type === 'attributes' && mutation.attributeName === 'theme') {
                syncThemeFromDocument(thyThemeStore, document);
            }
        }
    });
    if (!observer) {
        return;
    }

    observer.observe(root, {
        attributes: true,
        attributeFilter: ['theme']
    });
    destroyRef.onDestroy(() => observer.disconnect());
}
