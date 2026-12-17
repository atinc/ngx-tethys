import { Signal } from '@angular/core';
import { ThyI18nLocale } from 'ngx-tethys/i18n';
import { SafeAny } from 'ngx-tethys/types';
import { coerceArray, helpers, TinyDate } from 'ngx-tethys/util';
import { CompatibleValue, RangeAdvancedValue } from './inner-types';
import {
    ThyCompatibleDate,
    DateEntry,
    DateWithTime,
    ThyDateGranularity,
    ThyDateRangeEntry,
    ThyPanelMode,
    ThyShortcutValue
} from './standard-types';

export function normalizeDateWithTime(with_time: number): DateWithTime {
    if (with_time === DateWithTime.withSecond) {
        return DateWithTime.withSecond;
    }
    if (with_time === DateWithTime.withMinute || with_time > 0) {
        return DateWithTime.withMinute;
    }
    return DateWithTime.none;
}

export function transformDateValue(
    value: ThyCompatibleDate | CompatibleValue | number | DateEntry | ThyDateRangeEntry | RangeAdvancedValue | null
): {
    value: ThyCompatibleDate | null;
    withTime?: boolean;
    dateWithTime?: DateWithTime;
    flexibleDateGranularity?: ThyDateGranularity;
} {
    if (!value) {
        return { value: null };
    }
    let withTime;
    let dateWithTime: DateWithTime | undefined;
    let flexibleDateGranularity: ThyDateGranularity | undefined = undefined;
    if (value && typeof value === 'number') {
        value = convertDate(value);
    }
    if (value && instanceOfCompatibleValue(value as CompatibleValue)) {
        if (value instanceof TinyDate) {
            value = convertDate(value.nativeDate);
        } else {
            (value as SafeAny)[0] = convertDate((value as SafeAny)[0].nativeDate);
            (value as SafeAny)[1] = convertDate((value as SafeAny)[1].nativeDate);
        }
    }
    if (value && instanceOfDateEntry(value as DateEntry)) {
        const { date, with_time } = value as DateEntry;
        value = date ? convertDate(date) : null;
        dateWithTime = normalizeDateWithTime(with_time);
        withTime = dateWithTime !== DateWithTime.none;
    }
    if (value && instanceOfRangeEntry(value as ThyDateRangeEntry)) {
        const rangeValue = value as ThyDateRangeEntry;
        value = [];
        if (rangeValue.begin && rangeValue.end) {
            value[0] = convertDate(rangeValue.begin);
            value[1] = convertDate(rangeValue.end);
        }
        if (rangeValue.granularity) {
            flexibleDateGranularity = rangeValue.granularity;
        }
    }

    if (value && instanceOfRangeAdvancedValue(value as RangeAdvancedValue)) {
        const rangeValue = value as RangeAdvancedValue;
        if (rangeValue.dateGranularity) {
            flexibleDateGranularity = rangeValue.dateGranularity;
        }
        value = [];
        if (rangeValue.begin && rangeValue.end) {
            value[0] = convertDate(rangeValue.begin.nativeDate);
            value[1] = convertDate(rangeValue.end.nativeDate);
        }
    }
    return { value: value as ThyCompatibleDate, withTime, dateWithTime, flexibleDateGranularity };
}

