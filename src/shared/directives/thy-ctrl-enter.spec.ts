import type { Mock } from 'vitest';
import { dispatchKeyboardEvent } from 'ngx-tethys/testing';
import { ENTER } from 'ngx-tethys/util';
import { Component, ElementRef, viewChild, ChangeDetectorRef } from '@angular/core';
import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';
import { ThyCtrlEnterDirective } from 'ngx-tethys/shared';

@Component({
    selector: 'thy-autofocus-test',
    template: ` <input #enter (thyCtrlEnter)="ok($event)" /> `,
    imports: [ThyCtrlEnterDirective]
})
class ThyCtrlEnterTestComponent {
    readonly input = viewChild<ElementRef>('enter');

    ok(event: KeyboardEvent) {}
}

describe('ThyCtrlEnterDirective', () => {
    let fixture!: ComponentFixture<ThyCtrlEnterTestComponent>;
    let testComponent!: ThyCtrlEnterTestComponent;
    let enterSpy!: Mock;

    beforeEach(waitForAsync(() => {
        TestBed.configureTestingModule({});
        TestBed.compileComponents();
    }));

    beforeEach(() => {
        fixture = TestBed.createComponent(ThyCtrlEnterTestComponent);
        testComponent = fixture.componentInstance;
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        enterSpy = vi.spyOn(testComponent, 'ok').mockReturnValue(undefined);
    });

    it('should call thyCtrlEnter when enter', () => {
        const event = dispatchKeyboardEvent(testComponent.input().nativeElement, 'keydown', ENTER, '', { control: true, meta: true });
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(enterSpy).toHaveBeenCalled();
        expect(enterSpy).toHaveBeenCalledWith(event);
    });
});
