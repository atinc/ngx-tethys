import { Component, DebugElement, ChangeDetectorRef } from '@angular/core';
import { ComponentFixture, fakeAsync, TestBed, tick } from '@angular/core/testing';
import { FormControl, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { By } from '@angular/platform-browser';
import { ThyCheckboxGroup, ThyCheckboxOption, ThyCheckboxModule } from 'ngx-tethys/checkbox';

@Component({
    selector: 'thy-checkbox-group-test',
    template: `
        <thy-checkbox-group [(ngModel)]="values" [thyOptions]="options" [thyDisabled]="disabled" [thyInline]="inline"></thy-checkbox-group>
    `,
    imports: [ThyCheckboxModule, FormsModule]
})
class CheckboxGroupTestComponent {
    values: Array<string | number | boolean> = ['dog'];
    disabled = false;
    inline = false;
    options: ThyCheckboxOption[] = [
        { label: 'Dog', value: 'dog' },
        { label: 'Cat', value: 'cat' },
        { label: 'Rabbit', value: 'rabbit', disabled: true }
    ];
}

@Component({
    selector: 'thy-checkbox-group-reactive-test',
    template: ` <thy-checkbox-group [formControl]="control" [thyOptions]="options"></thy-checkbox-group> `,
    imports: [ThyCheckboxModule, ReactiveFormsModule]
})
class CheckboxGroupReactiveTestComponent {
    control = new FormControl<Array<string | number | boolean> | null>(['dog']);
    options: ThyCheckboxOption[] = [
        { label: 'Dog', value: 'dog' },
        { label: 'Cat', value: 'cat' },
        { label: 'On', value: true },
        { label: 'Off', value: false }
    ];
}

describe('checkbox-group component', () => {
    let fixture!: ComponentFixture<CheckboxGroupTestComponent>;
    let testComponent!: CheckboxGroupTestComponent;
    let groupDebugElement!: DebugElement;

    beforeEach(() => {
        TestBed.configureTestingModule({});
        TestBed.compileComponents();
    });

    beforeEach(() => {
        fixture = TestBed.createComponent(CheckboxGroupTestComponent);
        testComponent = fixture.debugElement.componentInstance;
        groupDebugElement = fixture.debugElement.query(By.directive(ThyCheckboxGroup));
    });

    it('should create', () => {
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(testComponent).toBeTruthy();
        expect(groupDebugElement.nativeElement.classList.contains('thy-checkbox-group')).toBeTruthy();
        expect(groupDebugElement.nativeElement.querySelectorAll('.thy-checkbox').length).toBe(3);
    });

    it('should check option from ngModel value', fakeAsync(() => {
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        tick(500);
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        const inputs = groupDebugElement.nativeElement.querySelectorAll('input[type="checkbox"]') as NodeListOf<HTMLInputElement>;
        expect(inputs[0].checked).toBe(true);
        expect(inputs[1].checked).toBe(false);
        expect(inputs[2].checked).toBe(false);
    }));

    it('should update ngModel when click option', fakeAsync(() => {
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        tick(500);
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();

        const checkboxes = groupDebugElement.nativeElement.querySelectorAll('.thy-checkbox') as NodeListOf<HTMLElement>;
        checkboxes[1].click();
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        tick(500);
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();

        expect(testComponent.values).toEqual(['dog', 'cat']);
    }));

    it('should uncheck option when click checked option', fakeAsync(() => {
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        tick(500);
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();

        const checkboxes = groupDebugElement.nativeElement.querySelectorAll('.thy-checkbox') as NodeListOf<HTMLElement>;
        checkboxes[0].click();
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        tick(500);
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();

        expect(testComponent.values).toEqual([]);
    }));

    it('should not toggle disabled option', fakeAsync(() => {
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        tick(500);
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();

        const inputs = groupDebugElement.nativeElement.querySelectorAll('input[type="checkbox"]') as NodeListOf<HTMLInputElement>;
        expect(inputs[2].disabled).toBe(true);

        const checkboxes = groupDebugElement.nativeElement.querySelectorAll('.thy-checkbox') as NodeListOf<HTMLElement>;
        checkboxes[2].click();
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        tick(500);
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();

        expect(testComponent.values).toEqual(['dog']);
    }));

    it('should disable all options when thyDisabled is true', fakeAsync(() => {
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        testComponent.disabled = true;
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        tick(500);
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();

        const inputs = groupDebugElement.nativeElement.querySelectorAll('input[type="checkbox"]') as NodeListOf<HTMLInputElement>;
        expect(Array.from(inputs).every(input => input.disabled)).toBe(true);

        const checkboxes = groupDebugElement.nativeElement.querySelectorAll('.thy-checkbox') as NodeListOf<HTMLElement>;
        checkboxes[1].click();
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        tick(500);
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(testComponent.values).toEqual(['dog']);
    }));

    it('should add inline class when thyInline is true', fakeAsync(() => {
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        testComponent.inline = true;
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        tick(500);
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();

        const checkboxes = groupDebugElement.nativeElement.querySelectorAll('.thy-checkbox');
        expect(Array.from(checkboxes).every((item: Element) => item.classList.contains('form-check-inline'))).toBe(true);
    }));

    it('should treat empty value as unchecked', fakeAsync(() => {
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        tick(500);
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();

        testComponent.values = [];
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        tick(500);
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();

        const groupComponent = groupDebugElement.componentInstance as ThyCheckboxGroup;
        expect(groupComponent.isChecked('dog')).toBe(false);
        const inputs = groupDebugElement.nativeElement.querySelectorAll('input[type="checkbox"]') as NodeListOf<HTMLInputElement>;
        expect(inputs[0].checked).toBe(false);
    }));

    it('should treat null ngModel value as unchecked', fakeAsync(() => {
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        tick(500);
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();

        testComponent.values = null as unknown as Array<string | number | boolean>;
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        tick(500);
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();

        const groupComponent = groupDebugElement.componentInstance as ThyCheckboxGroup;
        expect(groupComponent.isChecked('dog')).toBe(false);
        const inputs = groupDebugElement.nativeElement.querySelectorAll('input[type="checkbox"]') as NodeListOf<HTMLInputElement>;
        expect(Array.from(inputs).every(input => !input.checked)).toBe(true);
    }));
});

describe('checkbox-group reactive forms', () => {
    let fixture!: ComponentFixture<CheckboxGroupReactiveTestComponent>;
    let testComponent!: CheckboxGroupReactiveTestComponent;
    let groupDebugElement!: DebugElement;

    beforeEach(() => {
        TestBed.configureTestingModule({});
        TestBed.compileComponents();
    });

    beforeEach(() => {
        fixture = TestBed.createComponent(CheckboxGroupReactiveTestComponent);
        testComponent = fixture.debugElement.componentInstance;
        groupDebugElement = fixture.debugElement.query(By.directive(ThyCheckboxGroup));
    });

    it('should bind FormControl value', fakeAsync(() => {
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        tick(500);
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();

        const inputs = groupDebugElement.nativeElement.querySelectorAll('input[type="checkbox"]') as NodeListOf<HTMLInputElement>;
        expect(inputs[0].checked).toBe(true);
        expect(inputs[1].checked).toBe(false);
    }));

    it('should update FormControl when click option', fakeAsync(() => {
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        tick(500);
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();

        const checkboxes = groupDebugElement.nativeElement.querySelectorAll('.thy-checkbox') as NodeListOf<HTMLElement>;
        checkboxes[1].click();
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        tick(500);
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();

        expect(testComponent.control.value).toEqual(['dog', 'cat']);
    }));

    it('should support boolean option values', fakeAsync(() => {
        testComponent.control.setValue([true]);
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        tick(500);
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();

        let inputs = groupDebugElement.nativeElement.querySelectorAll('input[type="checkbox"]') as NodeListOf<HTMLInputElement>;
        expect(inputs[2].checked).toBe(true);
        expect(inputs[3].checked).toBe(false);

        const checkboxes = groupDebugElement.nativeElement.querySelectorAll('.thy-checkbox') as NodeListOf<HTMLElement>;
        checkboxes[3].click();
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        tick(500);
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();

        inputs = groupDebugElement.nativeElement.querySelectorAll('input[type="checkbox"]') as NodeListOf<HTMLInputElement>;
        expect(testComponent.control.value).toEqual([true, false]);
        expect(inputs[3].checked).toBe(true);
    }));

    it('should treat null FormControl value as unchecked', fakeAsync(() => {
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        tick(500);
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();

        testComponent.control.setValue(null);
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        tick(500);
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();

        const groupComponent = groupDebugElement.componentInstance as ThyCheckboxGroup;
        expect(groupComponent.isChecked('dog')).toBe(false);
        const inputs = groupDebugElement.nativeElement.querySelectorAll('input[type="checkbox"]') as NodeListOf<HTMLInputElement>;
        expect(Array.from(inputs).every(input => !input.checked)).toBe(true);
    }));

    it('should disable options via FormControl.disable', fakeAsync(() => {
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        tick(500);
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();

        testComponent.control.disable();
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        tick(500);
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();

        const inputs = groupDebugElement.nativeElement.querySelectorAll('input[type="checkbox"]') as NodeListOf<HTMLInputElement>;
        expect(Array.from(inputs).every(input => input.disabled)).toBe(true);

        const checkboxes = groupDebugElement.nativeElement.querySelectorAll('.thy-checkbox') as NodeListOf<HTMLElement>;
        checkboxes[1].click();
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        tick(500);
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(testComponent.control.value).toEqual(['dog']);
    }));

    it('should enable options via FormControl.enable', fakeAsync(() => {
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        testComponent.control.disable();
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        tick(500);
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();

        testComponent.control.enable();
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        tick(500);
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();

        const inputs = groupDebugElement.nativeElement.querySelectorAll('input[type="checkbox"]') as NodeListOf<HTMLInputElement>;
        expect(Array.from(inputs).every(input => !input.disabled)).toBe(true);

        const checkboxes = groupDebugElement.nativeElement.querySelectorAll('.thy-checkbox') as NodeListOf<HTMLElement>;
        checkboxes[1].click();
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        tick(500);
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(testComponent.control.value).toEqual(['dog', 'cat']);
    }));
});