export function getFlexibleAdvancedReadableValue(
    tinyDates: TinyDate[],
    flexibleDateGranularity: ThyDateGranularity,
    separator: string,
    locale: Signal<ThyI18nLocale>
) {
    let value = '';
    if (!tinyDates[0] || !tinyDates[1]) {
        return value;
    }
    switch (flexibleDateGranularity) {
        case 'year': {
            const yearFormatStr = locale().datePicker.yearFormat;
            if (tinyDates[0].isSameYear(tinyDates[1])) {
                value = `${tinyDates[0].format(yearFormatStr)}`;
            } else {
                value = `${tinyDates[0].format(yearFormatStr)}${separator}${tinyDates[1].format(yearFormatStr)}`;
            }
            break;
        }
        case 'quarter': {
            const quarterFormatStr = locale().datePicker.yearQuarterFormat;
            if (tinyDates[0].isSameQuarter(tinyDates[1])) {
                value = `${tinyDates[0].format(quarterFormatStr)}`;
            } else {
                value = `${tinyDates[0].format(quarterFormatStr)}${separator}${tinyDates[1].format(quarterFormatStr)}`;
            }
            break;
        }
        case 'month': {
            const monthFormatStr = locale().datePicker.yearMonthFormat;
            if (tinyDates[0].isSameMonth(tinyDates[1])) {
                value = `${tinyDates[0].format(monthFormatStr)}`;
            } else {
                value = `${tinyDates[0].format(monthFormatStr)}${separator}${tinyDates[1].format(monthFormatStr)}`;
            }
            break;
        }
    }
    return value;
}

export function convertDate(date: Date | number | TinyDate): Date {
    if (typeof date === 'number') {
        if (date.toString().length < 13) {
            return TinyDate.fromUnixTime(date)?.nativeDate;
        } else {
            return new TinyDate(date)?.nativeDate;
        }
    } else if (date instanceof TinyDate) {
        return date?.nativeDate;
    } else {
        return new TinyDate(date)?.nativeDate;
    }
}

export function hasValue(value: CompatibleValue): boolean {
    if (Array.isArray(value)) {
        return !!value[0] && !!value[1];
    } else {
        return !!value;
    }
}

export function makeValue(
    value: ThyCompatibleDate | null,
    isRange: boolean = false,
    dateWithTime: DateWithTime,
    timeZone?: string
): CompatibleValue | null {
    if (isRange) {
        return Array.isArray(value) ? (value as Date[]).map(val => new TinyDate(val, timeZone)) : [];
    } else {
        if (!value) {
            return null;
        }
        const date = new TinyDate(value as Date, timeZone);
        if (dateWithTime === DateWithTime.withSecond) {
            return date;
        }
        if (dateWithTime === DateWithTime.withMinute) {
            return date.setSeconds(0);
        }
        return date.startOfDay();
    }
}

export function dateAddAmount(value: TinyDate, amount: number, mode: ThyPanelMode): TinyDate {
    let date!: TinyDate;
    switch (mode) {
        case 'decade':
            date = value.addYears(amount * 10);
            break;
        case 'year':
            date = value.addYears(amount);
            break;
        case 'month':
            date = value.addMonths(amount);
            break;
        default:
            date = value.addMonths(amount);
            break;
    }
    return date;
}

// rightDate 超过 leftDate 一个月
export function isAfterMoreThanOneMonth(rightDate: TinyDate, leftDate: TinyDate) {
    rightDate = rightDate ? rightDate : leftDate ? leftDate : new TinyDate();
    leftDate = leftDate ? leftDate : rightDate;
    if (rightDate.getYear() < leftDate.getYear()) {
        return false;
    }

    if (rightDate.getYear() === leftDate.getYear() && leftDate.getMonth() + 1 >= rightDate.getMonth()) {
        return false;
    }

    // 处理rightDate(2020,1,1) 为leftDate(2020,12,1)后一年1月,同时leftDate日期为12月的特殊情况
    return !(rightDate.getYear() - leftDate.getYear() === 1 && rightDate.getMonth() === 0 && leftDate.getMonth() === 11);
}

// rightDate 超过 leftDate 不到一年
export function isAfterMoreThanLessOneYear(rightDate: TinyDate, leftDate: TinyDate) {
    rightDate = rightDate ? rightDate : leftDate ? leftDate : new TinyDate();
    leftDate = leftDate ? leftDate : rightDate;
    if (rightDate.getYear() <= leftDate.getYear()) {
        return false;
    }
    // 处理rightDate(2021,1,1)日期比leftDate(2020,12,1)日期大1年,同时rightDate日期月份小于leftDate日期月份的情况
    return !(rightDate.getYear() - leftDate.getYear() === 1 && rightDate.getMonth() <= leftDate.getMonth());
}

