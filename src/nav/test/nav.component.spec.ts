import { OverlayContainer } from '@angular/cdk/overlay';
import { provideHttpClient, withXhr } from '@angular/common/http';
import { Component, DebugElement, ElementRef, OnInit, QueryList, ViewChild, ViewChildren, ChangeDetectorRef } from '@angular/core';
import { ComponentFixture, fakeAsync, TestBed, tick } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { provideAnimations } from '@angular/platform-browser/animations';
import { Router, RouterModule, Routes } from '@angular/router';
import { ThyIconModule } from 'ngx-tethys/icon';
import { ThyNav, ThyNavHorizontal, ThyNavItemDirective, ThyNavModule, ThyNavSize, ThyNavType } from 'ngx-tethys/nav';
import { ThyPopoverConfig } from 'ngx-tethys/popover';
import { bypassSanitizeProvider, dispatchFakeEvent, injectDefaultSvgIconSet } from 'ngx-tethys/testing';
import { Subject } from 'rxjs';

const NAV_CLASS = `thy-nav`;
const NAV_LINK_CLASS = `thy-nav-item`;

@Component({
    selector: 'app-nav-basic',
    template: `
        <thy-nav
            [thyVariant]="type"
            [thySize]="size"
            [thyFill]="isFill"
            [thyVertical]="isVertical"
            [thyHorizontal]="horizontal"
            class="custom-nav"
            [thyExtra]="extra">
            <a thyNavItem thyNavItemActive="true">Link1</a>
            <a thyNavItem><thy-icon thyName="filter"></thy-icon>Link2</a>
            <a thyNavItem thyNavItemDisabled="true" id="disabled">Link3</a>
        </thy-nav>
        <ng-template #extra>
            <a href="javascript:;">Extra</a>
        </ng-template>
    `,
    imports: [ThyNavModule, ThyIconModule]
})
export class NavBasicComponent implements OnInit {
    type!: ThyNavType;

    size!: ThyNavSize;

    isFill = false;

    isVertical = false;

    horizontal!: ThyNavHorizontal;

    constructor() {}

    ngOnInit(): void {}
}

@Component({
    selector: 'app-nav-legacy-type',
    template: ` <thy-nav [thyType]="type"></thy-nav> `,
    imports: [ThyNavModule]
})
export class NavLegacyTypeComponent {
    type: ThyNavType = 'tabs';
}

@Component({
    selector: 'app-nav-basic',
    template: `
        <thy-nav
            [thyVariant]="type"
            [thySize]="size"
            [thyFill]="isFill"
            [thyVertical]="isVertical"
            [thyHorizontal]="horizontal"
            [thyResponsive]="responsive"
            [thyPopoverOptions]="popoverOptions"
            class="custom-nav"
            style="width: 100px;height: 50px;display:block">
            @for (item of navLinks; track $index; let i = $index) {
                <a class="test-link" thyNavItem [thyNavItemActive]="item.isActive" [routerLink]="[item.name]" routerLinkActive="active">{{
                    item.name
                }}</a>
            }
        </thy-nav>
    `,
    styles: [
        `
            .thy-nav--vertical .thy-nav-item {
                display: block;
            }
        `
    ],
    imports: [ThyNavModule, ThyIconModule, RouterModule]
})
export class NavResponsiveComponent implements OnInit {
    type!: ThyNavType;

    size!: ThyNavSize;

    isFill = false;

    isVertical = false;

    horizontal!: ThyNavHorizontal;

    responsive = false;

    navLinks = [{ name: 'nav' }, { name: 'link2' }, { name: 'link3' }];

    popoverOptions: ThyPopoverConfig | null = null;

    @ViewChildren(ThyNavItemDirective)
    links!: ThyNavItemDirective[];

    @ViewChildren(ThyNavItemDirective, { read: ElementRef })
    linksElement!: QueryList<ElementRef>;

    @ViewChild(ThyNav)
    nav!: ThyNav;

    constructor() {}

    ngOnInit(): void {}
}

@Component({
    selector: 'app-nav-basic',
    template: ``
})
export class NavRouteComponent {}

const routes: Routes = [
    {
        path: 'link2',
        component: NavRouteComponent,
        data: {
            path: 'two'
        }
    }
];

