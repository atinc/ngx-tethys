import 'zone.js/plugins/vitest-patch';
import { provideZoneChangeDetection } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { debounce, interval } from 'rxjs';
import { setPrintErrorWhenIconNotFound } from './icon';
import { setWarnDeprecation } from './util';

installJsdomPolyfills();

const originalConfigureTestingModule = TestBed.configureTestingModule;
TestBed.configureTestingModule = moduleDef => {
    return originalConfigureTestingModule.call(TestBed, {
        ...moduleDef,
        providers: [...(moduleDef.providers || []), provideZoneChangeDetection()]
    });
};

/**
 * mock debounceTime for issue https://github.com/angular/angular/issues/44351
 */
(globalThis as unknown as Record<string, (time: number) => ReturnType<typeof debounce>>).__ngxTethysDebounceTime = (
    time: number
) => {
    return debounce(() => interval(time));
};

setPrintErrorWhenIconNotFound(false);
setWarnDeprecation(false);

function installJsdomPolyfills() {
    // jsdom does not implement innerText. Components such as thy-button snapshot it
    // when entering a loading state, and many specs assert on the rendered text.
    if (!Object.getOwnPropertyDescriptor(HTMLElement.prototype, 'innerText')) {
        Object.defineProperty(HTMLElement.prototype, 'innerText', {
            configurable: true,
            get(this: HTMLElement) {
                return readInnerText(this);
            },
            set(this: HTMLElement, value: string) {
                this.textContent = value ?? '';
            }
        });
    }

    if (!Object.getOwnPropertyDescriptor(HTMLElement.prototype, 'isContentEditable')) {
        Object.defineProperty(HTMLElement.prototype, 'isContentEditable', {
            configurable: true,
            get(this: HTMLElement) {
                let node: HTMLElement | null = this.parentElement;
                const ownValue = this.getAttribute('contenteditable');
                if (ownValue === '' || ownValue === 'true' || ownValue === 'plaintext-only') {
                    return true;
                }
                if (ownValue === 'false') {
                    return false;
                }
                while (node) {
                    const value = node.getAttribute('contenteditable');
                    if (value === '' || value === 'true' || value === 'plaintext-only') {
                        return true;
                    }
                    if (value === 'false') {
                        return false;
                    }
                    node = node.parentElement;
                }
                return false;
            }
        });
    }

    if (typeof globalThis.ResizeObserver === 'undefined') {
        globalThis.ResizeObserver = class {
            observe() {}
            unobserve() {}
            disconnect() {}
        } as typeof ResizeObserver;
    }

    if (typeof Element.prototype.scrollIntoView !== 'function') {
        Element.prototype.scrollIntoView = function () {};
    }

    if (typeof Element.prototype.scrollTo !== 'function') {
        Element.prototype.scrollTo = function () {};
    }

    if (typeof globalThis.DataTransfer === 'undefined') {
        globalThis.DataTransfer = class {
            dropEffect = 'none';
            effectAllowed = 'all';
            files = [] as unknown as FileList;
            items = [] as unknown as DataTransferItemList;
            types: string[] = [];
            clearData() {}
            getData() {
                return '';
            }
            setData() {}
            setDragImage() {}
        } as typeof DataTransfer;
    }
}

function readInnerText(element: HTMLElement): string {
    const parts: string[] = [];
    const visit = (node: Node) => {
        if (node.nodeType === Node.TEXT_NODE) {
            parts.push(node.textContent ?? '');
            return;
        }
        if (node.nodeType !== Node.ELEMENT_NODE) {
            return;
        }
        const child = node as HTMLElement;
        const tag = child.tagName;
        if (tag === 'SCRIPT' || tag === 'STYLE' || tag === 'NOSCRIPT') {
            return;
        }
        if (tag === 'BR') {
            parts.push('\n');
            return;
        }
        child.childNodes.forEach(visit);
    };
    element.childNodes.forEach(visit);
    // Chrome innerText collapses ASCII whitespace and trims the rendered text.
    return parts
        .join('')
        .replace(/[^\S\n]+/g, ' ')
        .replace(/ ?\n ?/g, '\n')
        .trim();
}
