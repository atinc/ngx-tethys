---
category: display
title: Calendar
subtitle: Calendar
---

<alert>A container that displays data in a calendar format.</alert>

## When to Use
When data is date-based or organized by date, such as schedules, timetables, price calendars, lunar calendars, etc. Currently supports switching between year and month views.

## How to Use
The most basic usage is as follows:
```html
<thy-calendar [thyValue]="date" (thySelectChange)="onValueChange($event)"></thy-calendar>
```
Effect:
<example name="thy-calendar-basic-example" />

## Year View
<example name="thy-calendar-basic-year-example" />

## Customizing Disabled Dates
Customizing disabled dates in month view
<example name="thy-calendar-disabled-mode-month-example" />

Customizing disabled dates in year view
<example name="thy-calendar-disabled-mode-year-example" />

## Customizing the Data Template to Render
A complex application example that uses the `thyDateCell` template to customize the data to render, and `thyCalendarHeaderOperation` to customize the display in the top-right corner

```html
<thy-calendar>
  <ul *thyDateCell="let date">
    <ng-container [ngSwitch]="date.getDate()">
      <ng-container *ngSwitchCase="8">
        <li *ngFor="let item of listDataMap.eight">
          {{ item.content }}
        </li>
      </ng-container>
      <ng-container *ngSwitchCase="10">
        <li *ngFor="let item of listDataMap.ten">
          {{ item.content }}
        </li>
      </ng-container>
      <ng-container *ngSwitchCase="11">
        <li *ngFor="let item of listDataMap.eleven">
          {{ item.content }}
        </li>
      </ng-container>
    </ng-container>
  </ul>
  <div *thyCalendarHeaderOperation>
    <span class="app-sign"><span class="app-color-agile mr-2"></span>Agile</span>
    <span class="app-sign"><span class="app-color-plan mr-2"></span>Plan</span>
    <span class="app-sign"><span class="app-color-prod mr-2"></span>Prod</span>
  </div>
</thy-calendar>
```
Effect:
<example name="thy-calendar-custom-cell-example" />
