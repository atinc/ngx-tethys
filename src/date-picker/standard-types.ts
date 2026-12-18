import { TemplateRef } from '@angular/core';
import { TinyDate } from 'ngx-tethys/util';

export type DisabledDateFn = (d: Date) => boolean;

export type ThyPanelMode = 'decade' | 'year' | 'month' | 'date' | 'week' | 'flexible' | 'quarter';

export type ThyCompatibleDate = Date | Date[];

export type ThyCompatibleTinyDate = TinyDate | TinyDate[];

export type CompatiblePresets = ThyShortcutPreset[] | (() => ThyShortcutPreset[]);

export type ThyShortcutPosition = 'left' | 'bottom';

export type ThyDateGranularity = 'year' | 'quarter' | 'month' | 'day';

export type ThyShortcutValue = number | Date | (() => number | Date);

export enum DateWithTime {
    /**
     * 只记录日期
     */
    none = 0,
    /**
     * 记录小时/分钟
     */
    withMinute = 1,
    /**
     * 记录小时/分钟/秒
     */
    withSecond = 2
}

export interface SupportTimeOptions {
    thyFormat?: string;
    thyHourStep?: number;
    thyMinuteStep?: number;
    thySecondStep?: number;
    thyUse12Hours?: boolean;
    thyHideDisabledOptions?: boolean;
    thyDefaultOpenValue?: Date;
    thyAddOn?: TemplateRef<void>;
    thyDisabledHours?(): number[];
    thyDisabledMinutes?(hour: number): number[];
    thyDisabledSeconds?(hour: number, minute: number): number[];
}

export interface DateEntry {
    date: number | null | Date;
    with_time: DateWithTime;
}

export interface ThyDateRangeEntry {
    begin: number | null | Date;
    end: number | null | Date;
    granularity?: ThyDateGranularity;
}

export interface ThyShortcutPreset {
    title: string;
    value?: ThyShortcutValue | [ThyShortcutValue, ThyShortcutValue];
    disabled?: boolean;
}

export interface ThyDateChangeEvent {
    value: ThyCompatibleTinyDate;
    triggerPreset?: ThyShortcutPreset;
}
