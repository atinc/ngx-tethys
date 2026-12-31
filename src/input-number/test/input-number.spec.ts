import { dispatchFakeEvent, dispatchKeyboardEvent, dispatchMouseEvent } from 'ngx-tethys/testing';
import { keycodes } from 'ngx-tethys/util';
import { Component, DebugElement, viewChild, ChangeDetectorRef } from '@angular/core';
import { ComponentFixture, fakeAsync, flush, TestBed, tick } from '@angular/core/testing';
import { FormsModule } from '@angular/forms';
import { By } from '@angular/platform-browser';
import { ThyFormControlAppearance } from 'ngx-tethys/core';
import { ThyInputNumber } from 'ngx-tethys/input-number';
import { provideHttpClient, withXhr } from '@angular/common/http';

@Component({
    selector: 'thy-input-number-test',
    template: `
        <thy-input-number
            class="thy-input-number-first"
            [(ngModel)]="modelValue"
            [thyPrecision]="thyPrecision"
            [thySuffix]="thySuffix"
            [thySize]="thySize"
            [thyAppearance]="thyAppearance"
            [thyAutoFocus]="thyAutoFocus"
            [thyPlaceholder]="placeholder"
            [thyMax]="thyMax"
            [thyMin]="thyMin"
            [thyStep]="thyStep"
            [thyDisabled]="thyDisabled"
            (ngModelChange)="change($event)"
            (thyStepChange)="stepChange($event)"
            (thyFocus)="onFocus($event)"
            (thyBlur)="onBlur($event)"></thy-input-number>
        <thy-input-number
            #second
            class="thy-input-number-second"
            [(ngModel)]="modelValue"
            [thyPrecision]="thyPrecision"
            [thySuffix]="thySuffix"
            [thySize]="thySize"
            [thyAppearance]="thyAppearance"
            [thyPlaceholder]="placeholder"
            [thyMax]="thyMax"
            [thyMin]="thyMin"
            [thyStep]="thyStep"
            [thyDisabled]="thyDisabled"
            [thyShowStepControls]="showStepControls"
            (ngModelChange)="change($event)"
            (thyStepChange)="stepChange($event)"
            (thyFocus)="onSecondFocus($event)"
            (thyBlur)="onSecondBlur($event)"></thy-input-number>
    `,
    imports: [ThyInputNumber, FormsModule]
})
class TestInputNumberComponent {
    readonly inputNumberComponent = viewChild(ThyInputNumber);

    readonly secondInputNumberComponent = viewChild<ThyInputNumber>('second');

    thySize = ``;

    thyAppearance: ThyFormControlAppearance | undefined = 'outline';

    modelValue!: string | number;

    sizes = ['sm', 'md', 'lg'];

    thyStep = 1;

    thyMax = 10;

    thyMin = 0;

    thySuffix = '';

    placeholder = '请输入';

    thyPrecision = 2;

    thyAutoFocus = true;

    thyDisabled = false;

    showStepControls = false;

    change = vi.fn().mockName('change callback');

    onFocus = vi.fn().mockName('focus callback');

    onBlur = vi.fn().mockName('blur callback');

    onSecondFocus = vi.fn().mockName('focus second callback');

    onSecondBlur = vi.fn().mockName('blur second callback');

    stepChange = vi.fn().mockName('arrow click callback');
}

