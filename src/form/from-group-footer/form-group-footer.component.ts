import { Component, HostBinding, ViewEncapsulation, TemplateRef, computed, contentChild, inject, input } from '@angular/core';
import { ThyFormDirective } from '../form.directive';
import { ThyFormGroupFooterAlign, THY_FORM_CONFIG } from '../form.class';
import { NgTemplateOutlet } from '@angular/common';

/**
 * 表单组底部组件
 * @name thy-form-group-footer
 * @order 55
 */
@Component({
    selector: 'thy-form-group-footer',
    templateUrl: './form-group-footer.component.html',
    encapsulation: ViewEncapsulation.None,
    imports: [NgTemplateOutlet]
})
export class ThyFormGroupFooter {
    private thyParentForm = inject(ThyFormDirective, { optional: true })!;
    private defaultConfig = inject(THY_FORM_CONFIG);

    @HostBinding('class.form-group') _isFormGroup = true;

    private readonly isHorizontalSignal = computed(() => (this.thyParentForm ? this.thyParentForm.isHorizontal : true));

    @HostBinding('class.row')
    get isHorizontal(): boolean {
        return this.isHorizontalSignal();
    }

    readonly description = contentChild<TemplateRef<any>>('description');

    /**
     * 对齐方式
     * @type left | right | center
     * @default left
     */
    readonly thyAlign = input<ThyFormGroupFooterAlign>();

    public readonly footerClassMap = computed(() => {
        const align = this.thyAlign() ? this.thyAlign() : this.defaultConfig.footerAlign;
        return {
            'form-group-footer': true,
            'col-sm-10': this.isHorizontalSignal(),
            'offset-sm-2': this.isHorizontalSignal(),
            'col-form-control': this.isHorizontalSignal(),
            [`form-group-footer-align-${align}`]: true
        };
    });
}
