import { CdkConnectedOverlay, CdkOverlayOrigin } from '@angular/cdk/overlay';
import { NgClass, NgTemplateOutlet } from '@angular/common';
import {
    ChangeDetectorRef,
    Component,
    computed,
    effect,
    ElementRef,
    forwardRef,
    inject,
    input,
    model,
    OnInit,
    output,
    Signal,
    viewChild
} from '@angular/core';
import { ControlValueAccessor, FormsModule, NG_VALUE_ACCESSOR } from '@angular/forms';
import {
    getFlexiblePositions,
    getOverlayGlobalConfig,
    THY_GLOBAL_CONFIG,
    thyAnimationZoom,
    ThyFormControlAppearance,
    ThyFormControlSize,
    ThyGlobalConfig,
    ThyPlacement
} from 'ngx-tethys/core';
import { injectLocale, ThyTimePickerLocale } from 'ngx-tethys/i18n';
import { ThyIcon } from 'ngx-tethys/icon';
import { ThyInputDirective } from 'ngx-tethys/input';
import { coerceBooleanProperty, isValid, TinyDate } from 'ngx-tethys/util';
import { ThyTimePanel } from './time-picker-panel.component';

/**
 * 时间选择组件
 * @name thy-time-picker
 */
@Component({
    selector: 'thy-time-picker',
    templateUrl: './time-picker.component.html',
    providers: [
        {
            provide: NG_VALUE_ACCESSOR,
            multi: true,
            useExisting: forwardRef(() => ThyTimePicker)
        }
    ],
    host: {
        class: 'thy-time-picker',
        '[class.thy-time-picker-disabled]': `thyDisabled()`,
        '[class.thy-time-picker-readonly]': `thyReadonly()`
    },
    imports: [CdkOverlayOrigin, ThyInputDirective, FormsModule, NgTemplateOutlet, ThyIcon, NgClass, CdkConnectedOverlay, ThyTimePanel]
})
export class ThyTimePicker implements OnInit, ControlValueAccessor {
    private cdr = inject(ChangeDetectorRef);
    private elementRef = inject(ElementRef);
    private globalConfig = inject<ThyGlobalConfig>(THY_GLOBAL_CONFIG, { optional: true });
    private overlayGlobalConfig = getOverlayGlobalConfig(this.globalConfig);
    locale: Signal<ThyTimePickerLocale> = injectLocale('timePicker');

    readonly cdkConnectedOverlay = viewChild(CdkConnectedOverlay);

    readonly origin = viewChild<CdkOverlayOrigin>('origin');

    readonly inputRef = viewChild<ElementRef<HTMLInputElement>>('pickerInput');

    readonly overlayContainer = viewChild.required<ElementRef<HTMLElement>>('overlayContainer');

    /**
     * 输入框大小
     * @type 'xs' | 'sm' | 'md' | 'lg'
     * @default md
     */
    readonly thySize = input<ThyFormControlSize, ThyFormControlSize | null | undefined>('md', {
        transform: value => value ?? 'md'
    });

    /**
     * 选择框外观。`outline`: 灰色边框、白色底，hover/focus 时蓝色边框；`fill`: 灰色底、灰色边框（同 ellipse），hover/focus 时白色底、蓝色边框，禁用同 outline；`subtle`: 无边框，hover/focus 时蓝色边框；`ghost`: 无边框，hover/focus 时也无边框
     * @type outline | fill | subtle | ghost
     * @default outline
     */
    readonly thyAppearance = input<ThyFormControlAppearance, ThyFormControlAppearance | null | undefined>('outline', {
        transform: value => value ?? 'outline'
    });

    /**
     * 输入框提示文字
     * @type string
     */
    readonly thyPlaceholder = input<string>(this.locale().placeholder);

    /**
     * 弹出位置
     * @type 'top' | 'topLeft'| 'topRight' | 'bottom' | 'bottomLeft' | 'bottomRight' | 'left' | 'leftTop' | 'leftBottom' | 'right' | 'rightTop' | 'rightBottom'
     */
    readonly thyPlacement = input<ThyPlacement>('bottomLeft');

    /**
     * 展示的日期格式，支持 'HH:mm:ss' | 'HH:mm' | 'mm:ss'
     * @type string
     * @default HH:mm:ss
     */
    readonly thyFormat = input<string, string>('HH:mm:ss', { transform: (value: string) => value || 'HH:mm:ss' });

    /**
     * 小时间隔步长
     * @type number
     */
    readonly thyHourStep = input<number>(1);

    /**
     * 分钟间隔步长
     * @type number
     */
    readonly thyMinuteStep = input<number>(1);

    /**
     * 秒间隔步长
     * @type number
     */
    readonly thySecondStep = input<number>(1);

    /**
     * 弹出层组件 class
     * @type string
     */
    readonly thyPopupClass = input<string>();

    /**
     * 是否显示弹出层遮罩
     * @type boolean
     * @default false
     */
    readonly thyBackdrop = input<boolean, unknown>(false, { transform: coerceBooleanProperty });

