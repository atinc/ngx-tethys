import { DateRangeItemInfo, ThyDateRange } from 'ngx-tethys/date-range';
import { endOfMonth, FunctionProp, getMonth, getUnixTime, getYear, startOfMonth, TinyDate } from 'ngx-tethys/util';

import { JsonPipe, NgTemplateOutlet } from '@angular/common';
import { ChangeDetectorRef, Component, HostBinding, inject, input, linkedSignal, OnInit, output, Signal, TemplateRef } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ThyButton } from 'ngx-tethys/button';
import { DateHelperService } from 'ngx-tethys/date-picker';
import { injectLocale, ThyCalendarLocale } from 'ngx-tethys/i18n';

/**
 * 日历头部操作栏组件
 * @name thy-calendar-header
 * @order 20
 */
@Component({
    selector: 'thy-calendar-header',
    templateUrl: './calendar-header.component.html',
    imports: [ThyDateRange, FormsModule, ThyButton, NgTemplateOutlet, JsonPipe]
})
export class ThyCalendarHeader implements OnInit {
    private cdr = inject(ChangeDetectorRef);
    private dateHelper = inject(DateHelperService);
    public locale: Signal<ThyCalendarLocale> = injectLocale('calendar');

    @HostBinding('class.thy-calendar-full-header-container') className = true;

    /**
     * 当前选中日期
     */
    readonly currentDate = input<TinyDate>();

    /**
     * 	自定义渲染右侧操作项
     */
    readonly operationRender = input<FunctionProp<TemplateRef<any>>>();

    /**
     * 日期选择范围（年）发生变化的回调
     */
    readonly yearChange = output<number>();

    /**
     * 日期选择范围（月）发生变化的回调
     */
    readonly monthChange = output<number>();

    /**
     * 日期选择范围（日期）发生变化的回调
     */
    readonly dateRangeChange = output<DateRangeItemInfo>();

    public pickerFormat = this.locale().yearMonthFormat;

    public dateRanges: DateRangeItemInfo[] = [
        {
            key: 'month',
            text: this.dateHelper.format(new TinyDate().nativeDate, this.pickerFormat),
            begin: getUnixTime(startOfMonth(new TinyDate().getTime())),
            end: getUnixTime(endOfMonth(new TinyDate().getTime())),
            timestamp: {
                interval: 1,
                unit: 'month'
            }
        }
    ];

    private readonly _date = linkedSignal<TinyDate | undefined, DateRangeItemInfo>({
        source: this.currentDate,
        computation: currentDate => this.createDateRange(currentDate)
    });

    private readonly _isCurrent = linkedSignal<TinyDate | undefined, boolean>({
        source: this.currentDate,
        computation: currentDate => this.checkIsCurrentDate(currentDate)
    });

    public get date(): DateRangeItemInfo {
        return this._date();
    }

    public set date(value: DateRangeItemInfo) {
        this._date.set(value);
    }

    private _currentDate!: TinyDate;

    public get isCurrent(): boolean {
        return this._isCurrent();
    }

    public set isCurrent(value: boolean) {
        this._isCurrent.set(value);
    }

    ngOnInit(): void {}

    onChangeMonth(month: DateRangeItemInfo) {
        const currentMonth = TinyDate.fromUnixTime(month.end!).getMonth();
        this.monthChange.emit(currentMonth);
    }

    onChangeYear(year: DateRangeItemInfo) {
        const currentYear = TinyDate.fromUnixTime(year.begin!).getFullYear();
        this.yearChange.emit(currentYear);
    }

    onChangeRange(dateRange: DateRangeItemInfo) {
        this.isCurrentDate(this._currentDate);
        this.onChangeYear(dateRange);
        this.onChangeMonth(dateRange);
        this.dateRangeChange.emit(dateRange);
    }

    backToday() {
        this._currentDate = new TinyDate();
        this.date = { ...this.dateRanges[0] };
        this.onChangeRange(this.date);
        this.cdr.detectChanges();
    }

    setDate() {
        const currentDate = this.currentDate();
        this.isCurrent = this.checkIsCurrentDate(currentDate);
        this.date = this.createDateRange(currentDate);
    }

    isCurrentDate(currentDate: TinyDate): boolean {
        const isCurrent = this.checkIsCurrentDate(currentDate);
        this.isCurrent = isCurrent;
        return isCurrent;
    }

    private checkIsCurrentDate(currentDate?: TinyDate): boolean {
        return (
            !!currentDate &&
            (currentDate.getMonth() !== getMonth(new TinyDate().getTime()) || currentDate.getYear() !== getYear(new TinyDate().getTime()))
        );
    }

    private createDateRange(currentDate?: TinyDate): DateRangeItemInfo {
        if (currentDate && this.checkIsCurrentDate(currentDate)) {
            this._currentDate = currentDate;
            return {
                ...this.dateRanges[0],
                key: 'exception',
                text: currentDate.format(this.pickerFormat),
                begin: getUnixTime(startOfMonth(currentDate.getTime())),
                end: getUnixTime(endOfMonth(currentDate.getTime()))
            };
        }
        this._currentDate = new TinyDate();
        return { ...this.dateRanges[0] };
    }
}
