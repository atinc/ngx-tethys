---
category: form
title: DatePicker
subtitle: Date Picker
---
<alert>A control for picking dates.</alert>

## When to use

When users need to select a date, a date range, or a date and time, they can click the date picker or use the directive/component to open a date panel and choose.

## Module import
```ts
import { ThyDatePickerModule } from 'ngx-tethys/date-picker';

```
## How to use

Date selection is available as the `thy-date-picker` component and the `thyDatePicker` directive.

## Component usage

The component has four types: `thy-date-picker`, `thy-month-picker`, `thy-year-picker` and `thy-range-picker`. Basic usage:

```html
Date, month, and year selection.

<thy-date-picker [(ngModel)]="date" (ngModelChange)="onChange($event)"></thy-date-picker>
<thy-month-picker [(ngModel)]="dateTime" (ngModelChange)="onChange($event)"></thy-month-picker>
<thy-year-picker [(ngModel)]="dateTime" (ngModelChange)="onChange($event)"></thy-year-picker>

Date range selection.

<thy-range-picker [(ngModel)]="dateRange" (ngModelChange)="onChange($event)"></thy-range-picker>

Date selection; thyShowTime controls whether time selection is shown.

<thy-date-picker
  thyShowTime
  [thyFormat]="dateShowTime | thyDatePickerFormatString"
  thyPlaceholder="Select time"
  [(ngModel)]="dateTime"
  (ngModelChange)="onChange($event)"
></thy-date-picker>

```

<examples />

## Global configuration
Global configuration is supported for date picker shortcut options, custom date rendering, and so on. To replace the default configuration globally, inject a value for the `THY_DATE_PICKER_CONFIG` token as follows:
```ts
@NgModule({
    providers: [
        ...
        {
            provide: THY_DATE_PICKER_CONFIG,
            useValue: {
                showShortcut: true,
                shortcutPosition: 'left',
                weekStartsOn: 1,
                shortcutDatePresets: () => {
                    return [
                        {
                            title: 'Today',
                            value: startOfDay(new Date()).getTime()
                        }
                    ];
                },
                shortcutRangesPresets: () => {
                    return [
                        {
                            title: 'Last 7 days',
                            value: [new TinyDate(subDays(new Date(), 6)).getTime(), new TinyDate().endOfDay().getTime()]
                        },
                        {
                            title: 'Last 30 days',
                            value: [new TinyDate(subDays(new Date(), 29)).getTime(), new TinyDate().endOfDay().getTime()]
                        },
                        {
                            title: 'This week',
                            value: [new TinyDate().startOfWeek({ weekStartsOn: 1 }).getTime(), new TinyDate().endOfWeek({ weekStartsOn: 1 }).getTime()]
                        }
                    ];
                },
                dateCellRender: (date: Date) => {
                    const formattedDate = format(date, `yyyyMMdd`);

                    const workingDays = ['20230910', '20230925', '20231123'];

                    const restDays = ['20230902', '20230903', '20231124'];

                    let isWorkdays = workingDays.includes(formattedDate);
                    let isHolidays = restDays.includes(formattedDate);

                    if (isWorkdays || isHolidays) {
                        const dateText = date.getDate();
                        const markType = isWorkdays ? `text-success` : `text-danger`;
                        const markText = isWorkdays ? `Work` : `Off`;
                        const dateCellHtml = `<div class="thy-calendar-date thy-calendar-date-special">${dateText}<div class="special-mark ${markType}">${markText}</div></div>`;
                        return sanitizer.bypassSecurityTrustHtml(dateCellHtml);
                    }

                    return null;
                }
            }
        }
        ...
    ]
})
export class AppModule { }
```