describe(`thy-nav`, () => {
    const fakeResizeObserver = new Subject();

    beforeEach(() => {
        TestBed.configureTestingModule({
            imports: [RouterModule.forRoot(routes)],
            providers: [bypassSanitizeProvider, provideHttpClient(withXhr()), provideAnimations()]
        });
        TestBed.compileComponents();
        injectDefaultSvgIconSet();
    });

    describe('basic', () => {
        let fixture!: ComponentFixture<NavBasicComponent>;
        let navDebugElement!: DebugElement;
        let navElement!: HTMLElement;

        beforeEach(() => {
            fixture = TestBed.createComponent(NavBasicComponent);
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            navDebugElement = fixture.debugElement.query(By.directive(ThyNav));
            navElement = navDebugElement.nativeElement;
        });

        it(`should get correct class for default nav`, () => {
            expect(navDebugElement).toBeTruthy();
            expect(navElement).toBeTruthy();
            expect(navElement.classList.contains(NAV_CLASS)).toEqual(true);
            expect(navElement.classList.contains('thy-nav-pulled')).toEqual(true);
            expect(navElement.classList.contains('custom-nav')).toEqual(true);
        });

        it(`should get correct nav items`, () => {
            const links = navDebugElement.queryAll(By.directive(ThyNavItemDirective));
            expect(links).toBeTruthy();
            expect(links.length).toEqual(3);
            const activeLink: HTMLElement = links[0].nativeElement;
            const link2: HTMLElement = links[1].nativeElement;
            expect(activeLink.textContent).toContain('Link1');
            expect(activeLink.classList.contains(NAV_LINK_CLASS)).toEqual(true);
            expect(activeLink.classList.contains('active')).toEqual(true);

            expect(link2.textContent).toContain('Link2');
            expect(link2.classList.contains(NAV_LINK_CLASS)).toEqual(true);
            expect(link2.classList.contains('active')).toEqual(false);
        });

        it(`should set extra success`, () => {
            const extraElement = navElement.querySelector('.thy-nav-extra');
            expect(extraElement).toBeTruthy();
            expect(extraElement?.textContent).toContain('Extra');
        });

        it(`should set disabled class when thyNavItemDisabled is true`, () => {
            const disabledLink = navDebugElement.query(By.css('#disabled')).nativeElement;

            expect(disabledLink.textContent).toContain('Link3');
            expect(disabledLink.classList.contains(NAV_LINK_CLASS)).toEqual(true);
            expect(disabledLink.classList.contains('disabled')).toEqual(true);
        });

        it(`should get correct class when input thyVariant`, () => {
            ['pulled', 'pills', 'tabs', 'card', 'lite', 'primary', 'secondary', 'thirdly', 'secondary-divider'].forEach(type => {
                fixture.debugElement.componentInstance.type = type;
                fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
                fixture.detectChanges();
                expect(navElement.classList.contains(NAV_CLASS)).toEqual(true);
                expect(navElement.classList.contains(`thy-nav-${type}`)).toEqual(true);
            });
        });

        it(`should get correct class when input deprecated thyType`, () => {
            const legacyFixture = TestBed.createComponent(NavLegacyTypeComponent);
            legacyFixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            legacyFixture.detectChanges();
            const element: HTMLElement = legacyFixture.debugElement.query(By.directive(ThyNav)).nativeElement;
            expect(element.classList.contains('thy-nav-tabs')).toEqual(true);

            ['pulled', 'pills', 'lite', 'primary', 'secondary', 'thirdly', 'secondary-divider'].forEach(type => {
                legacyFixture.componentInstance.type = type as ThyNavType;
                legacyFixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
                legacyFixture.detectChanges();
                expect(element.classList.contains(`thy-nav-${type}`)).toEqual(true);
            });
        });

        it(`should get correct class when input size`, () => {
            ['lg', 'sm'].forEach(size => {
                fixture.debugElement.componentInstance.size = size;
                fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
                fixture.detectChanges();
                expect(navElement.classList.contains(NAV_CLASS)).toEqual(true);
                expect(navElement.classList.contains(`thy-nav-${size}`)).toEqual(true);
            });
        });

        it(`should get correct class when is fill`, () => {
            fixture.debugElement.componentInstance.isFill = true;
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            expect(navElement.classList.contains(NAV_CLASS)).toEqual(true);
            expect(navElement.classList.contains(`thy-nav--fill`)).toEqual(true);
        });

        it(`should get correct class when is vertical`, () => {
            fixture.debugElement.componentInstance.isVertical = true;
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            expect(navElement.classList.contains(NAV_CLASS)).toEqual(true);
            expect(navElement.classList.contains(`thy-nav--vertical`)).toEqual(true);
        });

        it(`should get correct class when input thyHorizontal`, () => {
            const navHorizontalClassesMap: Record<string, string> = {
                left: '',
                center: 'justify-content-center',
                end: 'justify-content-end'
            };

            ['center', 'end'].forEach((item: string) => {
                fixture.debugElement.componentInstance.horizontal = item;
                fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
                fixture.detectChanges();
                const navListElement: HTMLElement = navDebugElement.nativeElement.querySelector('.thy-nav-list');
                expect(navDebugElement.nativeElement.classList.contains(NAV_CLASS)).toEqual(true);
                expect(navListElement.classList.contains(navHorizontalClassesMap[item])).toEqual(true);
            });
        });

        it('should get correct default value for thyPopoverOptions', () => {
            expect(navDebugElement.componentInstance.thyPopoverOptions()).toBe(null);
        });
    });

    describe('responsive', () => {
        let overlayContainer!: OverlayContainer;
        let fixture!: ComponentFixture<NavResponsiveComponent>;

        beforeEach(() => {
            fixture = TestBed.createComponent(NavResponsiveComponent);
            overlayContainer = TestBed.inject(OverlayContainer);
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            fixture.debugElement.componentInstance.responsive = true;
            vi.spyOn(fixture.componentInstance.nav, 'createResizeObserver').mockReturnValue(fakeResizeObserver);
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
        });

        afterEach(() => {
            overlayContainer.ngOnDestroy();
        });

        it('should show more when responsive and overflow in horizontal direction', fakeAsync(() => {
            spyLinksAndNavOffset(fixture.componentInstance.links, fixture.componentInstance.nav);
            fakeResizeObserver.next({});
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            tick(300);
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            const moreBtn: DebugElement = fixture.debugElement.query(By.css('.thy-nav-more-container'));
            expect(moreBtn).toBeTruthy();
            expect(moreBtn.nativeElement.classList.contains('d-none')).toBeFalsy();
            expect(fixture.debugElement.queryAll(By.css('.thy-nav-item-hidden')).length).toEqual(2);
        }));

        it('should active moreBtn when hidden link is active', fakeAsync(() => {
            fixture.debugElement.componentInstance.navLinks = [{ name: 'link1' }, { name: 'link2', isActive: true }, { name: 'link3' }];
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();

            spyLinksAndNavOffset(fixture.componentInstance.links, fixture.componentInstance.nav);
            fakeResizeObserver.next({});
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            tick(300);
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            const moreBtn: DebugElement = fixture.debugElement.query(By.css('.thy-nav-more-container'));
            expect(moreBtn).toBeTruthy();
            expect(moreBtn.nativeElement.classList.contains('d-none')).toBeFalsy();
            expect(moreBtn.nativeElement.classList.contains('active')).toBeTruthy();
        }));

        it('should active moreBtn when hidden link router is active', async () => {
            const router: Router = TestBed.inject(Router);
            router.initialNavigation();
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            await router.navigate(['.', 'link2']);
            spyLinksAndNavOffset(fixture.componentInstance.links, fixture.componentInstance.nav);
            fakeResizeObserver.next({});
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            await new Promise(resolve => setTimeout(resolve, 300));
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();

            const moreBtn: DebugElement = fixture.debugElement.query(By.css('.thy-nav-more-container'));
            expect(moreBtn).toBeTruthy();
            expect(moreBtn.nativeElement.classList.contains('d-none')).toBeFalsy();
            expect(moreBtn.nativeElement.classList.contains('active')).toBeTruthy();
        });

        it('should show more when responsive and overflow in vertical direction', fakeAsync(() => {
            fixture.debugElement.componentInstance.isVertical = true;
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            spyLinksAndNavOffset(fixture.componentInstance.links, fixture.componentInstance.nav);
            fakeResizeObserver.next({});
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            tick(300);
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            const moreBtn: DebugElement = fixture.debugElement.query(By.css('.thy-nav-more-container'));
            expect(moreBtn).toBeTruthy();
            expect(moreBtn.nativeElement.classList.contains('d-none')).toBeFalsy();
            expect(fixture.debugElement.queryAll(By.css('.thy-nav-item-hidden')).length).toEqual(2);
        }));

        it('should hidden moreBtn when has not navLinks', fakeAsync(() => {
            fixture.debugElement.componentInstance.navLinks = [];

            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            tick(300);
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();

            const moreBtn: DebugElement = fixture.debugElement.query(By.css('.thy-nav-more-container'));
            expect(moreBtn).toBeTruthy();
            expect(moreBtn.nativeElement.classList.contains('d-none')).toBeTruthy();
            expect(fixture.debugElement.queryAll(By.css('.test-link')).length).toEqual(0);
        }));

        it('should show all navLinks when change navLinks', fakeAsync(() => {
            spyLinksAndNavOffset(fixture.componentInstance.links, fixture.componentInstance.nav);
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            tick(300);
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            fixture.debugElement.componentInstance.navLinks = [...fixture.debugElement.componentInstance.navLinks, { name: 'link4' }];
            fakeResizeObserver.next({});
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            tick(300);
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            const moreBtn: DebugElement = fixture.debugElement.query(By.css('.thy-nav-more-container'));
            expect(moreBtn).toBeTruthy();
            expect(moreBtn.nativeElement.classList.contains('d-none')).toBeFalsy();
            expect(fixture.debugElement.queryAll(By.css('.test-link')).length).toEqual(
                fixture.debugElement.componentInstance.navLinks.length
            );
        }));

        it('should show hidden links when click moreBtn', fakeAsync(() => {
            spyLinksAndNavOffset(fixture.componentInstance.links, fixture.componentInstance.nav);
            fakeResizeObserver.next({});
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            tick(300);
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            const moreBtn: DebugElement = fixture.debugElement.query(By.css('.thy-nav-more-container'));
            dispatchFakeEvent(moreBtn.nativeElement, 'click');

            const popover = overlayContainer.getContainerElement().querySelector('thy-popover-container');
            expect(popover).toBeTruthy();
            expect(popover?.querySelectorAll('.dropdown-menu-item').length).toEqual(2);
        }));

        it('should support set thyPopoverOptions insideClosable', fakeAsync(() => {
            fixture.debugElement.componentInstance.popoverOptions = { insideClosable: false };
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            const navDebugElement = fixture.debugElement.query(By.directive(ThyNav));
            expect(navDebugElement.componentInstance.thyPopoverOptions()).toEqual({ insideClosable: false });
        }));

        it('should call item event when click navLink in more popover', fakeAsync(() => {
            spyLinksAndNavOffset(fixture.componentInstance.links, fixture.componentInstance.nav);
            fakeResizeObserver.next({});
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            tick(300);
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            const moreBtn: DebugElement = fixture.debugElement.query(By.css('.thy-nav-more-container'));
            dispatchFakeEvent(moreBtn.nativeElement, 'click');
            const popover = overlayContainer.getContainerElement().querySelector('thy-popover-container');
            const link = popover?.querySelectorAll('.dropdown-menu-item')[0];
            const linkSpy = vi.spyOn(fixture.componentInstance.linksElement.toArray()[1].nativeElement, 'click').mockReturnValue(undefined);
            dispatchFakeEvent(link!, 'click');
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            expect(linkSpy).toHaveBeenCalled();
        }));
    });
});

function spyLinksAndNavOffset(links: ThyNavItemDirective[], nav: ThyNav) {
    (links || []).forEach((link, index) => {
        link.offset.set({
            width: 30,
            height: 30,
            left: 30 * index,
            top: 30 * index
        });
    });

    vi.spyOn(nav['elementRef'].nativeElement, 'offsetWidth', 'get').mockReturnValue(70);
    vi.spyOn(nav['elementRef'].nativeElement, 'offsetHeight', 'get').mockReturnValue(70);
    vi.spyOn(nav['elementRef'].nativeElement, 'offsetLeft', 'get').mockReturnValue(0);
    vi.spyOn(nav['elementRef'].nativeElement, 'offsetTop', 'get').mockReturnValue(0);
}