// rightDate 超过 leftDate 一年
export function isAfterMoreThanOneYear(rightDate: TinyDate, leftDate: TinyDate) {
    rightDate = rightDate ? rightDate : leftDate ? leftDate : new TinyDate();
    leftDate = leftDate ? leftDate : rightDate;
    if (leftDate.getYear() + 1 >= rightDate.getYear()) {
        return false;
    } else {
        return true;
    }
}

export function isAfterMoreThanOneDecade(rightDate: TinyDate, leftDate: TinyDate) {
    rightDate = rightDate ? rightDate : leftDate ? leftDate : new TinyDate();
    leftDate = leftDate ? leftDate : rightDate;
    return rightDate.getYear() - leftDate.getYear() >= 20;
}

export function instanceOfDateEntry(object: DateEntry): object is DateEntry {
    return isSupportDateType(object, 'date') && typeof object.with_time === 'number';
}

export function instanceOfRangeEntry(object: ThyDateRangeEntry): object is ThyDateRangeEntry {
    return isSupportDateType(object, 'begin') && isSupportDateType(object, 'end');
}

export function instanceOfCompatibleValue(object: CompatibleValue): object is CompatibleValue {
    return object instanceof TinyDate || object[0] instanceof TinyDate;
}

export function instanceOfRangeAdvancedValue(object: RangeAdvancedValue): object is RangeAdvancedValue {
    return object['begin'] instanceof TinyDate && object['end'] instanceof TinyDate;
}

export function isSupportDateType(object: DateEntry | ThyDateRangeEntry, key: keyof DateEntry | keyof ThyDateRangeEntry) {
    // @ts-ignore
    return typeof object[key] === 'number' || object[key] === null || object[key] instanceof Date;
}

export function getShortcutValue(value: ThyShortcutValue): number | Date {
    return helpers.isFunction(value) ? value() : value;
}

export function isValidStringDate(dateStr: string, timeZone?: string): boolean {
    const parseDate = parseStringDate(dateStr, timeZone).nativeDate.getTime();
    return !(parseDate < 0 || isNaN(parseDate));
}

export function parseStringDate(dateStr: string, timeZone?: string): TinyDate {
    return hasTimeInStringDate(dateStr, timeZone)
        ? new TinyDate(fixStringDate(dateStr, timeZone), timeZone)
        : new TinyDate(fixStringDate(dateStr, timeZone), timeZone).startOfDay();
}

export function hasTimeInStringDate(dateStr: string, timeZone?: string): boolean {
    const formatDate = fixStringDate(dateStr, timeZone);
    const timeRegex = /(\d{1,2}:\d{1,2}(:\d{1,2})?)|(^\d{1,2}时\d{1,2}分(\d{1,2}秒)?)$/;
    return timeRegex.test(formatDate);
}

export function hasSecondsInStringDate(dateStr: string, timeZone?: string): boolean {
    const formatDate = fixStringDate(dateStr, timeZone);
    const secondsRegex = /(\d{1,2}:\d{1,2}:\d{1,2})|(^\d{1,2}时\d{1,2}分\d{1,2}秒$)/;
    return secondsRegex.test(formatDate);
}

const DATE_TEXT_PATTERN = /^(\d{4})-(\d{1,2})-(\d{1,2})(?:\s+(.*))?$/;
const TIME_TEXT_PATTERN = /^(\d{1,2}):(\d{1,2})(?::(\d{1,2}))?$/;

/**
 * 年月日或时分秒里，只有越界的那一段回退到上次的值，其余保持本次输入。
 * 时间整段无法识别时，回退整段时间。没有可回退的值时返回 null。
 */
