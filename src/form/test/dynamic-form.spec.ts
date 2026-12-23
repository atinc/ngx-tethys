import { provideHttpClient } from '@angular/common/http';
import { Component, viewChild, ChangeDetectionStrategy, input, ChangeDetectorRef } from '@angular/core';
import { ComponentFixture, fakeAsync, flushMicrotasks, TestBed, tick } from '@angular/core/testing';
import { Field, FormField, ValidationError } from '@angular/forms/signals';
import { By } from '@angular/platform-browser';
import { provideNoopAnimations } from '@angular/platform-browser/animations';
import { ThyButton } from 'ngx-tethys/button';
import { ThyCheckbox } from 'ngx-tethys/checkbox';
import { ThyDatePicker, ThyRangePicker } from 'ngx-tethys/date-picker';
import {
    provideThyDynamicFormFieldTypes,
    THY_FORM_CONFIG,
    ThyDynamicForm,
    ThyDynamicFormFieldSchema,
    ThyDynamicFormStatus,
    ThyDynamicFormValue,
    ThyFormLayout,
    ThyFormModule,
    ThyFormValidatorLoader
} from 'ngx-tethys/form';
import { ThySelect } from 'ngx-tethys/select';
import { ThySwitch } from 'ngx-tethys/switch';
import { bypassSanitizeProvider, dispatchFakeEvent, injectDefaultSvgIconSet } from 'ngx-tethys/testing';
import { ThyTimePicker } from 'ngx-tethys/time-picker';
import { SafeAny } from 'ngx-tethys/types';

@Component({
    selector: 'thy-test-dynamic-member-field',
    template: ` <input class="test-member-field" [formField]="field()" [id]="fieldSchema().key" [attr.data-testid]="'member-field'" /> `,
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [FormField]
})
class TestMemberFieldComponent {
    readonly field = input.required<Field<SafeAny>>();
    readonly fieldSchema = input.required<ThyDynamicFormFieldSchema>();
    readonly size = input('md');
    readonly invalid = input(false);
}

@Component({
    selector: 'thy-test-dynamic-override-input-field',
    template: ` <input class="test-override-input" [formField]="field()" [id]="fieldSchema().key" /> `,
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [FormField]
})
class TestOverrideInputFieldComponent {
    readonly field = input.required<Field<SafeAny>>();
    readonly fieldSchema = input.required<ThyDynamicFormFieldSchema>();
    readonly size = input('md');
    readonly invalid = input(false);
}

@Component({
    selector: 'thy-test-dynamic-form',
    template: `
        <thy-dynamic-form
            [thyFields]="fields"
            [(thyValue)]="value"
            [thyLayout]="layout"
            [thySize]="size"
            [thyLabelWidth]="labelWidth"
            (thyValueChange)="onValueChange($event)"
            (thyFieldValueChange)="onFieldValueChange($event)"
            (thyStatusChange)="onStatusChange($event)"
            (thySubmit)="onSubmit($event)">
            <button id="submit" type="submit" [thyButton]="'primary'">Save</button>
            <button id="reset" type="reset">Reset</button>
        </thy-dynamic-form>
    `,
    imports: [ThyDynamicForm, ThyButton]
})
class TestDynamicFormComponent {
    readonly dynamicForm = viewChild.required(ThyDynamicForm);

    fields: ThyDynamicFormFieldSchema[] = [];

    value: ThyDynamicFormValue = {};

    layout: ThyFormLayout | undefined = undefined;

    size: 'xs' | 'sm' | 'md' | 'lg' = 'md';

    labelWidth = '120px';

    valueChanges: ThyDynamicFormValue[] = [];

    fieldValueChanges: { key: string; value: unknown }[] = [];

    submits: ThyDynamicFormValue[] = [];

    statusChanges: ThyDynamicFormStatus[] = [];

    onValueChange(value: ThyDynamicFormValue) {
        this.valueChanges.push(value);
    }

    onFieldValueChange(event: { key: string; value: unknown }) {
        this.fieldValueChanges.push(event);
    }

    onSubmit(value: ThyDynamicFormValue) {
        this.submits.push(value);
    }

    onStatusChange(status: ThyDynamicFormStatus) {
        this.statusChanges.push(status);
    }
}

