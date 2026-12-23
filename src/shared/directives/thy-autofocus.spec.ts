import { ApplicationRef, Component, ElementRef, viewChild, ChangeDetectorRef } from '@angular/core';
import { ComponentFixture, fakeAsync, TestBed, tick } from '@angular/core/testing';
import { ThyAutofocusDirective } from 'ngx-tethys/shared';

@Component({
    selector: 'thy-autofocus-test',
    template: ` <input [thyAutofocus]="autofocus" [thyAutoSelect]="autoSelect" #autofocusInput /> `,
    imports: [ThyAutofocusDirective]
})
class ThyAutofocusTestComponent {
    readonly input = viewChild<ElementRef>('autofocusInput');

    autofocus = false;

    autoSelect = false;
}

describe('ThyAutofocusDirective', () => {
    let fixture!: ComponentFixture<ThyAutofocusTestComponent>;
    let testComponent!: ThyAutofocusTestComponent;
    let focusSpy!: jasmine.Spy;

    beforeEach(() => {
        TestBed.configureTestingModule({});
        TestBed.compileComponents();
    });

    beforeEach(() => {
        fixture = TestBed.createComponent(ThyAutofocusTestComponent);
        testComponent = fixture.componentInstance;
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        focusSpy = spyOn(testComponent.input().nativeElement, 'focus');
    });

    it('should not focus input when autofocus is false', fakeAsync(() => {
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        tick(16);
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(focusSpy).not.toHaveBeenCalled();
    }));

    it('should auto focus input', fakeAsync(() => {
        testComponent.autofocus = true;
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        tick(16);
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(focusSpy).toHaveBeenCalled();
    }));

    it('should select input when autofocus and autoSelect is true', fakeAsync(() => {
        testComponent.autofocus = true;
        testComponent.autoSelect = true;
        const autoSelectSpy = spyOn(testComponent.input().nativeElement, 'select');
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        tick(16);
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(focusSpy).toHaveBeenCalled();
        expect(autoSelectSpy).toHaveBeenCalled();
    }));

    it('should not select input when autoSelect is false', fakeAsync(() => {
        testComponent.autofocus = true;
        testComponent.autoSelect = false;
        const autoSelectSpy = spyOn(testComponent.input().nativeElement, 'select');
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        tick(16);
        expect(focusSpy).toHaveBeenCalled();
        expect(autoSelectSpy).not.toHaveBeenCalled();
    }));
});