describe('input-number component', () => {
    let fixture!: ComponentFixture<TestInputNumberComponent>;
    let inputNumberComponentInstance!: TestInputNumberComponent;
    let inputNumberDebugElement!: DebugElement;
    let inputElement!: HTMLInputElement;

    beforeEach(fakeAsync(() => {
        TestBed.configureTestingModule({
            providers: [provideHttpClient(withXhr())]
        });

        TestBed.compileComponents();
    }));

    beforeEach(() => {
        fixture = TestBed.createComponent(TestInputNumberComponent);
        inputNumberComponentInstance = fixture.debugElement.componentInstance;
        inputNumberDebugElement = fixture.debugElement.query(By.directive(ThyInputNumber));
        inputElement = inputNumberDebugElement.nativeElement.querySelector('input');
    });

    it('should className correct', () => {
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(inputNumberDebugElement.nativeElement.classList.contains('thy-input-number')).toBe(true);
    });

    it('should ngModel work', fakeAsync(() => {
        inputNumberComponentInstance.modelValue = 5;
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        tick();
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        fixture.whenStable().then(() => {
            expect(inputElement.value).toBe('5');
        });
    }));

    it('should empty value work', () => {
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        inputNumberComponentInstance.inputNumberComponent().onModelChange('3');
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(inputNumberComponentInstance.modelValue).toBe(3);
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        inputNumberComponentInstance.inputNumberComponent().onModelChange('');
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(inputNumberComponentInstance.modelValue).toBe('');
    });

    it('should NaN value work', fakeAsync(() => {
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        inputNumberComponentInstance.inputNumberComponent().onModelChange('aa');
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(inputNumberComponentInstance.modelValue).toBe(undefined);
        const upElement = inputNumberDebugElement.nativeElement.querySelector('.input-number-handler-up');
        expect(upElement).toBeTruthy();
        tick();
        dispatchMouseEvent(upElement, 'mousedown');
        dispatchMouseEvent(upElement, 'mouseup');
        flush();
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        fixture.whenStable().then(() => {
            expect(inputElement.value).toBe('1');
        });
    }));

    it('should user input work', () => {
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        inputNumberComponentInstance.inputNumberComponent().onModelChange('1');
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(inputNumberComponentInstance.modelValue).toBe(1);
        expect(inputNumberComponentInstance.change).toHaveBeenCalledTimes(1);
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        inputNumberComponentInstance.inputNumberComponent().onModelChange('123');
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(inputNumberComponentInstance.modelValue).toBe(10);
        expect(inputNumberComponentInstance.change).toHaveBeenCalledTimes(2);
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        inputNumberComponentInstance.inputNumberComponent().onModelChange('-1');
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(inputNumberComponentInstance.modelValue).toBe(0);
        expect(inputNumberComponentInstance.change).toHaveBeenCalledTimes(3);
    });

    it('should thySize work', () => {
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(inputElement.classList.contains('form-control')).toBe(true);
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        inputNumberComponentInstance.thySize = 'xs';
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(inputElement.classList.contains('form-control-xs')).toBe(true);
        inputNumberComponentInstance.thySize = 'sm';
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(inputElement.classList.contains('form-control-sm')).toBe(true);
        inputNumberComponentInstance.thySize = 'md';
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(inputElement.classList.contains('form-control-md')).toBe(true);
        inputNumberComponentInstance.thySize = 'lg';
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(inputElement.classList.contains('form-control-lg')).toBe(true);
    });

    it('should use outline appearance by default', () => {
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(inputElement.classList.contains('form-control-subtle')).toBe(false);
        expect(inputElement.classList.contains('form-control-ghost')).toBe(false);
    });

    it('should add form-control-subtle when thyAppearance is subtle', () => {
        inputNumberComponentInstance.thyAppearance = 'subtle';
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(inputElement.classList.contains('form-control-subtle')).toBe(true);
        expect(inputElement.classList.contains('form-control-ghost')).toBe(false);
    });

    it('should add form-control-fill when thyAppearance is fill', () => {
        inputNumberComponentInstance.thyAppearance = 'fill';
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(inputElement.classList.contains('form-control-fill')).toBe(true);
        expect(inputElement.classList.contains('form-control-subtle')).toBe(false);
        expect(inputElement.classList.contains('form-control-ghost')).toBe(false);
    });

    it('should add form-control-ghost when thyAppearance is ghost', () => {
        inputNumberComponentInstance.thyAppearance = 'ghost';
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(inputElement.classList.contains('form-control-ghost')).toBe(true);
        expect(inputElement.classList.contains('form-control-subtle')).toBe(false);
    });

    it('should use outline appearance when thyAppearance is undefined', () => {
        inputNumberComponentInstance.thyAppearance = undefined;
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(inputElement.classList.contains('form-control-subtle')).toBe(false);
        expect(inputElement.classList.contains('form-control-ghost')).toBe(false);
    });

    it('should autofocus work', fakeAsync(() => {
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        inputNumberComponentInstance.thyAutoFocus = true;
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        tick(16);
        expect(inputElement === document.activeElement).toBe(true);
        inputNumberComponentInstance.thyAutoFocus = false;
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(inputElement.attributes.getNamedItem('autofocus')).toBe(null);
    }));

    it('should placeholder work', () => {
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(inputElement.getAttribute('placeholder')).toBe('请输入');
    });

    it('should thyStep work', fakeAsync(() => {
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        const upElement = inputNumberDebugElement.nativeElement.querySelector('.input-number-handler-up');
        inputNumberComponentInstance.thyStep = 2;
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        tick();
        dispatchMouseEvent(upElement, 'mousedown');
        dispatchMouseEvent(upElement, 'mouseup');
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(inputNumberComponentInstance.modelValue).toBe(2);
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        tick();
        dispatchMouseEvent(upElement, 'mousedown');
        dispatchMouseEvent(upElement, 'mouseup');
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(inputNumberComponentInstance.modelValue).toBe(4);
        inputNumberComponentInstance.thyDisabled = true;
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        tick();
        expect(inputElement.hasAttribute('disabled')).toBe(true);
        dispatchMouseEvent(upElement, 'mousedown');
        dispatchMouseEvent(upElement, 'mouseup');
        flush();
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(inputNumberComponentInstance.modelValue).toBe(4);
    }));

    it('should thyDisabled work', fakeAsync(() => {
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        inputNumberComponentInstance.thyDisabled = true;
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        tick();
        expect(inputElement.hasAttribute('disabled')).toBe(true);

        inputNumberComponentInstance.thyDisabled = false;
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        tick();
        expect(inputElement.hasAttribute('disabled')).toBe(false);
    }));

    it('should up and down work', fakeAsync(() => {
        inputNumberComponentInstance.modelValue = 1;
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        const upElement = inputNumberDebugElement.nativeElement.querySelector('.input-number-handler-up');
        const downElement = inputNumberDebugElement.nativeElement.querySelector('.input-number-handler-down');
        expect(upElement).toBeTruthy();
        expect(downElement).toBeTruthy();
        tick();
        dispatchMouseEvent(upElement, 'mousedown');
        dispatchMouseEvent(upElement, 'mouseup');
        flush();
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        fixture.whenStable().then(() => {
            expect(inputElement.value).toBe('2');
        });
        tick();
        dispatchMouseEvent(downElement, 'mousedown');
        dispatchMouseEvent(downElement, 'mouseup');
        dispatchMouseEvent(downElement, 'mousedown');
        dispatchMouseEvent(downElement, 'mouseup');
        flush();
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        fixture.whenStable().then(() => {
            expect(inputElement.value).toBe('0');
        });
        tick();
        inputNumberComponentInstance.modelValue = '1.';
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        tick();
        dispatchMouseEvent(upElement, 'mousedown');
        dispatchMouseEvent(upElement, 'mouseup');
        flush();
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        fixture.whenStable().then(() => {
            expect(inputElement.value).toBe('2');
        });
    }));

    it('should blur input work', fakeAsync(() => {
        inputNumberComponentInstance.modelValue = '3aa';
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        tick();
        inputElement.blur();
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        tick();
        expect(inputElement.value).toBe('3');
    }));

    it('should thyPrecision work', fakeAsync(() => {
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        inputNumberComponentInstance.inputNumberComponent().onModelChange('0.99');
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(inputNumberComponentInstance.modelValue).toBe(0.99);
        inputNumberComponentInstance.inputNumberComponent().onModelChange('0.992');
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(inputNumberComponentInstance.modelValue).toBe(0.99);
        inputNumberComponentInstance.inputNumberComponent().onModelChange('0.999');
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(inputNumberComponentInstance.modelValue).toBe(1);

        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        inputNumberComponentInstance.thyPrecision = undefined;
        inputNumberComponentInstance.modelValue = 0.0000000004;
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        const upElement = inputNumberDebugElement.nativeElement.querySelector('.input-number-handler-up');
        expect(upElement).toBeTruthy();
        tick();
        dispatchMouseEvent(upElement, 'mousedown');
        dispatchMouseEvent(upElement, 'mouseup');
        flush();
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        fixture.whenStable().then(() => {
            expect(inputElement.value).toBe('1.0000000004');
        });

        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        inputNumberComponentInstance.thyPrecision = undefined;
        inputNumberComponentInstance.modelValue = 1.2222;
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(upElement).toBeTruthy();
        tick();
        dispatchMouseEvent(upElement, 'mousedown');
        dispatchMouseEvent(upElement, 'mouseup');
        flush();
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        fixture.whenStable().then(() => {
            expect(inputElement.value).toBe('2.2222');
        });
    }));

    it('should thyPrecision work when keyup', fakeAsync(() => {
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        inputNumberComponentInstance.modelValue = '0.991';
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        tick();
        dispatchKeyboardEvent(inputElement, 'keyup');
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        tick();
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(inputElement.value).toBe('0.99');
        flush();
    }));

    it('should thyMax and thyMin work', () => {
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        inputNumberComponentInstance.inputNumberComponent().onModelChange('11');
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(inputNumberComponentInstance.modelValue).toBe(10);
        inputNumberComponentInstance.inputNumberComponent().onModelChange('-2');
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(inputNumberComponentInstance.modelValue).toBe(0);
    });

    it('should thySuffix work', fakeAsync(() => {
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        inputNumberComponentInstance.thySuffix = '%';
        inputNumberComponentInstance.inputNumberComponent().onModelChange('5');
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        fixture.whenStable().then(() => {
            expect(inputElement.value).toBe('5 %');
        });
    }));

    it('should key up and down work', fakeAsync(() => {
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(inputNumberComponentInstance.modelValue).toBe(undefined);
        tick();
        dispatchKeyboardEvent(inputElement, 'keydown', keycodes.UP_ARROW);
        flush();
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(inputNumberComponentInstance.modelValue).toBe(1);
        dispatchKeyboardEvent(inputElement, 'keydown', keycodes.DOWN_ARROW);
        flush();
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(inputNumberComponentInstance.modelValue).toBe(0);
    }));

    it('should enter work', fakeAsync(() => {
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        inputNumberComponentInstance.modelValue = '1a';
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        tick();
        dispatchKeyboardEvent(inputElement, 'keydown', keycodes.ENTER);
        flush();
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        fixture.whenStable().then(() => {
            expect(inputElement.value).toBe('1');
        });
    }));

    it('should focus method work when focus input', fakeAsync(() => {
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        const trigger = inputNumberComponentInstance.inputNumberComponent().inputElement().nativeElement;
        dispatchFakeEvent(trigger, 'focus');
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(inputNumberComponentInstance.onFocus).toHaveBeenCalledTimes(1);

        dispatchFakeEvent(trigger, 'blur');
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(inputNumberComponentInstance.onBlur).toHaveBeenCalledTimes(1);
    }));

    it('should focus method work when focus input-number', fakeAsync(() => {
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        const onInputFocusSpy = vi.spyOn(inputNumberComponentInstance.inputNumberComponent(), 'onInputFocus');
        const trigger = fixture.debugElement.query(By.css('.thy-input-number-first')).nativeElement;
        dispatchFakeEvent(trigger, 'focus');

        dispatchFakeEvent(inputNumberComponentInstance.inputNumberComponent().inputElement().nativeElement, 'focus');
        expect(onInputFocusSpy).toHaveBeenCalled();
        expect(inputNumberComponentInstance.onFocus).toHaveBeenCalledTimes(1);

        dispatchFakeEvent(trigger, 'blur');
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(inputNumberComponentInstance.onBlur).toHaveBeenCalledTimes(1);
    }));

    it('should focus method work when focus input-number', fakeAsync(() => {
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        inputNumberComponentInstance.inputNumberComponent().thyDisabled = true;
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        const onInputFocusSpy = vi.spyOn(inputNumberComponentInstance.inputNumberComponent(), 'onInputFocus');
        const trigger = fixture.debugElement.query(By.css('.thy-input-number-first')).nativeElement;
        dispatchFakeEvent(trigger, 'focus');

        dispatchFakeEvent(inputNumberComponentInstance.inputNumberComponent().inputElement().nativeElement, 'focus');
        expect(onInputFocusSpy).toHaveBeenCalled();
        expect(inputNumberComponentInstance.onFocus).toHaveBeenCalledTimes(1);

        dispatchFakeEvent(trigger, 'blur');
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(inputNumberComponentInstance.onBlur).toHaveBeenCalledTimes(0);
    }));

    it('should call blur and call __onBlurValidation when input-number blur and validateOn is blur', fakeAsync(() => {
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        const blurSpy = vi
            .spyOn(
                fixture.componentInstance.inputNumberComponent() as unknown as {
                    __onBlurValidation: Function;
                } as any,
                '__onBlurValidation'
            )
            .mockReturnValue(undefined);
        const trigger = fixture.debugElement.query(By.css('.thy-input-number-first')).nativeElement;
        dispatchFakeEvent(trigger, 'focus');
        dispatchFakeEvent(inputNumberComponentInstance.inputNumberComponent().inputElement().nativeElement, 'focus');
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();

        dispatchFakeEvent(trigger, 'blur');
        flush();
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();

        expect(blurSpy).toHaveBeenCalledTimes(1);
    }));

    it('should call blur and call __onBlurValidation when input blur', fakeAsync(() => {
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();

        const onBlurValidationSpy = vi
            .spyOn(
                fixture.componentInstance.inputNumberComponent() as unknown as {
                    __onBlurValidation: Function;
                } as any,
                '__onBlurValidation'
            )
            .mockReturnValue(undefined);

        dispatchFakeEvent(inputNumberComponentInstance.inputNumberComponent().inputElement().nativeElement, 'focus');

        dispatchFakeEvent(inputNumberComponentInstance.inputNumberComponent().inputElement().nativeElement, 'blur');
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(onBlurValidationSpy).toHaveBeenCalledTimes(1);
    }));

    it('should call blur and not call __onBlurValidation when input-number blur and auto focus input', fakeAsync(() => {
        inputNumberComponentInstance.thyAutoFocus = false;
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();

        const onBlurValidationSpy = vi
            .spyOn(
                fixture.componentInstance.inputNumberComponent() as unknown as {
                    __onBlurValidation: Function;
                } as any,
                '__onBlurValidation'
            )
            .mockReturnValue(undefined);

        const inputAutoFocusSpy = vi.spyOn(inputNumberComponentInstance.inputNumberComponent().inputElement().nativeElement, 'focus');

        const inputNumberTrigger = fixture.debugElement.query(By.css('.thy-input-number-first')).nativeElement;
        dispatchFakeEvent(inputNumberTrigger, 'focus');
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        // auto focus input
        expect(inputNumberComponentInstance.inputNumberComponent().inputElement().nativeElement === document.activeElement).toBeTruthy();
        expect(inputAutoFocusSpy).toHaveBeenCalled();

        const inputTrigger = inputNumberComponentInstance.inputNumberComponent().inputElement().nativeElement;
        dispatchFakeEvent(inputTrigger, 'focus');

        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        // call thyFocus
        expect(inputNumberComponentInstance.onFocus).toHaveBeenCalledTimes(1);
        // not call input-number blur
        expect(onBlurValidationSpy).not.toHaveBeenCalled();
        expect(inputNumberComponentInstance.onBlur).not.toHaveBeenCalled();
    }));

    it('should remove disabled in down handler after switch thyMin', fakeAsync(() => {
        inputNumberComponentInstance.modelValue = 10;
        inputNumberComponentInstance.thyMin = 10;
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        flush();
        const downHandlerElement: HTMLElement = inputNumberDebugElement.nativeElement.querySelector('.input-number-handler-down');
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();

        expect(downHandlerElement.classList.contains('disabled')).toBe(true);

        inputNumberComponentInstance.thyMin = 0;
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        flush();
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();

        expect(downHandlerElement.classList.contains('disabled')).toBe(false);

        inputNumberComponentInstance.thyMin = null;
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        flush();
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();

        expect(downHandlerElement.classList.contains('disabled')).toBe(false);
    }));

    it('should remove disabled in up handler after switch thyMax', fakeAsync(() => {
        inputNumberComponentInstance.modelValue = 10;
        inputNumberComponentInstance.thyMax = 10;
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        flush();
        const upHandlerElement: HTMLElement = inputNumberDebugElement.nativeElement.querySelector('.input-number-handler-up');
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();

        expect(upHandlerElement.classList.contains('disabled')).toBe(true);

        inputNumberComponentInstance.thyMax = 100;
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        flush();
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();

        expect(upHandlerElement.classList.contains('disabled')).toBe(false);

        inputNumberComponentInstance.thyMax = null;
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        flush();
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(upHandlerElement.classList.contains('disabled')).toBe(false);
    }));

    it('should call focus and not blur when click other thy-input-number', fakeAsync(() => {
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        const firstTrigger = inputNumberComponentInstance.inputNumberComponent().inputElement().nativeElement;
        dispatchFakeEvent(firstTrigger, 'focus');
        const secondTrigger = inputNumberComponentInstance.secondInputNumberComponent().inputElement().nativeElement;
        dispatchFakeEvent(secondTrigger, 'focus');
        dispatchFakeEvent(firstTrigger, 'blur');
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();

        expect(inputNumberComponentInstance.onFocus).toHaveBeenCalledTimes(1);
        expect(inputNumberComponentInstance.onBlur).toHaveBeenCalledTimes(1);
        expect(inputNumberComponentInstance.onSecondFocus).toHaveBeenCalledTimes(1);
        expect(inputNumberComponentInstance.onSecondBlur).not.toHaveBeenCalled();
        flush();
    }));

    it('should Only floating point numbers can be entered work', fakeAsync(() => {
        const testValueToken = [
            { from: '-', to: '' },
            { from: '-3', to: '0' },
            { from: '-3abc', to: '0' },
            { from: '-3.1', to: '0' }
        ];
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        testValueToken.forEach(item => {
            const inputNumberComponent = inputNumberComponentInstance.inputNumberComponent();
            inputNumberComponent.onModelChange(item.from);
            dispatchKeyboardEvent(inputElement, 'keydown', keycodes.ENTER);
            tick();
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            flush();
            expect(inputNumberComponent.displayValue()).toBe(item.to);
        });
    }));

    it('should isInputNumber function test', fakeAsync(() => {
        const trueTokens = ['1.', '1.e', '1.E', '1.e+', '1.E+', '-1.e', '-1.', '-1.e+', '.e', '.E', '1e1', '1E', '', 'E', 'e', '+', '-'];
        const falseToken = ['1..', '1ab.', '1e.', 'abc'];
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        trueTokens.forEach(token => {
            expect(inputNumberComponentInstance.inputNumberComponent().isInputNumber(token)).toBe(true);
        });
        falseToken.forEach(token => {
            expect(inputNumberComponentInstance.inputNumberComponent().isInputNumber(token)).toBe(false);
        });
    }));

    it('should set activeValue to value if it is a number', () => {
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        const component = inputNumberComponentInstance.inputNumberComponent();
        component.onModelChange('123');
        expect(component.activeValue).toBe('123');
    });

    it('should call parser with value', () => {
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        const component = inputNumberComponentInstance.inputNumberComponent();
        const parserSpy = vi.spyOn(component, 'parser');
        component.onModelChange('123');
        expect(parserSpy).toHaveBeenCalledWith('123');
    });

    it('should call getCurrentValidValue with the parsed value', () => {
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        const component = inputNumberComponentInstance.inputNumberComponent();
        const parserSpy = vi.spyOn(component, 'parser').mockReturnValue('123');
        const getCurrentValidValueSpy = vi.spyOn(component, 'getCurrentValidValue').mockReturnValue(undefined);
        component.onModelChange('123');
        expect(parserSpy).toHaveBeenCalled();
        expect(getCurrentValidValueSpy).toHaveBeenCalledWith('123');
    });

    it('should call updateValidValue and onChangeFn with the valid value', () => {
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        const component = inputNumberComponentInstance.inputNumberComponent();
        const getCurrentValidValueSpy = vi.spyOn(component, 'getCurrentValidValue').mockReturnValue('456');
        const updateValidValueSpy = vi.spyOn(component, 'updateValidValue');
        const changeFnSpy = vi.spyOn(component, 'onChangeFn' as any).mockReturnValue(undefined);
        component.onModelChange('123');
        expect(getCurrentValidValueSpy).toHaveBeenCalled();
        expect(updateValidValueSpy).toHaveBeenCalledWith('456');
        expect(changeFnSpy).toHaveBeenCalledWith('456');
    });

    it('should call step change callback when click arrow', fakeAsync(() => {
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        const upElement = inputNumberDebugElement.nativeElement.querySelector('.input-number-handler-up');
        expect(upElement).toBeTruthy();
        tick();
        dispatchMouseEvent(upElement, 'mousedown');
        expect(inputNumberComponentInstance.stepChange).toHaveBeenCalled();
        flush();
        const downElement = inputNumberDebugElement.nativeElement.querySelector('.input-number-handler-down');
        expect(downElement).toBeTruthy();
        tick();
        dispatchMouseEvent(downElement, 'mousedown');
        expect(inputNumberComponentInstance.stepChange).toHaveBeenCalled();
        flush();
    }));

    it('should validValue be empty when value to null', fakeAsync(() => {
        inputNumberComponentInstance.modelValue = null;
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        const component = inputNumberComponentInstance.inputNumberComponent();
        const getCurrentValidValueSpy = vi.spyOn(component, 'getCurrentValidValue').mockReturnValue(undefined);
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        tick();
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(getCurrentValidValueSpy).toHaveBeenCalled();
        expect(component.validValue).toBe('');
    }));

    it.skip('should show step controls default and support hidden step controls', () => {
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();

        const stepControlsElement1 = fixture.debugElement
            .query(By.css('.thy-input-number-first'))
            .query(By.css('.input-number-handler-wrap'));
        expect(stepControlsElement1).toBeTruthy();

        const stepControlsElement2 = fixture.debugElement
            .query(By.css('.thy-input-number-second'))
            .query(By.css('.input-number-handler-wrap'));
        expect(stepControlsElement2).toBeFalsy();
    });
});
