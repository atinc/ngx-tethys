import { PlatformLocation } from '@angular/common';
import { ApplicationRef, ɵglobal, DOCUMENT } from '@angular/core';
import { fakeAsync, TestBed, tick } from '@angular/core/testing';
import { ThyScrollService } from 'ngx-tethys/core';

describe('ThyScrollService', () => {
    const TOP = 10;
    let document!: MockDocument;
    let scrollService!: ThyScrollService;

    class MockDocument {
        body = new MockElement();
        documentElement = new MockDocumentElement();
        // Needed for the `DOMTestComponentRenderer.removeAllRootElements` since it uses
        // `DOCUMENT` token to remove DOM elements.
        querySelectorAll = ɵglobal.document.querySelectorAll.bind(ɵglobal.document);
    }

    class MockDocumentElement {
        scrollTop = vi.fn().mockName('scrollTop');
    }

    class MockElement {
        scrollTop = vi.fn().mockName('scrollTop');
    }

    class MockPlatformLocation {
        hash!: string;
    }

    beforeEach(() => {
        vi.spyOn(window, 'scrollBy').mockReturnValue(undefined);
    });

    beforeEach(() => {
        TestBed.configureTestingModule({
            providers: [
                ThyScrollService,
                { provide: DOCUMENT, useClass: MockDocument },
                { provide: PlatformLocation, useClass: MockPlatformLocation }
            ]
        });

        document = TestBed.inject<MockDocument>(DOCUMENT);
        scrollService = TestBed.inject(ThyScrollService);
    });

    describe('#setScrollTop', () => {
        it(`should scroll to window ${TOP} x`, () => {
            scrollService.setScrollTop(window, TOP);
            expect(document.body.scrollTop).toBe(TOP);
            scrollService.setScrollTop(window, 0);
        });

        it(`should scroll to dom element ${TOP} x`, () => {
            const el: Element = new MockElement() as any;
            scrollService.setScrollTop(el, TOP);
            expect(el.scrollTop).toBe(TOP);
            scrollService.setScrollTop(el, 0);
        });
    });
});