describe('dynamic-form', () => {
    let fixture: ComponentFixture<TestDynamicFormComponent>;
    let testComponent: TestDynamicFormComponent;
    let formElement: HTMLElement;

    beforeEach(fakeAsync(() => {
        TestBed.configureTestingModule({
            imports: [ThyFormModule],
            providers: [bypassSanitizeProvider, provideHttpClient(), provideNoopAnimations()]
        }).compileComponents();
        injectDefaultSvgIconSet();
    }));

    function setFields(fields: ThyDynamicFormFieldSchema[]) {
        fixture = TestBed.createComponent(TestDynamicFormComponent);
        testComponent = fixture.componentInstance;
        testComponent.fields = fields;
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        formElement = fixture.debugElement.query(By.css('form')).nativeElement;
    }

    function setValue(value: ThyDynamicFormValue) {
        testComponent.value = value;
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
    }

    it('should apply defaultValue when value is not set', () => {
        setFields([{ key: 'name', kind: 'input', defaultValue: 'Ada' }]);
        expect(formElement.querySelector('input')?.value).toBe('Ada');
        expect(testComponent.value).toEqual({ name: 'Ada' });
        expect(testComponent.valueChanges.at(-1)).toEqual({ name: 'Ada' });
    });

    it('should not emit thyValueChange when value is written', () => {
        setFields([{ key: 'name', kind: 'input', defaultValue: 'Ada' }]);
        testComponent.valueChanges.length = 0;
        setValue({ name: 'Lin' });
        expect(testComponent.valueChanges.length).toBe(0);
        expect(formElement.querySelector('input')?.value).toBe('Lin');
    });

    it('should emit field and model changes when Signal Forms updates the model', () => {
        setFields([{ key: 'name', kind: 'input' }]);
        testComponent.valueChanges.length = 0;
        testComponent.fieldValueChanges.length = 0;

        testComponent.dynamicForm().getField('name')().value.set('Ada');
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();

        expect(testComponent.value).toEqual({ name: 'Ada' });
        expect(testComponent.valueChanges).toEqual([{ name: 'Ada' }]);
        expect(testComponent.fieldValueChanges).toEqual([{ key: 'name', value: 'Ada' }]);
    });

    it('should keep a value update made from thyFieldValueChange', fakeAsync(() => {
        setFields([
            { key: 'organization', kind: 'select' },
            { key: 'project', kind: 'select' }
        ]);
        tick();
        testComponent.dynamicForm().getField('project')().value.set('project-a1');
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();

        testComponent.onFieldValueChange = event => {
            testComponent.fieldValueChanges.push(event);
            if (event.key === 'organization') {
                testComponent.value = { ...testComponent.value, project: null };
            }
        };

        testComponent.dynamicForm().getField('organization')().value.set('organization-b');
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();

        expect(testComponent.value).toEqual({ organization: 'organization-b', project: null });
        expect(testComponent.dynamicForm().fieldTree().value()).toEqual({ organization: 'organization-b', project: null });
    }));

    it('should not emit changes when the model input is updated externally', () => {
        setFields([{ key: 'name', kind: 'input' }]);
        testComponent.valueChanges.length = 0;
        testComponent.fieldValueChanges.length = 0;

        setValue({ name: 'Lin' });

        expect(testComponent.valueChanges).toEqual([]);
        expect(testComponent.fieldValueChanges).toEqual([]);
        expect(formElement.querySelector('input')?.value).toBe('Lin');
    });

    it('should preserve an explicit null default value', () => {
        setFields([{ key: 'organization', kind: 'select', defaultValue: null }]);
        expect(testComponent.dynamicForm().fieldTree().value()).toEqual({ organization: null });

        testComponent.dynamicForm().getField('organization')().value.set('organization-a');
        testComponent.dynamicForm().reset();
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();

        expect(testComponent.dynamicForm().fieldTree().value()).toEqual({ organization: null });
    });

    it('should not emit the initial status and should emit only when status changes after a field update', fakeAsync(() => {
        setFields([{ key: 'name', kind: 'input', props: { required: true } }]);
        tick();
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();

        expect(testComponent.statusChanges).toEqual([]);

        const input = formElement.querySelector('input')!;
        input.value = '';
        dispatchFakeEvent(input, 'input');
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        tick();
        expect(testComponent.statusChanges).toEqual([]);

        input.value = 'Ada';
        dispatchFakeEvent(input, 'input');
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        tick();
        expect(testComponent.statusChanges.at(-1)).toEqual({
            valid: true,
            invalid: false,
            submitting: false
        });
    }));

    it('should not emit when the initial async validation settles', fakeAsync(() => {
        let resolveValidation: ((errors: ValidationError | ValidationError[] | null) => void) | undefined;
        setFields([
            {
                key: 'code',
                kind: 'input',
                defaultValue: 'available',
                asyncValidators: [
                    () =>
                        new Promise(resolve => {
                            resolveValidation = resolve;
                        })
                ]
            }
        ]);
        tick();
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();

        expect(testComponent.dynamicForm().getField('code')().pending()).toBe(true);
        expect(testComponent.statusChanges).toEqual([]);

        resolveValidation?.(null);
        flushMicrotasks();
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();

        expect(testComponent.dynamicForm().getField('code')().pending()).toBe(false);
        expect(testComponent.statusChanges).toEqual([]);
    }));

    it('should reject duplicate field keys before building the form', () => {
        expect(() =>
            setFields([
                { key: 'name', kind: 'input' },
                { key: 'name', kind: 'textarea' }
            ])
        ).toThrowError('Duplicate dynamic form field key: "name"');
    });

    it('should show required error after submit and not emit thySubmit', () => {
        setFields([
            {
                key: 'name',
                kind: 'input',
                errorMessages: { required: '请填写名称' },
                props: { label: '名称', required: true }
            }
        ]);
        setValue({ name: '' });

        fixture.debugElement.query(By.css('#submit')).nativeElement.click();
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();

        expect(testComponent.submits).toEqual([]);
        expect(formElement.textContent).toContain('请填写名称');
        expect(formElement.querySelector('input')?.classList.contains('is-invalid')).toBe(true);
        expect(formElement.querySelector('.invalid-feedback')?.textContent).toBe('请填写名称');
    });

    it('should default number fields to null instead of empty string', () => {
        setFields([{ key: 'age', kind: 'number', props: { required: true } }]);
        expect(testComponent.value).toEqual({ age: null });
        expect(testComponent.dynamicForm().getField('age')().invalid()).toBe(true);
    });

    it('should treat empty array as required for multiple select', () => {
        setFields([
            {
                key: 'tags',
                kind: 'select',
                errorMessages: { required: '请至少选择一项' },
                props: {
                    required: true,
                    multiple: true,
                    options: [
                        { value: 'a', label: 'A' },
                        { value: 'b', label: 'B' }
                    ]
                }
            }
        ]);

        expect(testComponent.value).toEqual({ tags: [] });
        expect(testComponent.dynamicForm().getField('tags')().invalid()).toBe(true);

        fixture.debugElement.query(By.css('#submit')).nativeElement.click();
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();

        expect(testComponent.submits).toEqual([]);
        expect(formElement.querySelector('.invalid-feedback')?.textContent).toBe('请至少选择一项');

        testComponent.dynamicForm().getField('tags')().value.set(['a']);
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(testComponent.dynamicForm().getField('tags')().invalid()).toBe(false);

        fixture.debugElement.query(By.css('#submit')).nativeElement.click();
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(testComponent.submits).toEqual([{ tags: ['a'] }]);
    });

    it('should emit form value from thySubmit when valid', () => {
        setFields([{ key: 'name', kind: 'input', props: { required: true } }]);
        setValue({ name: 'Ada' });

        fixture.debugElement.query(By.css('#submit')).nativeElement.click();
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();

        expect(testComponent.submits).toEqual([{ name: 'Ada' }]);
    });

    it('should use ThyFormValidatorLoader message when errorMessages is absent', () => {
        setFields([{ key: 'name', kind: 'input', props: { required: true } }]);
        setValue({ name: '' });
        fixture.debugElement.query(By.css('#submit')).nativeElement.click();
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        const loader = TestBed.inject(ThyFormValidatorLoader);
        const message = formElement.querySelector('.invalid-feedback')?.textContent?.trim();
        expect(message).toBe(loader.getErrorMessage('name', 'required'));
        expect(formElement.querySelector('input')?.classList.contains('is-invalid')).toBe(true);
    });

    it('should interpolate loader minlength message', () => {
        setFields([{ key: 'name', kind: 'input', props: { minlength: 2 } }]);
        const input = formElement.querySelector('input')!;
        input.value = 'a';
        dispatchFakeEvent(input, 'input');
        dispatchFakeEvent(input, 'blur');
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        const loader = TestBed.inject(ThyFormValidatorLoader);
        const message = formElement.querySelector('.invalid-feedback')?.textContent?.trim();
        expect(message).toBe(loader.getErrorMessage('name', 'minlength').replace('{minlength}', '2'));
    });

    it('should not use validator payload when loader has a message', fakeAsync(() => {
        setFields([
            {
                key: 'name',
                kind: 'input',
                validators: [ctx => (ctx.value ? null : { kind: 'required', message: 'from validator' })]
            }
        ]);
        setValue({ name: '' });
        fixture.debugElement.query(By.css('#submit')).nativeElement.click();
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        tick();
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        const loader = TestBed.inject(ThyFormValidatorLoader);
        expect(formElement.querySelector('.invalid-feedback')?.textContent?.trim()).toBe(loader.getErrorMessage('name', 'required'));
    }));

    it('should apply a custom function validator', fakeAsync(() => {
        setFields([
            {
                key: 'code',
                kind: 'input',
                validators: [
                    ctx => {
                        const value = String(ctx.value ?? '');
                        if (!value) {
                            return null;
                        }
                        return value === 'ok' ? null : { kind: 'codeIsOk', message: '必须输入 ok' };
                    }
                ]
            }
        ]);
        const input = formElement.querySelector('input')!;
        input.value = 'no';
        dispatchFakeEvent(input, 'input');
        dispatchFakeEvent(input, 'blur');
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        tick();
        fixture.debugElement.query(By.css('#submit')).nativeElement.click();
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        tick();
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(formElement.textContent).toContain('必须输入 ok');
        expect(formElement.querySelector('input')?.classList.contains('is-invalid')).toBe(true);
    }));

    it('should provide formValue and preserve all synchronous validator errors', fakeAsync(() => {
        setFields([
            { key: 'password', kind: 'input' },
            {
                key: 'confirmation',
                kind: 'input',
                validators: [
                    ({ value, formValue }) => (value === formValue['password'] ? null : { kind: 'passwordMismatch' }),
                    () => [{ kind: 'firstCustomError' }, { kind: 'secondCustomError' }]
                ]
            }
        ]);
        setValue({ password: 'secret', confirmation: 'different' });
        tick();

        expect(
            testComponent
                .dynamicForm()
                .getField('confirmation')()
                .errors()
                .map(error => error.kind)
        ).toEqual(['passwordMismatch', 'firstCustomError', 'secondCustomError']);
    }));

    it('should show custom validator payload when the validator returns a Promise', fakeAsync(() => {
        setFields([
            {
                key: 'code',
                kind: 'input',
                asyncValidators: [
                    ctx => {
                        const value = String(ctx.value ?? '');
                        if (!value) {
                            return Promise.resolve(null);
                        }
                        return Promise.resolve(value === 'ok' ? null : { kind: 'codeIsOk', message: '必须输入 ok' });
                    }
                ]
            }
        ]);
        const input = formElement.querySelector('input')!;
        input.value = 'no';
        dispatchFakeEvent(input, 'input');
        dispatchFakeEvent(input, 'blur');
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        tick();
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(formElement.textContent).toContain('必须输入 ok');
        expect(formElement.querySelector('input')?.classList.contains('is-invalid')).toBe(true);
    }));

    it('should aggregate asynchronous validator errors and preserve rejected validators', fakeAsync(() => {
        setFields([
            {
                key: 'code',
                kind: 'input',
                asyncValidators: [
                    ({ value, formValue }) =>
                        Promise.resolve(
                            value === formValue['expectedCode'] ? null : [{ kind: 'firstAsyncError' }, { kind: 'secondAsyncError' }]
                        ),
                    () => Promise.reject(new Error('validation failed'))
                ]
            },
            { key: 'expectedCode', kind: 'input' }
        ]);
        setValue({ code: 'wrong', expectedCode: 'ok' });
        tick();
        flushMicrotasks();
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();

        const errors = testComponent.dynamicForm().getField('code')().errors();
        expect(errors.map(error => error.kind)).toEqual(['firstAsyncError', 'secondAsyncError', 'asyncValidation']);
        expect(errors[2].message).toBe('validation failed');
    }));

    it('should emit only when the final stable status changes after async validation', fakeAsync(() => {
        const validationResolvers: Array<(errors: ValidationError | ValidationError[] | null) => void> = [];
        setFields([
            {
                key: 'code',
                kind: 'input',
                defaultValue: 'available',
                props: { required: true },
                asyncValidators: [
                    () =>
                        new Promise(resolve => {
                            validationResolvers.push(resolve);
                        })
                ]
            }
        ]);
        tick();
        validationResolvers.shift()?.(null);
        flushMicrotasks();
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();

        expect(testComponent.dynamicForm().status().valid).toBe(true);
        expect(testComponent.statusChanges).toEqual([]);

        const input = formElement.querySelector('input')!;
        input.value = 'still-available';
        dispatchFakeEvent(input, 'input');
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        tick();

        expect(testComponent.dynamicForm().getField('code')().pending()).toBe(true);
        expect(testComponent.statusChanges).toEqual([]);

        validationResolvers.shift()?.(null);
        flushMicrotasks();
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();

        expect(testComponent.dynamicForm().getField('code')().pending()).toBe(false);
        expect(testComponent.dynamicForm().status().valid).toBe(true);
        expect(testComponent.statusChanges).toEqual([]);

        input.value = 'reserved';
        dispatchFakeEvent(input, 'input');
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        tick();

        expect(testComponent.statusChanges).toEqual([]);

        validationResolvers.shift()?.({ kind: 'unavailable', message: '该值已被占用' });
        flushMicrotasks();
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();

        expect(testComponent.dynamicForm().status().invalid).toBe(true);
        expect(testComponent.statusChanges).toEqual([
            {
                valid: false,
                invalid: true,
                submitting: false
            }
        ]);
    }));

    it('should update select disabled state when fields change', fakeAsync(() => {
        const options = [{ value: 'organization-a', label: 'Organization A' }];
        setFields([
            {
                key: 'organization',
                kind: 'select',
                props: { disabled: true, options }
            }
        ]);
        tick();
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();

        expect(testComponent.dynamicForm().getField('organization')().disabled()).toBe(true);
        const updatedSelect = formElement.querySelector('thy-select')!;
        expect(updatedSelect.querySelector('.form-control-custom')?.classList.contains('disabled')).toBe(true);

        testComponent.fields = [{ key: 'organization', kind: 'select', props: { options } }];
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        tick();
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();

        expect(testComponent.dynamicForm().getField('organization')().disabled()).toBe(false);
        expect(updatedSelect.querySelector('.form-control-custom')?.classList.contains('disabled')).toBe(false);
    }));

    it('should update select options from fields without rebuilding the form or changing its value', () => {
        setFields([{ key: 'project', kind: 'select', props: { options: [] } }]);
        const fieldTree = testComponent.dynamicForm().fieldTree;
        const projectField = testComponent.dynamicForm().getField('project');
        const select = fixture.debugElement.query(By.directive(ThySelect)).componentInstance as ThySelect;
        testComponent.valueChanges.length = 0;

        testComponent.fields = [
            {
                key: 'project',
                kind: 'select',
                props: { options: [{ value: 'project-a', label: 'Project A' }] }
            }
        ];
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();

        expect(select.thyOptions()).toEqual([{ value: 'project-a', label: 'Project A' }]);
        expect(testComponent.dynamicForm().fieldTree).toBe(fieldTree);
        expect(testComponent.dynamicForm().getField('project')).toBe(projectField);
        expect(testComponent.value).toEqual({ project: null });
        expect(testComponent.valueChanges).toEqual([]);
    });

    it('should disable a field when disabled is true', () => {
        setFields([
            { key: 'role', kind: 'select', props: { options: [{ value: 'dev', label: '开发' }] } },
            { key: 'title', kind: 'input', props: { disabled: true } }
        ]);
        setValue({ role: 'dev', title: '工程师' });
        const titleInput = formElement.querySelector<HTMLInputElement>('#title');
        expect(testComponent.dynamicForm().getField('title')().disabled()).toBe(true);
        expect(titleInput).toBeTruthy();
        expect(titleInput?.disabled).toBe(true);
    });

    it('should update field behavior without rebuilding the form', fakeAsync(() => {
        setFields([{ key: 'name', kind: 'input', props: { label: '名称' } }]);
        const fieldTree = testComponent.dynamicForm().fieldTree;
        const nameField = testComponent.dynamicForm().getField('name');

        testComponent.fields = [{ key: 'name', kind: 'input', props: { label: '名称', required: true, disabled: true, readonly: true } }];
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        tick();
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();

        expect(testComponent.dynamicForm().fieldTree).toBe(fieldTree);
        expect(testComponent.dynamicForm().getField('name')).toBe(nameField);
        expect(nameField().required()).toBe(true);
        expect(nameField().disabled()).toBe(true);
        expect(nameField().readonly()).toBe(true);
        const input = formElement.querySelector('input')!;
        expect(input.required).toBe(true);
        expect(input.disabled).toBe(true);
        expect(input.readOnly).toBe(true);

        testComponent.fields = [{ key: 'name', kind: 'input', props: { label: '名称' } }];
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        tick();
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();

        expect(nameField().required()).toBe(false);
        expect(nameField().disabled()).toBe(false);
        expect(nameField().readonly()).toBe(false);
        expect(input.required).toBe(false);
        expect(input.disabled).toBe(false);
        expect(input.readOnly).toBe(false);
    }));

    it('should replace the whole form value', () => {
        setFields([
            { key: 'role', kind: 'select', props: { options: [{ value: 'dev', label: '开发' }] } },
            { key: 'title', kind: 'input' }
        ]);
        setValue({ role: 'dev', title: '初级' });
        setValue({ role: null, title: '工程师' });
        expect(testComponent.dynamicForm().getField('role')().value()).toBeNull();
        expect(testComponent.dynamicForm().getField('title')().value()).toBe('工程师');
    });

    it('should not overwrite an in-progress value with an echoed value', () => {
        setFields([{ key: 'name', kind: 'input' }]);
        const input = formElement.querySelector('input')!;
        input.value = 'Ada';
        dispatchFakeEvent(input, 'input');
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        setValue({ name: 'Ada' });
        expect(input.value).toBe('Ada');
        expect(formElement.querySelector('input')).toBe(input);
    });

    it('should update the model immediately when debounce is not set', () => {
        setFields([{ key: 'name', kind: 'input' }]);
        const input = formElement.querySelector('input')!;
        input.value = 'Ada';
        dispatchFakeEvent(input, 'input');
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(testComponent.dynamicForm().getField('name')().value()).toBe('Ada');
    });

    it('should update the model after a numeric debounce', fakeAsync(() => {
        setFields([{ key: 'name', kind: 'input', debounce: 300 }]);
        const input = formElement.querySelector('input')!;
        input.value = 'Ada';
        dispatchFakeEvent(input, 'input');
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(testComponent.dynamicForm().getField('name')().value()).toBe('');

        tick(300);
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(testComponent.dynamicForm().getField('name')().value()).toBe('Ada');
    }));

    it('should update and show errors after blur when debounce is blur', () => {
        setFields([{ key: 'name', kind: 'input', debounce: 'blur', props: { required: true, minlength: 2 } }]);
        const input = formElement.querySelector('input')!;
        input.value = 'a';
        dispatchFakeEvent(input, 'input');
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(testComponent.dynamicForm().getField('name')().value()).toBe('');
        expect(formElement.querySelector('.invalid-feedback')).toBeFalsy();

        dispatchFakeEvent(input, 'blur');
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(testComponent.dynamicForm().getField('name')().value()).toBe('a');
        expect(formElement.querySelector('.invalid-feedback')).toBeTruthy();
    });

    it('should apply form size to input and textarea', () => {
        setFields([
            { key: 'name', kind: 'input' },
            { key: 'bio', kind: 'textarea' }
        ]);
        testComponent.size = 'sm';
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(formElement.querySelector('input')?.classList.contains('form-control-sm')).toBe(true);
        expect(formElement.querySelector('textarea')?.classList.contains('form-control-sm')).toBe(true);
    });

    it('should default layout to horizontal like thyForm', () => {
        setFields([{ key: 'name', kind: 'input', props: { label: 'Name' } }]);
        const host = fixture.debugElement.query(By.directive(ThyDynamicForm)).nativeElement as HTMLElement;
        expect(host.classList.contains('thy-form')).toBe(true);
        expect(host.classList.contains('thy-dynamic-form')).toBe(true);
        expect(host.classList.contains('thy-form-horizontal')).toBe(true);
        expect(testComponent.dynamicForm().isHorizontal).toBe(true);
        const formGroup = formElement.querySelector('thy-form-group');
        expect(formGroup?.classList.contains('row')).toBe(true);
        expect(formGroup?.querySelector('.col-form-label')).toBeTruthy();
        expect(formGroup?.querySelector('.col-form-control')).toBeTruthy();
        expect(formGroup?.querySelector('.thy-dynamic-form-control')).toBeTruthy();
        expect(formGroup?.querySelector('.thy-dynamic-form-control-input')).toBeTruthy();
        expect(formGroup?.querySelector('.thy-dynamic-form-control-input input')).toBeTruthy();
    });

    it('should fall back to THY_FORM_CONFIG.layout when thyLayout is unset', () => {
        TestBed.resetTestingModule();
        TestBed.configureTestingModule({
            imports: [ThyFormModule],
            providers: [
                bypassSanitizeProvider,
                provideHttpClient(),
                provideNoopAnimations(),
                { provide: THY_FORM_CONFIG, useValue: { layout: 'vertical', footerAlign: 'left' } }
            ]
        }).compileComponents();
        injectDefaultSvgIconSet();

        setFields([{ key: 'name', kind: 'input', props: { label: 'Name' } }]);
        const host = fixture.debugElement.query(By.directive(ThyDynamicForm)).nativeElement as HTMLElement;
        expect(host.classList.contains('thy-form-vertical')).toBe(true);
        expect(testComponent.dynamicForm().isHorizontal).toBe(false);
        expect(formElement.querySelector('thy-form-group')?.classList.contains('row')).toBe(false);
    });

    it('should switch layout classes and form-group horizontal state', () => {
        setFields([{ key: 'name', kind: 'input', props: { label: 'Name' } }]);
        const host = fixture.debugElement.query(By.directive(ThyDynamicForm)).nativeElement as HTMLElement;

        expect(formElement.querySelector('.thy-dynamic-form-fields')).toBeTruthy();
        expect(formElement.querySelector('thy-form-group')?.classList.contains('row')).toBe(true);

        testComponent.layout = 'vertical';
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(host.classList.contains('thy-form-vertical')).toBe(true);
        expect(host.classList.contains('thy-form-horizontal')).toBe(false);
        expect(testComponent.dynamicForm().isHorizontal).toBe(false);
        expect(formElement.querySelector('thy-form-group')?.classList.contains('row')).toBe(false);
        expect(formElement.querySelector('.col-form-label')).toBeFalsy();

        testComponent.layout = 'inline';
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(host.classList.contains('thy-dynamic-form-inline')).toBe(true);
        expect(host.classList.contains('thy-form-inline')).toBe(false);
        expect(testComponent.dynamicForm().isHorizontal).toBe(false);
        expect(formElement.querySelector('#submit')).toBeTruthy();
        expect(formElement.querySelector('.thy-dynamic-form-actions')).toBeTruthy();
    });

    it('should pass radio props.inline to thy-radio-group without coupling form layout', () => {
        setFields([
            {
                key: 'contact',
                kind: 'radio',
                props: {
                    inline: true,
                    options: [
                        { value: 'email', label: 'Email' },
                        { value: 'phone', label: 'Phone' }
                    ]
                }
            },
            {
                key: 'priority',
                kind: 'radio',
                props: {
                    options: [
                        { value: 'low', label: 'Low' },
                        { value: 'high', label: 'High' }
                    ]
                }
            }
        ]);

        const groups = fixture.debugElement.queryAll(By.css('thy-radio-group'));
        expect(groups[0].componentInstance.thyInline()).toBe(true);
        expect(groups[0].nativeElement.classList.contains('radio-group-layout-flex')).toBe(true);
        expect(groups[1].componentInstance.thyInline()).toBe(false);
        expect(groups[1].nativeElement.classList.contains('radio-group-layout-flex')).toBe(false);

        testComponent.layout = 'inline';
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(groups[0].componentInstance.thyInline()).toBe(true);
        expect(groups[1].componentInstance.thyInline()).toBe(false);
    });

    it('should keep compatibility with legacy props.layout', () => {
        setFields([
            {
                key: 'contact',
                kind: 'radio',
                props: {
                    layout: 'flex',
                    options: [
                        { value: 'email', label: 'Email' },
                        { value: 'phone', label: 'Phone' }
                    ]
                }
            }
        ]);

        const group = fixture.debugElement.query(By.css('thy-radio-group'));
        expect(group.componentInstance.thyInline()).toBe(true);
        expect(group.nativeElement.classList.contains('radio-group-layout-flex')).toBe(true);
    });

    it('should prefer explicit props.inline over legacy props.layout', () => {
        setFields([
            {
                key: 'contact',
                kind: 'radio',
                props: {
                    inline: false,
                    layout: 'flex',
                    options: [
                        { value: 'email', label: 'Email' },
                        { value: 'phone', label: 'Phone' }
                    ]
                }
            }
        ]);

        const group = fixture.debugElement.query(By.css('thy-radio-group'));
        expect(group.componentInstance.thyInline()).toBe(false);
        expect(group.nativeElement.classList.contains('radio-group-layout-flex')).toBe(false);
    });

    it('should reset values to defaultValue or empty and clear displayed errors', () => {
        setFields([
            { key: 'name', kind: 'input', defaultValue: 'Ada', props: { required: true } },
            {
                key: 'title',
                kind: 'input',
                errorMessages: { required: '请填写职称' },
                props: { required: true }
            },
            { key: 'bio', kind: 'textarea' },
            { key: 'role', kind: 'select', props: { options: [{ value: 'dev', label: '开发' }] } },
            {
                key: 'tags',
                kind: 'select',
                defaultValue: ['a'],
                props: { multiple: true, options: [{ value: 'a', label: 'A' }] }
            }
        ]);
        setValue({ name: 'Lin', title: '工程师', bio: 'hi', role: 'dev', tags: ['a'] });
        testComponent.dynamicForm().getField('title')().value.set('');
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        fixture.debugElement.query(By.css('#submit')).nativeElement.click();
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(formElement.querySelector('.invalid-feedback')?.textContent).toContain('请填写职称');

        testComponent.valueChanges.length = 0;
        testComponent.dynamicForm().reset();
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();

        const form = testComponent.dynamicForm().fieldTree;
        expect(form().value()).toEqual({ name: 'Ada', title: '', bio: '', role: null, tags: ['a'] });
        expect(testComponent.dynamicForm().getField('title')().dirty()).toBe(false);
        expect(testComponent.dynamicForm().getField('title')().touched()).toBe(false);
        expect(formElement.querySelector('.invalid-feedback')).toBeFalsy();
        expect(formElement.querySelector('.is-invalid')).toBeFalsy();
        expect((formElement.querySelector('#name') as HTMLInputElement).value).toBe('Ada');
        expect((formElement.querySelector('#title') as HTMLInputElement).value).toBe('');
        expect(testComponent.valueChanges.at(-1)).toEqual({ name: 'Ada', title: '', bio: '', role: null, tags: ['a'] });
    });

    it('should reset to defaultValue when a reset button is clicked', () => {
        setFields([
            { key: 'name', kind: 'input', defaultValue: 'Ada', props: { required: true } },
            {
                key: 'title',
                kind: 'input',
                errorMessages: { required: '请填写职称' },
                props: { required: true }
            }
        ]);
        setValue({ name: 'Lin', title: '' });
        fixture.debugElement.query(By.css('#submit')).nativeElement.click();
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(formElement.querySelector('.invalid-feedback')).toBeTruthy();

        testComponent.valueChanges.length = 0;
        fixture.debugElement.query(By.css('#reset')).nativeElement.click();
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();

        expect(testComponent.dynamicForm().fieldTree().value()).toEqual({ name: 'Ada', title: '' });
        expect(testComponent.dynamicForm().getField('title')().dirty()).toBe(false);
        expect(formElement.querySelector('.invalid-feedback')).toBeFalsy();
        expect((formElement.querySelector('#name') as HTMLInputElement).value).toBe('Ada');
        expect(testComponent.valueChanges.at(-1)).toEqual({ name: 'Ada', title: '' });
    });

    it('should clear radio and checkbox validation feedback after reset', () => {
        setFields([
            { key: 'subscribe', kind: 'checkbox', props: { required: true, label: 'Subscribe' } },
            {
                key: 'contact',
                kind: 'radio',
                props: {
                    required: true,
                    label: 'Contact',
                    inline: true,
                    options: [
                        { value: 'email', label: 'Email' },
                        { value: 'phone', label: 'Phone' }
                    ]
                }
            }
        ]);
        fixture.debugElement.query(By.css('#submit')).nativeElement.click();
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(formElement.querySelectorAll('.invalid-feedback').length).toBeGreaterThan(0);
        expect(testComponent.dynamicForm().getField('contact')().touched()).toBe(true);
        expect(testComponent.dynamicForm().getField('subscribe')().touched()).toBe(true);

        fixture.debugElement.query(By.css('#reset')).nativeElement.click();
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();

        expect(testComponent.dynamicForm().getField('contact')().touched()).toBe(false);
        expect(testComponent.dynamicForm().getField('subscribe')().touched()).toBe(false);
        expect(formElement.querySelector('.invalid-feedback')).toBeFalsy();
    });

    it('should clear change errors and keep a disabled field disabled after reset', () => {
        setFields([
            { key: 'name', kind: 'input', props: { required: true, minlength: 2 } },
            { key: 'title', kind: 'input', defaultValue: '初级', props: { disabled: true } }
        ]);
        const input = formElement.querySelector('#name') as HTMLInputElement;
        input.value = 'a';
        dispatchFakeEvent(input, 'input');
        dispatchFakeEvent(input, 'blur');
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(formElement.querySelector('.invalid-feedback')).toBeTruthy();

        testComponent.dynamicForm().getField('title')().value.set('工程师');
        testComponent.dynamicForm().reset();
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();

        const form = testComponent.dynamicForm().fieldTree;
        expect(testComponent.dynamicForm().getField('name')().value()).toBe('');
        expect(testComponent.dynamicForm().getField('name')().dirty()).toBe(false);
        expect(testComponent.dynamicForm().getField('title')().value()).toBe('初级');
        expect(testComponent.dynamicForm().getField('title')().disabled()).toBe(true);
        expect(formElement.querySelector('.invalid-feedback')).toBeFalsy();
        expect(formElement.querySelector('.is-invalid')).toBeFalsy();
    });

    it('should fill kind defaults and render extended fields', () => {
        setFields([
            { key: 'subscribe', kind: 'checkbox' },
            { key: 'enabled', kind: 'switch' },
            { key: 'contact', kind: 'radio', props: { options: [{ value: 'email', label: 'Email' }] } },
            { key: 'meeting', kind: 'time' },
            { key: 'birthday', kind: 'date' },
            { key: 'availability', kind: 'dateRange' }
        ]);

        expect(testComponent.value).toEqual({
            subscribe: false,
            enabled: false,
            contact: null,
            meeting: null,
            birthday: null,
            availability: null
        });
        expect(formElement.querySelector('thy-checkbox')).toBeTruthy();
        expect(formElement.querySelector('thy-radio-group')).toBeTruthy();
        expect(formElement.querySelector('thy-switch')).toBeTruthy();
        expect(formElement.querySelector('thy-time-picker')).toBeTruthy();
        expect(formElement.querySelector('thy-date-picker')).toBeTruthy();
        expect(formElement.querySelector('thy-range-picker')).toBeTruthy();
    });

    it('should bind extended field props', () => {
        setFields([
            { key: 'enabled', kind: 'switch' },
            { key: 'meeting', kind: 'time', props: { showSelectNow: false } },
            { key: 'birthday', kind: 'date', props: { showTime: true } },
            { key: 'availability', kind: 'dateRange', props: { showTime: true } }
        ]);

        expect(fixture.debugElement.query(By.directive(ThySwitch)).componentInstance.thySize()).toBe('md');
        expect(fixture.debugElement.query(By.directive(ThyTimePicker)).componentInstance.thyShowSelectNow()).toBe(false);
        expect(fixture.debugElement.query(By.directive(ThyDatePicker)).componentInstance.thyShowTime()).toBe(true);
        expect(fixture.debugElement.query(By.directive(ThyRangePicker)).componentInstance.thyShowTime()).toBe(true);
    });

    it('should pass disabled state to extended field CVAs', fakeAsync(() => {
        setFields([
            { key: 'subscribe', kind: 'checkbox', props: { disabled: true } },
            { key: 'contact', kind: 'radio', props: { disabled: true, options: [{ value: 'email', label: 'Email' }] } },
            { key: 'enabled', kind: 'switch', props: { disabled: true } },
            { key: 'meeting', kind: 'time', props: { disabled: true } },
            { key: 'birthday', kind: 'date', props: { disabled: true } },
            { key: 'availability', kind: 'dateRange', props: { disabled: true } }
        ]);
        tick();
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();

        expect(fixture.debugElement.query(By.directive(ThyCheckbox)).componentInstance._disabled).toBe(true);
        expect((formElement.querySelector('thy-radio-group input') as HTMLInputElement).disabled).toBe(true);
        expect(fixture.debugElement.query(By.directive(ThySwitch)).componentInstance.thyDisabled).toBe(true);
        expect(fixture.debugElement.query(By.directive(ThyTimePicker)).componentInstance.thyDisabled()).toBe(true);
        expect(fixture.debugElement.query(By.directive(ThyDatePicker)).componentInstance.thyDisabled).toBe(true);
        expect(fixture.debugElement.query(By.directive(ThyRangePicker)).componentInstance.thyDisabled).toBe(true);
    }));

    it('should validate date and dateRange constraints for values written outside the picker', fakeAsync(() => {
        const min = new Date(2026, 0, 10);
        const max = new Date(2026, 0, 20);
        const disabledDate = (date: Date) => date.getDate() === 15;
        setFields([
            { key: 'birthday', kind: 'date', props: { min, max, disabledDate } },
            { key: 'availability', kind: 'dateRange', props: { min, max, disabledDate } }
        ]);

        const birthday = testComponent.dynamicForm().getField('birthday')().value;
        birthday.set(new Date(2026, 0, 9).getTime() / 1000);
        tick();
        expect(
            testComponent
                .dynamicForm()
                .getField('birthday')()
                .errors()
                .map(error => error.kind)
        ).toEqual(['minDate']);

        birthday.set({ date: new Date(2026, 0, 21).getTime(), with_time: 0 });
        tick();
        expect(
            testComponent
                .dynamicForm()
                .getField('birthday')()
                .errors()
                .map(error => error.kind)
        ).toEqual(['maxDate']);

        birthday.set(new Date(2026, 0, 15));
        tick();
        expect(
            testComponent
                .dynamicForm()
                .getField('birthday')()
                .errors()
                .map(error => error.kind)
        ).toEqual(['disabledDate']);

        const availability = testComponent.dynamicForm().getField('availability')().value;
        availability.set({ begin: new Date(2026, 0, 9), end: new Date(2026, 0, 12) });
        tick();
        expect(
            testComponent
                .dynamicForm()
                .getField('availability')()
                .errors()
                .map(error => error.kind)
        ).toEqual(['minDate']);

        availability.set({ begin: new Date(2026, 0, 12), end: new Date(2026, 0, 21) });
        tick();
        expect(
            testComponent
                .dynamicForm()
                .getField('availability')()
                .errors()
                .map(error => error.kind)
        ).toEqual(['maxDate']);

        availability.set([new Date(2026, 0, 12), new Date(2026, 0, 15)]);
        tick();
        expect(
            testComponent
                .dynamicForm()
                .getField('availability')()
                .errors()
                .map(error => error.kind)
        ).toEqual(['disabledDate']);

        availability.set({ begin: new Date(2026, 0, 12), end: new Date(2026, 0, 18) });
        tick();
        expect(testComponent.dynamicForm().getField('availability')().errors()).toEqual([]);
    }));

    it('should display an invalid dateRange defaultValue while keeping its validation error', fakeAsync(() => {
        const begin = new Date(2026, 9, 17);
        const end = new Date(2026, 9, 18);
        setFields([
            {
                key: 'availability',
                kind: 'dateRange',
                defaultValue: { begin, end },
                props: { disabledDate: date => date.getDay() === 0 || date.getDay() === 6 }
            }
        ]);
        tick();
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();

        expect(testComponent.value).toEqual({ availability: { begin, end } });
        expect((formElement.querySelector('thy-range-picker input') as HTMLInputElement).value).toBe('2026-10-17 ~ 2026-10-18');
        expect(
            testComponent
                .dynamicForm()
                .getField('availability')()
                .errors()
                .map(error => error.kind)
        ).toEqual(['disabledDate']);
    }));

    it('should map field col to css grid column span', () => {
        setFields([
            { key: 'email', kind: 'input', col: 6, props: { label: '邮箱' } },
            { key: 'age', kind: 'input', col: 6, props: { label: '年龄' } },
            { key: 'bio', kind: 'textarea', props: { label: '简介' } }
        ]);

        const fields = formElement.querySelectorAll('thy-form-group.thy-dynamic-form-field') as NodeListOf<HTMLElement>;
        expect(fields.length).toBe(3);
        expect(fields[0].style.gridColumn).toBe('span 6');
        expect(fields[1].style.gridColumn).toBe('span 6');
        expect(fields[2].style.gridColumn).toBe('span 12');
        expect(formElement.querySelector('.thy-dynamic-form-fields .thy-dynamic-form-actions #submit')).toBeTruthy();
    });

    it('should apply form-level thyLabelWidth for horizontal layout', () => {
        setFields([
            { key: 'email', kind: 'input', col: 6, props: { label: '邮箱' } },
            { key: 'name', kind: 'input', props: { label: '名称' } }
        ]);
        const host = fixture.debugElement.query(By.directive(ThyDynamicForm)).nativeElement as HTMLElement;
        expect(host.style.getPropertyValue('--thy-dynamic-form-label-width').trim()).toBe('120px');

        testComponent.labelWidth = '160px';
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(host.style.getPropertyValue('--thy-dynamic-form-label-width').trim()).toBe('160px');
    });

    it('should keep projected footer visible when switching layouts', () => {
        setFields([{ key: 'name', kind: 'input', props: { label: 'Name' } }]);
        expect(formElement.querySelector('#submit')).toBeTruthy();
        expect(formElement.querySelector('#reset')).toBeTruthy();

        testComponent.layout = 'inline';
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(formElement.querySelector('#submit')).toBeTruthy();
        expect(formElement.querySelector('#reset')).toBeTruthy();

        testComponent.layout = 'vertical';
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(formElement.querySelector('#submit')).toBeTruthy();
        expect(formElement.querySelector('#reset')).toBeTruthy();
    });

    it('should show unsupported message for unregistered custom kind', () => {
        setFields([{ key: 'owner', kind: 'unknown-kind', props: { label: 'Owner' } }]);
        expect(formElement.textContent).toContain('Unsupported field kind.');
        expect(testComponent.value).toEqual({ owner: null });
    });
});