    /**
     * 禁用
     * @type boolean
     * @default false
     */
    readonly thyDisabled = model<boolean>(false);

    /**
     * 只读
     * @type boolean
     * @default false
     */
    readonly thyReadonly = input<boolean, unknown>(false, { transform: coerceBooleanProperty });

    /**
     * 展示选择此刻
     * @type boolean
     */
    readonly thyShowSelectNow = input(true, { transform: coerceBooleanProperty });

    /**
     * 可清空值
     * @type boolean
     */
    readonly thyAllowClear = input(true, { transform: coerceBooleanProperty });

    /**
     * 打开/关闭弹窗事件
     * @type EventEmitter<boolean>
     */
    readonly thyOpenChange = output<boolean>();

    prefixCls = 'thy-time-picker';

    readonly flexiblePosition = computed(() => {
        return this.overlayGlobalConfig.flexiblePosition !== false;
    });

    readonly overlayPositions = computed(() => {
        return getFlexiblePositions(this.thyPlacement(), 4, undefined, this.flexiblePosition());
    });

    readonly showText = model<string>('');

    openState!: boolean;

    value: Date | null = new TinyDate().setHms(0, 0, 0).nativeDate;

    originValue!: Date | null;

    keepFocus!: boolean;

    private isDisabledFirstChange = true;

    onValueChangeFn: (val: number | Date | null) => void = () => void 0;

    onTouchedFn: () => void = () => void 0;

    readonly animateEnterClass = computed<string>(() => {
        const placement = this.thyPlacement();
        if (placement === 'top' || placement === 'bottom') {
            return thyAnimationZoom.yEnter;
        } else if (placement === 'left' || placement === 'right') {
            return thyAnimationZoom.xEnter;
        } else {
            return thyAnimationZoom.enter;
        }
    });

    readonly animateLeaveClass = computed<string>(() => {
        const placement = this.thyPlacement();
        if (placement === 'top' || placement === 'bottom') {
            return thyAnimationZoom.yLeave;
        } else if (placement === 'left' || placement === 'right') {
            return thyAnimationZoom.xLeave;
        } else {
            return thyAnimationZoom.leave;
        }
    });

    constructor() {
        effect(() => {
            if (this.thyFormat() && this.value && isValid(this.value)) {
                this.showText.set(new TinyDate(this.value).format(this.thyFormat()));
            }
        });
    }

    ngOnInit() {}

    onInputPickerClick() {
        if (this.disabledUserOperation()) {
            return;
        }
        this.openOverlay();
    }

    onInputPickerBlur() {
        if (this.keepFocus) {
            this.focus();
        } else {
            if (this.openState) {
                this.closeOverlay();
            }
        }
    }

    onPickTime(value: Date) {
        this.originValue = new TinyDate(value)?.nativeDate;
        this.setValue(value);
        this.emitValue();
    }

    onPickTimeConfirm(value: Date) {
        this.originValue = new TinyDate(value)?.nativeDate;
        this.confirmValue(value);
    }

    onClearTime(e: Event) {
        e.stopPropagation();
        this.originValue = null;
        this.setValue(null);
        this.emitValue();
    }

    onCustomizeInput(value: string) {
        this.formatInputValue(value);
        this.cdr.detectChanges();
    }

    onKeyupEnter() {
        this.commitCustomInput();
        this.confirmValue(this.value);
        this.closeOverlay();
    }

    onKeyupEsc() {
        this.closeOverlay();
    }

    onPositionChange(e: Event) {
        this.cdr.detectChanges();
    }

    onClickBackdrop() {
        this.closeOverlay();
    }

    onOverlayDetach() {
        this.closeOverlay();
    }

    onOutsideClick(event: Event) {
        if (
            this.openState &&
            !this.elementRef.nativeElement.contains(event.target) &&
            !this.overlayContainer().nativeElement.contains(event.target as Node)
        ) {
            this.closeOverlay();
            this.cdr.detectChanges();
        }
    }

    onOverlayAttach() {
        const cdkConnectedOverlay = this.cdkConnectedOverlay();
        if (cdkConnectedOverlay && cdkConnectedOverlay.overlayRef) {
            cdkConnectedOverlay.overlayRef.updatePosition();
        }
    }

    openOverlay() {
        if (this.disabledUserOperation()) {
            return;
        }
        this.keepFocus = true;
        this.openState = true;
        this.thyOpenChange.emit(this.openState);
    }

    closeOverlay() {
        if (this.openState) {
            this.keepFocus = false;
            this.openState = false;
            this.blur();
            if (this.showText()?.length) {
                if (this.commitCustomInput()) {
                    this.emitValue();
                }
            } else {
                if (!this.thyAllowClear()) {
                    this.setValue(this.originValue);
                }
            }
            this.thyOpenChange.emit(this.openState);
        }
    }

    focus() {
        const inputRef = this.inputRef();
        if (inputRef) {
            inputRef.nativeElement.focus();
        }
    }

