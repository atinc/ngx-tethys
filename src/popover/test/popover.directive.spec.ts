import { FocusMonitor } from '@angular/cdk/a11y';
import { OverlayContainer } from '@angular/cdk/overlay';
import { Platform } from '@angular/cdk/platform';
import { Component, DebugElement, ElementRef, ViewChild, inject as coreInject, ChangeDetectorRef } from '@angular/core';
import { ComponentFixture, TestBed, fakeAsync, flush, inject, tick } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { provideNoopAnimations } from '@angular/platform-browser/animations';
import { provideTethys, withGlobalConfig } from 'ngx-tethys';
import { dispatchMouseEvent, dispatchTouchEvent } from 'ngx-tethys/testing';
import { ThyPlacement } from 'ngx-tethys/core';
import { ThyPopoverDirective, ThyPopoverModule } from 'ngx-tethys/popover';
import { provideHttpClient, withXhr } from '@angular/common/http';

@Component({
    selector: 'thy-demo-popover-basic',
    template: `
        <button
            thyButton="primary"
            [thyPopover]="template"
            [thyTrigger]="trigger"
            [thyPlacement]="placement"
            [thyConfig]="config"
            [thyShowDelay]="showDelay"
            [thyHideDelay]="hideDelay">
            Use Template
        </button>
        <ng-template #template> 恩，这是一个 Template </ng-template>
    `,
    imports: [ThyPopoverDirective]
})
class ThyDemoVisiblePopoverComponent {
    elementRef = coreInject<ElementRef<HTMLElement>>(ElementRef);

    @ViewChild(ThyPopoverDirective, { static: true }) popover: ThyPopoverDirective;

    placement: ThyPlacement = 'bottom';
    trigger = 'hover';
    showDelay = 1000;
    hideDelay = 1000;
    config = {
        panelClass: 'demo-popover'
    };
}

describe(`ThyTooltip`, () => {
    let overlayContainer!: OverlayContainer;
    let overlayContainerElement!: HTMLElement;
    let platform: { IOS: boolean; isBrowser: boolean; ANDROID: boolean };

    beforeEach(fakeAsync(() => {
        platform = { IOS: false, isBrowser: true, ANDROID: false };

        TestBed.configureTestingModule({
            imports: [ThyPopoverModule],
            providers: [provideHttpClient(withXhr()), provideNoopAnimations(), { provide: Platform, useFactory: () => platform }]
        });

        TestBed.compileComponents();

        inject([OverlayContainer, FocusMonitor], (oc: OverlayContainer, fm: FocusMonitor) => {
            overlayContainer = oc;
            overlayContainerElement = oc.getContainerElement();
        })();
    }));

    afterEach(inject([OverlayContainer], (currentOverlayContainer: OverlayContainer) => {
        // Since we're resetting the testing module in some of the tests,
        // we can potentially have multiple overlay containers.
        currentOverlayContainer.ngOnDestroy();
        overlayContainer.ngOnDestroy();
    }));

    describe(`popover directive`, () => {
        let fixture!: ComponentFixture<ThyDemoVisiblePopoverComponent>;
        let popoverDirective!: ThyPopoverDirective;
        let buttonDebugElement!: DebugElement;
        let buttonElement!: HTMLElement;

        function getPopoverVisible() {
            return popoverDirective.popoverOpened;
        }

        beforeEach(() => {
            fixture = TestBed.createComponent(ThyDemoVisiblePopoverComponent);
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            buttonDebugElement = fixture.debugElement.query(By.css('button'));
            buttonElement = buttonDebugElement.nativeElement;
            popoverDirective = buttonDebugElement.injector.get<ThyPopoverDirective>(ThyPopoverDirective);
        });

        it('popover visible', fakeAsync(() => {
            dispatchMouseEvent(buttonElement, 'mouseenter');
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            flush();
            expect(getPopoverVisible()).toBe(true);

            let container = overlayContainerElement.querySelector('.thy-popover-container');
            dispatchMouseEvent(buttonElement, 'mouseleave');
            dispatchMouseEvent(container, 'mouseenter');

            flush();
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            flush();
            expect(getPopoverVisible()).toBe(true);

            dispatchMouseEvent(container, 'mouseleave');
            flush();
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            flush();
            expect(getPopoverVisible()).toBe(false);

            // trigger again
            dispatchMouseEvent(buttonElement, 'mouseenter');
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            flush();
            expect(getPopoverVisible()).toBe(true);

            container = overlayContainerElement.querySelector('.thy-popover-container');
            dispatchMouseEvent(buttonElement, 'mouseleave');
            dispatchMouseEvent(container, 'mouseenter');

            flush();
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            flush();
            expect(getPopoverVisible()).toBe(true);

            dispatchMouseEvent(container, 'mouseleave');
            flush();
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            flush();
            expect(getPopoverVisible()).toBe(false);
        }));

        it('should show popover delay 1000ms', fakeAsync(() => {
            dispatchMouseEvent(buttonElement, 'mouseenter');
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            tick(500);
            expect(getPopoverVisible()).toBe(false);
            tick(500);
            expect(getPopoverVisible()).toBe(true);
        }));

        it('should clear showTimeout when hide popover', fakeAsync(() => {
            dispatchMouseEvent(buttonElement, 'mouseenter');
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            tick(500);

            dispatchMouseEvent(buttonElement, 'mouseleave');
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            tick(500);
            expect(getPopoverVisible()).toBe(false);
        }));

        it('should clear hideTimeout when trigger show popover', fakeAsync(() => {
            dispatchMouseEvent(buttonElement, 'mouseenter');
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            flush();
            expect(getPopoverVisible()).toBe(true);

            dispatchMouseEvent(buttonElement, 'mouseleave');
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            tick(500);

            dispatchMouseEvent(buttonElement, 'mouseenter');
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            tick(1000);
            expect(getPopoverVisible()).toBe(true);
        }));
    });
});