describe('dynamic-form custom field types via DI', () => {
    let fixture: ComponentFixture<TestDynamicFormComponent>;
    let testComponent: TestDynamicFormComponent;
    let formElement: HTMLElement;

    beforeEach(fakeAsync(() => {
        TestBed.configureTestingModule({
            imports: [ThyFormModule],
            providers: [
                bypassSanitizeProvider,
                provideHttpClient(),
                provideNoopAnimations(),
                ...provideThyDynamicFormFieldTypes([
                    { kind: 'member', component: TestMemberFieldComponent },
                    { kind: 'input', component: TestOverrideInputFieldComponent }
                ])
            ]
        }).compileComponents();
        injectDefaultSvgIconSet();
    }));

    it('should treat empty array as required for custom multiple kind', () => {
        fixture = TestBed.createComponent(TestDynamicFormComponent);
        testComponent = fixture.componentInstance;
        testComponent.fields = [
            {
                key: 'owners',
                kind: 'member',
                errorMessages: { required: '请至少选择一人' },
                props: { required: true, multiple: true }
            }
        ];
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        formElement = fixture.debugElement.query(By.css('form')).nativeElement;

        expect(testComponent.value).toEqual({ owners: [] });
        expect(testComponent.dynamicForm().getField('owners')().invalid()).toBe(true);

        fixture.debugElement.query(By.css('#submit')).nativeElement.click();
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(testComponent.submits).toEqual([]);
        expect(formElement.querySelector('.invalid-feedback')?.textContent).toBe('请至少选择一人');

        testComponent.dynamicForm().getField('owners')().value.set(['alice']);
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(testComponent.dynamicForm().getField('owners')().invalid()).toBe(false);
    });

    it('should render custom kind from provideThyDynamicFormFieldTypes', fakeAsync(() => {
        fixture = TestBed.createComponent(TestDynamicFormComponent);
        testComponent = fixture.componentInstance;
        testComponent.fields = [{ key: 'owner', kind: 'member', defaultValue: '', props: { label: 'Owner' } }];
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        tick();
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        formElement = fixture.debugElement.query(By.css('form')).nativeElement;

        expect(formElement.querySelector('.test-member-field')).toBeTruthy();
        expect(testComponent.value).toEqual({ owner: '' });

        const input = formElement.querySelector('.test-member-field') as HTMLInputElement;
        input.value = 'alice';
        dispatchFakeEvent(input, 'input');
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        tick();
        expect(testComponent.value.owner).toBe('alice');
    }));

    it('should allow DI registration to override builtin input kind', () => {
        fixture = TestBed.createComponent(TestDynamicFormComponent);
        testComponent = fixture.componentInstance;
        testComponent.fields = [{ key: 'name', kind: 'input', defaultValue: 'Ada' }];
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        formElement = fixture.debugElement.query(By.css('form')).nativeElement;

        expect(formElement.querySelector('.test-override-input')).toBeTruthy();
        expect(formElement.querySelector('thy-dynamic-form-input-field')).toBeFalsy();
    });

    it('should apply schema defaultValue for custom kind', () => {
        fixture = TestBed.createComponent(TestDynamicFormComponent);
        testComponent = fixture.componentInstance;
        testComponent.fields = [{ key: 'owner', kind: 'member', defaultValue: 'from-schema' }];
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(testComponent.value).toEqual({ owner: 'from-schema' });
    });
});

describe('dynamic-form standalone', () => {
    it('should resolve ThyFormValidatorLoader from the component when ThyFormModule is not imported', fakeAsync(() => {
        TestBed.configureTestingModule({
            providers: [bypassSanitizeProvider, provideHttpClient(), provideNoopAnimations()]
        }).compileComponents();
        injectDefaultSvgIconSet();
        const fixture = TestBed.createComponent(TestDynamicFormComponent);
        fixture.componentInstance.fields = [{ key: 'name', kind: 'input', props: { required: true } }];
        fixture.componentInstance.value = { name: '' };
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        tick();
        fixture.debugElement.query(By.css('#submit')).nativeElement.click();
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        expect(fixture.nativeElement.querySelector('.invalid-feedback')?.textContent).toBeTruthy();
    }));
});