    blur() {
        const inputRef = this.inputRef();
        if (inputRef) {
            inputRef.nativeElement.blur();
        }
    }

    writeValue(value: Date | number): void {
        if (value && isValid(value)) {
            const next = new TinyDate(value).nativeDate;
            if (this.openState && this.value && next.getTime() === this.value.getTime()) {
                return;
            }
            this.originValue = next;
            this.setValue(next);
        } else {
            const defaultValue = new TinyDate().setHms(0, 0, 0).nativeDate;
            this.setValue(defaultValue);
            this.originValue = defaultValue;
        }
    }

    registerOnChange(fn: any): void {
        this.onValueChangeFn = fn;
    }

    registerOnTouched(fn: any): void {
        this.onTouchedFn = fn;
    }

    setDisabledState?(isDisabled: boolean): void {
        this.thyDisabled.set((this.isDisabledFirstChange && this.thyDisabled()) || isDisabled);
        this.isDisabledFirstChange = false;
    }

    private setValue(value: Date | null, formatText: boolean = true) {
        if (value && isValid(value)) {
            this.value = new TinyDate(value)?.nativeDate;
            if (formatText) {
                this.showText.set(new TinyDate(this.value).format(this.thyFormat()));
            }
        } else {
            this.value = null;
            this.showText.set('');
        }
        this.cdr.markForCheck();
    }

    private confirmValue(value: Date | null) {
        this.setValue(value);
        this.emitValue();
        this.cdr.markForCheck();
    }

    private emitValue() {
        if (this.onValueChangeFn) {
            this.onValueChangeFn(this.value);
        }
        if (this.onTouchedFn) {
            this.onTouchedFn();
        }
    }

    private formatInputValue(value: string) {
        if (!this.openState) {
            this.openOverlay();
        }
        if (value?.length) {
            const parsed = this.resolveInputTime(value);
            if (parsed && !parsed.rolledBack) {
                this.setValue(new TinyDate().setHms(parsed.hour, parsed.minute, parsed.second).nativeDate, false);
                this.emitValue();
            }
        } else {
            if (this.thyAllowClear()) {
                this.originValue = null;
                this.setValue(null);
                this.emitValue();
            } else {
                this.value = new TinyDate(this.originValue!)?.nativeDate;
                this.showText.set('');
                this.cdr.markForCheck();
            }
        }
    }

    /**
     * 只回退越界的时、分或秒，其余段保留本次输入。结构对不上时返回 null，由调用方回退整段。
     */
    private resolveInputTime(value: string): { hour: number; minute: number; second: number; rolledBack: boolean } | null {
        if (!value || value.length > this.thyFormat().length) {
            return null;
        }
        const fields = this.inputFields();
        const pieces = value.split(':');
        if (pieces.length !== fields.length) {
            return null;
        }
        const baseline = this.baselineTime();
        const next = { ...baseline };
        let rolledBack = false;
        const max = { hour: 23, minute: 59, second: 59 };
        fields.forEach((field, index) => {
            const raw = pieces[index];
            const number = Number(raw);
            if (/^\d+$/.test(raw) && number <= max[field]) {
                next[field] = number;
            } else {
                rolledBack = true;
            }
        });
        return { hour: next.hour, minute: next.minute, second: next.second, rolledBack };
    }

    private commitCustomInput(): boolean {
        const text = this.showText();
        if (!text?.length) {
            return false;
        }
        const parsed = this.resolveInputTime(text);
        const keepPreview = !!(parsed && !parsed.rolledBack && this.value && isValid(this.value));
        const previousOrigin = this.originValue?.getTime();
        const previousValue = this.value?.getTime();
        const next = keepPreview
            ? this.value
            : parsed
              ? new TinyDate().setHms(parsed.hour, parsed.minute, parsed.second).nativeDate
              : this.originValue;
        this.setValue(next);
        if (this.value && isValid(this.value)) {
            this.originValue = new TinyDate(this.value).nativeDate;
        }
        return keepPreview ? previousOrigin !== this.originValue?.getTime() : previousValue !== this.value?.getTime();
    }

    private inputFields(): Array<'hour' | 'minute' | 'second'> {
        const format = this.thyFormat();
        const fields: Array<'hour' | 'minute' | 'second'> = [];
        if (format.includes('H') || format.includes('h')) {
            fields.push('hour');
        }
        if (format.includes('m')) {
            fields.push('minute');
        }
        if (format.includes('s')) {
            fields.push('second');
        }
        return fields.length ? fields : ['hour', 'minute', 'second'];
    }

    private baselineTime(): { hour: number; minute: number; second: number } {
        if (this.originValue && isValid(this.originValue)) {
            return {
                hour: this.originValue.getHours(),
                minute: this.originValue.getMinutes(),
                second: this.originValue.getSeconds()
            };
        }
        return { hour: 0, minute: 0, second: 0 };
    }

    private disabledUserOperation() {
        return this.thyDisabled() || this.thyReadonly();
    }
}