@Component({
    selector: 'thy-demo-popover-basic',
    template: `
        <button
            thyButton="primary"
            [thyPopover]="template"
            [thyTrigger]="trigger"
            [thyPlacement]="placement"
            [thyConfig]="config"
            [thyShowDelay]="showDelay"
            [thyHideDelay]="hideDelay"
            [thyDisabled]="disabled">
            Use Template
        </button>
        <ng-template #template> 恩，这是一个 Template </ng-template>
    `,
    imports: [ThyPopoverDirective]
})
class TestPopoverDirectiveClickComponent {
    elementRef = coreInject<ElementRef<HTMLElement>>(ElementRef);

    @ViewChild(ThyPopoverDirective, { static: true }) popover: ThyPopoverDirective;

    placement: ThyPlacement = 'bottom';
    trigger = 'click';
    showDelay = 0;
    hideDelay = 0;
    config = {
        panelClass: 'demo-popover'
    };
    disabled = false;
}

describe(`ThyPopoverDirective`, () => {
    let overlayContainer!: OverlayContainer;
    let overlayContainerElement!: HTMLElement;
    let platform: { IOS: boolean; isBrowser: boolean; ANDROID: boolean };
    let popoverDirective!: ThyPopoverDirective;
    let fixture!: ComponentFixture<TestPopoverDirectiveClickComponent>;
    let buttonDebugElement!: DebugElement;
    let buttonElement!: HTMLElement;

    function getPopoverVisible() {
        return popoverDirective.popoverOpened;
    }

    beforeEach(fakeAsync(() => {
        platform = { IOS: false, isBrowser: true, ANDROID: false };

        TestBed.configureTestingModule({
            imports: [ThyPopoverModule],
            providers: [
                provideHttpClient(withXhr()),
                provideNoopAnimations(),
                { provide: Platform, useFactory: () => platform },
                provideTethys(
                    withGlobalConfig({
                        overlay: {
                            flexiblePosition: false
                        }
                    })
                )
            ]
        });

        TestBed.compileComponents();

        inject([OverlayContainer, FocusMonitor], (oc: OverlayContainer, fm: FocusMonitor) => {
            overlayContainer = oc;
            overlayContainerElement = oc.getContainerElement();
        })();
    }));

    afterEach(inject([OverlayContainer], (currentOverlayContainer: OverlayContainer) => {
        currentOverlayContainer.ngOnDestroy();
        overlayContainer.ngOnDestroy();
    }));

    describe(`popover directive`, () => {
        beforeEach(() => {
            fixture = TestBed.createComponent(TestPopoverDirectiveClickComponent);
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            buttonDebugElement = fixture.debugElement.query(By.css('button'));
            buttonElement = buttonDebugElement.nativeElement;
            popoverDirective = buttonDebugElement.injector.get<ThyPopoverDirective>(ThyPopoverDirective);
        });

        it('should show popover when click trigger', fakeAsync(() => {
            dispatchMouseEvent(buttonElement, 'click');
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            flush();
            expect(getPopoverVisible()).toBe(true);
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            tick(100);
        }));

        it('should inherit flexiblePosition from global overlay config', fakeAsync(() => {
            dispatchMouseEvent(buttonElement, 'click');
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            flush();
            const popoverRef = (popoverDirective as any).popoverRef;
            const positionStrategy = popoverRef.getOverlayRef().getConfig().positionStrategy as any;

            expect(positionStrategy._preferredPositions.length).toEqual(1);
        }));

        it('should not show popover when `thyDisabled = true` is set', fakeAsync(() => {
            fixture.componentInstance.trigger = 'hover';
            fixture.componentInstance.disabled = true;
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            flush();

            dispatchMouseEvent(buttonElement, 'mouseenter');
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            tick(500);
            expect(getPopoverVisible()).toBe(false);
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            tick(100);
        }));

        it('should not be shown popover when `thyDisabled = true` and in deferred mode', fakeAsync(() => {
            fixture.componentInstance.trigger = 'hover';
            fixture.componentInstance.showDelay = 2000;
            fixture.componentInstance.showDelay = 1000;
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            flush();

            dispatchMouseEvent(buttonElement, 'mouseenter');
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();

            fixture.componentInstance.disabled = true;
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            tick(2500);

            expect(getPopoverVisible()).toBe(false);
        }));
    });

    describe(`for touch usage`, () => {
        beforeEach(() => {
            platform.ANDROID = true;
            fixture = TestBed.createComponent(TestPopoverDirectiveClickComponent);
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            buttonDebugElement = fixture.debugElement.query(By.css('button'));
            buttonElement = buttonDebugElement.nativeElement;
            popoverDirective = buttonDebugElement.injector.get<ThyPopoverDirective>(ThyPopoverDirective);
        });

        it('should show the popover for tap', fakeAsync(() => {
            expect(getPopoverVisible()).toBe(false);
            dispatchTouchEvent(buttonElement, 'touchstart');
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            tick(100); // tap time
            dispatchTouchEvent(buttonElement, 'touchend');
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            tick(100);
            expect(getPopoverVisible()).toBe(true);
            flush();
        }));

        it('should show the popover for long press', fakeAsync(() => {
            expect(getPopoverVisible()).toBe(false);
            dispatchTouchEvent(buttonElement, 'touchstart');
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            tick(600); // default long press time is 500
            expect(getPopoverVisible()).toBe(true);
            flush();
        }));

        it('should not prevent the default action on touchstart', () => {
            const event = dispatchTouchEvent(buttonElement, 'touchstart');
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            expect(event.defaultPrevented).toBe(false);
        });

        it('should not close with auto close', fakeAsync(() => {
            dispatchTouchEvent(buttonElement, 'touchstart');
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            tick(100);
            dispatchTouchEvent(buttonElement, 'touchend');
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            tick(100);
            expect(getPopoverVisible()).toBe(true);
            tick(2000);
            expect(getPopoverVisible()).toBe(true);
        }));

        it('should close on touchmove', fakeAsync(() => {
            dispatchTouchEvent(buttonElement, 'touchstart');
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            tick(100);
            expect(getPopoverVisible()).toBe(false);

            dispatchTouchEvent(buttonElement, 'touchmove');
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            tick(100); // touch moving
            expect(getPopoverVisible()).toBe(false);

            dispatchTouchEvent(buttonElement, 'touchend');
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            tick(100);
            expect(getPopoverVisible()).toBe(false);
        }));
    });
});
