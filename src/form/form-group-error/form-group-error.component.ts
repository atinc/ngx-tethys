import { Component, HostBinding, ViewEncapsulation, Input, inject, input } from '@angular/core';
import { ThyFormDirective } from '../form.directive';
import { ThyAlert } from 'ngx-tethys/alert';
import { NgClass } from '@angular/common';
import { coerceBooleanProperty } from 'ngx-tethys/util';

/**
 * @name thy-form-group-error
 * @order 50
 */
@Component({
    selector: 'thy-form-group-error',
    templateUrl: './form-group-error.component.html',
    encapsulation: ViewEncapsulation.None,
    imports: [NgClass, ThyAlert]
})
export class ThyFormGroupError {
    private thyParentForm = inject(ThyFormDirective, { optional: true })!;

    public errors!: string[];

    readonly thyShowFirst = input(true, { transform: coerceBooleanProperty });

    /**
     * @type string[]
     */
    @Input()
    set thyErrors(errors: string[]) {
        this.errors = errors;
    }

    get thyErrors() {
        this.thyParentForm?.validator?.errorsVersion?.();
        const errors = this.errors || this.thyParentForm.validator.errors;
        return errors && errors.length > 0 && this.thyShowFirst() ? [errors[0]] : errors;
    }

    @HostBinding('class.form-group')
    get _isFormGroup() {
        return this.thyErrors && this.thyErrors.length > 0;
    }

    @HostBinding('class.row')
    get isHorizontal(): boolean {
        return this.thyParentForm ? this.thyParentForm.isHorizontal : true;
    }
}
