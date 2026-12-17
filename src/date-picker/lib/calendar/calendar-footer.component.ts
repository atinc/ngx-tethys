import {
    ChangeDetectionStrategy,
    Component,
    computed,
    input,
    model,
    effect,
    OnInit,
    output,
    signal,
    Signal,
    viewChild
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ThyButton } from 'ngx-tethys/button';
import { injectLocale, ThyDatePickerLocale } from 'ngx-tethys/i18n';
import { ThyIcon } from 'ngx-tethys/icon';
import { ThyInnerTimePicker } from 'ngx-tethys/time-picker';
import { coerceBooleanProperty, TinyDate } from 'ngx-tethys/util';
import { DateWithTime, SupportTimeOptions } from '../../standard-types';

/**
 * @private
 */
@Component({
    // eslint-disable-next-line @angular-eslint/component-selector
    selector: 'calendar-footer',
    exportAs: 'calendarFooter',
    templateUrl: 'calendar-footer.component.html',
    imports: [ThyIcon, ThyInnerTimePicker, FormsModule, ThyButton]
})
export class CalendarFooter implements OnInit {
    readonly DateWithTime = DateWithTime;
    /**
     * 是否支持设置时间 (时、分、秒)
     */
    readonly showTime = input<SupportTimeOptions | boolean>(false);

    readonly dateWithTime = input(DateWithTime.none);

    readonly showTimeEnabled = computed(() => coerceBooleanProperty(this.showTime()));

    /**
     * 是否展示时间 (时、分)
     */
    readonly mustShowTime = input(false, { transform: coerceBooleanProperty });

    readonly value = model<TinyDate | null>();

    readonly timeZone = input<string>();

    readonly disableTimeConfirm = input(false, { transform: coerceBooleanProperty });

    readonly selectTime = output<TinyDate>();

    readonly clickOk = output<{ withSecond: boolean }>();

    private readonly innerTimePicker = viewChild(ThyInnerTimePicker);

    readonly clickRemove = output<void>();

    readonly showTimePickerChange = output<boolean>();

    readonly isShowTime = signal<boolean>(false);

    readonly isCanTime = signal<boolean>(false);

    readonly locale: Signal<ThyDatePickerLocale> = injectLocale('datePicker');

    constructor() {
        effect(() => {
            this.initTimeShowMode();
        });
    }

    ngOnInit() {
        this.initValue();
    }

    initValue(): void {
        if (!this.value()) {
            const defaultDate = new TinyDate(undefined, this.timeZone());
            this.value.set(defaultDate);
        }
    }

    onSelectTime(date: Date | null): void {
        if (!date || isNaN(new Date(date).getTime())) {
            return;
        }
        this.selectTime.emit(new TinyDate(date, this.timeZone()));
    }

    onTimeOk() {
        if (this.disableTimeConfirm()) {
            return;
        }
        const picker = this.innerTimePicker();
        if (picker && (!picker.validateFields() || picker.shouldBlockConfirm())) {
            return;
        }
        this.selectTime.emit(this.value()!);
        const withSecond = !!picker?.hasSecondsValue();
        this.clickOk.emit({ withSecond });
    }

    onClear() {
        this.value.set(null);
        this.clickRemove.emit();
    }

    changeTimeShowMode(type: string) {
        this.isCanTime.set(type === 'can');
        this.isShowTime.set(type === 'show');

        this.showTimePickerChange.emit(this.isShowTime());
    }

    private initTimeShowMode() {
        if (this.mustShowTime()) {
            this.changeTimeShowMode('show');
        } else {
            if (this.showTimeEnabled()) {
                this.changeTimeShowMode('can');
            }
        }
    }
}
