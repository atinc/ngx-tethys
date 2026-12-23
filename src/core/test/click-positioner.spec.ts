import { inject, TestBed, fakeAsync, ComponentFixture, flush } from '@angular/core/testing';
import { NgModule, Component, OnDestroy, inject as coreInject, ChangeDetectorRef } from '@angular/core';
import { ThyClickPositioner } from 'ngx-tethys/core';
import { Subscription, Observable } from 'rxjs';
import { dispatchFakeEvent, dispatchMouseEvent } from 'ngx-tethys/testing';

describe('ClickDispatcher', () => {
    beforeEach(() => {
        TestBed.configureTestingModule({});
        TestBed.compileComponents();
    });

    let clickPositioner!: ThyClickPositioner;
    let fixture!: ComponentFixture<ClickPositionerComponent>;

    beforeEach(inject([ThyClickPositioner], (_clickPositioner: ThyClickPositioner) => {
        clickPositioner = _clickPositioner;

        fixture = TestBed.createComponent(ClickPositionerComponent);
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
    }));

    it('should not execute the global events in the Angular zone', () => {
        expect(clickPositioner.lastClickPosition).toBeUndefined();
        dispatchFakeEvent(document, 'click', false);

        expect(fixture.ngZone!.isStable).toBe(true);
    });

    it('should has value for lastClickPosition from the global click', () => {
        expect(clickPositioner.lastClickPosition).toBeUndefined();
        dispatchMouseEvent(document, 'click', 100, 200);
        expect(clickPositioner.lastClickPosition).toEqual({
            x: 100,
            y: 200
        });
    });

    it('should execute runTaskUseLastPosition expected right position from the global click ', fakeAsync(() => {
        dispatchMouseEvent(document, 'click', 100, 200);
        expect(clickPositioner.lastClickPosition).toBeTruthy();

        const completeSpy = jasmine.createSpy('complete spy');
        clickPositioner.runTaskUseLastPosition(position => {
            expect(position).toEqual({
                x: 100,
                y: 200
            });
            completeSpy.call(position);
        });
        flush();
        expect(completeSpy).toHaveBeenCalled();
    }));
});

/** Simple component that contains a large div and can be scrolled. */
@Component({ template: ` <div></div> ` })
class ClickPositionerComponent implements OnDestroy {
    clickPositioner = coreInject(ThyClickPositioner);

    clicked = 0;
    subscription: Subscription | null = null;
    clicked$!: Observable<Event>;
    constructor() {
        const clickPositioner = this.clickPositioner;

        clickPositioner.initialize();
    }

    ngOnDestroy(): void {
        if (this.subscription) {
            this.subscription.unsubscribe();
            this.subscription = null;
        }
    }
}

const TEST_COMPONENTS = [ClickPositionerComponent];
@NgModule({
    imports: [...TEST_COMPONENTS],
    providers: [ClickPositionerComponent],
    exports: TEST_COMPONENTS
})
class ClickPositionerTestModule {}
