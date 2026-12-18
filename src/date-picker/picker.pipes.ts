import { Pipe, PipeTransform, inject } from '@angular/core';
import { ThyI18nService } from 'ngx-tethys/i18n';
import { TinyDate } from 'ngx-tethys/util';
import { DateHelperService } from './date-helper.service';
import { QUARTER_FORMAT } from './date-picker.config';
import { ThyDatePickerConfigService } from './date-picker.service';
import { AdvancedSelectableCell } from './inner-types';
import { getFlexibleAdvancedReadableValue, transformDateValue } from './picker.util';
import { ThyCompatibleDate, DateEntry, DateWithTime, ThyDateGranularity, ThyDateRangeEntry } from './standard-types';

/**
 * @private
 */
@Pipe({
    name: 'thyDatePickerFormat'
})
export class ThyDatePickerFormatPipe implements PipeTransform {
    private dateHelper = inject(DateHelperService);
    private datePickerConfigService = inject(ThyDatePickerConfigService);
    private i18n = inject(ThyI18nService);

    transform(originalValue: ThyCompatibleDate | DateEntry | ThyDateRangeEntry, formatStr?: string, separator?: string): string {
        const { value, dateWithTime, flexibleDateGranularity } = transformDateValue(originalValue);

        if (!formatStr) {
            if (dateWithTime === DateWithTime.withSecond) {
                formatStr = 'yyyy-MM-dd HH:mm:ss';
            } else if (dateWithTime === DateWithTime.withMinute) {
                formatStr = 'yyyy-MM-dd HH:mm';
            } else {
                formatStr = 'yyyy-MM-dd';
            }
        }
        const currentSeparator = ` ${(separator ?? this.datePickerConfigService.separator)?.trim()} `;
        if (!Array.isArray(value)) {
            return this.dateHelper.format(value!, formatStr);
        } else {
            if (flexibleDateGranularity && flexibleDateGranularity !== 'day') {
                const tinyDates = [new TinyDate(value[0]), new TinyDate(value[1])];
                return getFlexibleAdvancedReadableValue(tinyDates, flexibleDateGranularity, currentSeparator, this.i18n.getLocale());
            } else {
                return value.map(date => this.dateHelper.format(date, formatStr)).join(currentSeparator);
            }
        }
    }
}

@Pipe({
    name: 'thyQuarterPickerFormat'
})
export class ThyQuarterPickerFormatPipe implements PipeTransform {
    private datePickerConfigService = inject(ThyDatePickerConfigService);

    transform(
        originalValue: ThyCompatibleDate | DateEntry | ThyDateRangeEntry,
        formatStr?: string,
        separator?: string
    ): string | undefined {
        const { value } = transformDateValue(originalValue);

        if (!formatStr) {
            formatStr = `yyyy-${QUARTER_FORMAT}`;
        }

        if (!value) {
            return;
        }

        if (!Array.isArray(value)) {
            const _value = new TinyDate(value);
            return _value.format(formatStr);
        } else {
            return value
                .map(date => {
                    const _date = new TinyDate(date);
                    return _date.format(formatStr);
                })
                .join(` ${(separator ?? this.datePickerConfigService.separator)?.trim()} `);
        }
    }
}

/**
 * @private
 */
@Pipe({
    name: 'thyDatePickerFormatString'
})
export class ThyDatePickerFormatStringPipe implements PipeTransform {
    transform(originalValue: ThyCompatibleDate | DateEntry | ThyDateRangeEntry): string {
        const { dateWithTime } = transformDateValue(originalValue);

        if (dateWithTime === DateWithTime.withSecond) {
            return 'yyyy-MM-dd HH:mm:ss';
        }
        if (dateWithTime === DateWithTime.withMinute) {
            return 'yyyy-MM-dd HH:mm';
        }
        return 'yyyy-MM-dd';
    }
}

/**
 * @private
 */
@Pipe({
    name: 'showYearTip'
})
export class DatePickerAdvancedShowYearTipPipe implements PipeTransform {
    transform(value: AdvancedSelectableCell, type: ThyDateGranularity): boolean {
        return type !== 'year' && value.startValue!.isSameDay(value.startValue!.startOfYear());
    }
}