export function salvageDateInput(current: string, baseline: string | null): string | null {
    const currentParts = current.trim().match(DATE_TEXT_PATTERN);
    if (!currentParts) {
        return null;
    }
    const baselineParts = baseline?.trim().match(DATE_TEXT_PATTERN);
    const pick = (value: string, fallback: string | undefined, min: number, max: number) => {
        const number = Number(value);
        const picked = number >= min && number <= max ? number : fallback === undefined ? NaN : Number(fallback);
        if (Number.isNaN(picked)) {
            return null;
        }
        return picked < 10 ? `0${picked}` : `${picked}`;
    };
    const year = pick(currentParts[1], baselineParts?.[1], 1000, 9999);
    const month = pick(currentParts[2], baselineParts?.[2], 1, 12);
    const day = year && month ? pick(currentParts[3], baselineParts?.[3], 1, new TinyDate(`${year}-${month}-01`).getDaysInMonth()) : null;
    if (!year || !month || !day) {
        return null;
    }
    const date = `${year}-${month}-${day}`;
    if (currentParts[4] === undefined) {
        return date;
    }
    const time = salvageTimeText(currentParts[4], baselineParts?.[4]);
    return time ? `${date} ${time}` : date;
}

function salvageTimeText(current: string, baseline: string | undefined): string | null {
    const currentParts = current.trim().match(TIME_TEXT_PATTERN);
    const baselineParts = baseline?.trim().match(TIME_TEXT_PATTERN);
    if (!currentParts) {
        return baselineParts ? baseline!.trim() : null;
    }
    const pick = (value: string, fallback: string | undefined, max: number) => {
        const number = Number(value);
        if (Number.isInteger(number) && number >= 0 && number <= max) {
            return number;
        }
        if (fallback === undefined) {
            return null;
        }
        const fallbackNumber = Number(fallback);
        return Number.isInteger(fallbackNumber) ? fallbackNumber : null;
    };
    const hour = pick(currentParts[1], baselineParts?.[1], 24);
    const minute = pick(currentParts[2], baselineParts?.[2], 60);
    if (hour === null || minute === null) {
        return null;
    }
    const clock = `${padTimePart(hour)}:${padTimePart(minute)}`;
    if (currentParts[3] === undefined) {
        return clock;
    }
    const second = pick(currentParts[3], baselineParts?.[3], 60);
    if (second === null) {
        return clock;
    }
    return `${clock}:${padTimePart(second)}`;
}

function padTimePart(value: number): string {
    return value < 10 ? `0${value}` : `${value}`;
}

function fixStringDate(dateStr: string, timeZone?: string) {
    let replacedStr = dateStr.replace(/[^0-9\s.,:]/g, '-').replace('- ', ' ');
    const hasYear = /\d{4}/.test(replacedStr);
    if (!hasYear || replacedStr.length < 'yyyy.M.d'.length) {
        replacedStr = `${new TinyDate(undefined, timeZone).getYear()}-${replacedStr}`;
    }
    return replacedStr;
}

export function setValueByTimestampPrecision(
    date: ThyCompatibleDate | number | Date | DateEntry | ThyDateRangeEntry | SafeAny,
    isRange: boolean,
    timestampPrecision: 'seconds' | 'milliseconds',
    timeZone?: string
): number | number[] | null[] | null {
    const { value } = transformDateValue(date);
    if (!value || (helpers.isArray(value) && !value?.length)) {
        return helpers.isArray(value) ? [null, null] : null;
    }
    if (timestampPrecision === 'milliseconds') {
        return isRange
            ? coerceArray(value).map(val => new TinyDate(val, timeZone).getTime())
            : new TinyDate(value as Date, timeZone).getTime();
    } else {
        return isRange
            ? coerceArray(value).map(val => new TinyDate(val, timeZone).getUnixTime())
            : new TinyDate(value as Date, timeZone)?.getUnixTime();
    }
}
