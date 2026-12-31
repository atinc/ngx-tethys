import { inject, TestBed, fakeAsync, ComponentFixture, tick } from '@angular/core/testing';
import { NgModule, Component, OnDestroy, inject as coreInject, ChangeDetectorRef } from '@angular/core';
import { dispatchFakeEvent } from '@tethys/cdk/testing';
import { ThyClickDispatcher } from '@tethys/cdk';
import { Observable, Subscription } from 'rxjs';

describe('ClickDispatcher', () => {
    beforeEach(() => {
        TestBed.configureTestingModule({
            imports: [ClickDispatcherTestModule]
        });

        TestBed.compileComponents();
    });

    describe('basic usage', () => {
        let click!: ThyClickDispatcher;
        let fixture!: ComponentFixture<ClickComponent>;

        beforeEach(inject([ThyClickDispatcher], (s: ThyClickDispatcher) => {
            click = s;

            fixture = TestBed.createComponent(ClickComponent);
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
        }));

        it('should notify through the component and service that a click event occurred', fakeAsync(() => {
            // Listen for notifications from scroll directive
            const clicked$ = fixture.componentInstance.clicked$;
            const componentSpy = vi.fn().mockName('component click document callback');
            clicked$.subscribe(componentSpy);

            // Listen for notifications from click service with a throttle of 100ms
            const throttleTime = 100;
            const serviceSpy = vi.fn().mockName('service click document callback');
            click.clicked(throttleTime).subscribe(serviceSpy);
            dispatchFakeEvent(document, 'click', false);

            // The click directive should have notified the service immediately.
            expect(componentSpy).toHaveBeenCalled();

            // Verify that the throttle is used, the service should wait for the throttle time until
            // sending the notification.
            expect(serviceSpy).not.toHaveBeenCalled();

            // After the throttle time, the notification should be sent.
            tick(throttleTime);
            expect(serviceSpy).toHaveBeenCalled();
        }));

        it('should not execute the global events in the Angular zone', () => {
            click.clicked(0).subscribe(() => {});
            dispatchFakeEvent(document, 'click', false);

            expect(fixture.ngZone!.isStable).toBe(true);
        });

        it('should be able to unsubscribe from the global click', () => {
            const spy = vi.fn().mockName('global click callback');
            const subscription = click.clicked(0).subscribe(spy);

            dispatchFakeEvent(document, 'click', false);
            expect(spy).toHaveBeenCalledTimes(1);

            subscription.unsubscribe();
            dispatchFakeEvent(document, 'click', false);

            expect(spy).toHaveBeenCalledTimes(1);
        });

        it('should complete the `clicked` stream on destroy', () => {
            const completeSpy = vi.fn().mockName('complete spy');
            const subscription = click.clicked(0).subscribe(undefined, undefined, completeSpy);

            click.ngOnDestroy();

            expect(completeSpy).toHaveBeenCalled();

            subscription.unsubscribe();
        });

        it('should complete the click stream when it is destroyed', fakeAsync(() => {
            const clicked$ = fixture.componentInstance.clicked$;
            const spy = vi.fn().mockName('complete spy');
            const subscription = clicked$.subscribe(undefined, undefined, spy);

            fixture.componentInstance.clickDispatcher.ngOnDestroy();
            fixture.destroy();
            expect(spy).toHaveBeenCalled();
            subscription.unsubscribe();
        }));
    });

    describe('lazy subscription', () => {
        let click!: ThyClickDispatcher;

        beforeEach(inject([ThyClickDispatcher], (s: ThyClickDispatcher) => {
            click = s;
        }));

        it('should lazily add global listeners as service subscriptions are added and removed', () => {
            expect(click.globalSubscription, 'Expected no global listeners on init.').toBeNull();

            const subscription = click.clicked(0).subscribe(() => {});

            expect(click.globalSubscription, 'Expected global listeners after a subscription has been added.').toBeTruthy();

            subscription.unsubscribe();

            expect(click.globalSubscription, 'Expected global listeners to have been removed after the subscription has stopped.').toBeNull();
        });

        it('should remove the global subscription on destroy', () => {
            expect(click.globalSubscription, 'Expected no global listeners on init.').toBeNull();

            const subscription = click.clicked(0).subscribe(() => {});

            expect(click.globalSubscription, 'Expected global listeners after a subscription has been added.').toBeTruthy();

            click.ngOnDestroy();

            expect(click.globalSubscription, 'Expected global listeners to have been removed after the subscription has stopped.').toBeNull();

            subscription.unsubscribe();
        });
    });
});

/** Simple component that contains a large div and can be scrolled. */
@Component({ template: ` <div></div> ` })
class ClickComponent implements OnDestroy {
    clickDispatcher = coreInject(ThyClickDispatcher);

    clicked = 0;
    subscription: Subscription | null;
    clicked$: Observable<Event>;
    constructor() {
        const clickDispatcher = this.clickDispatcher;

        this.clicked$ = clickDispatcher.clicked(0);
        this.subscription = this.clicked$.subscribe(event => {
            this.clicked++;
        });
    }

    ngOnDestroy(): void {
        if (this.subscription) {
            this.subscription.unsubscribe();
            this.subscription = null;
        }
    }
}

const TEST_COMPONENTS = [ClickComponent];
@NgModule({
    imports: [...TEST_COMPONENTS],
    providers: [ClickComponent],
    exports: TEST_COMPONENTS
})
class ClickDispatcherTestModule {}
