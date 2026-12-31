import { endOfMonth, startOfMonth } from 'date-fns';
import { dispatchFakeEvent } from 'ngx-tethys/testing';
import { getUnixTime, TinyDate } from 'ngx-tethys/util';
import { Component, DebugElement, ChangeDetectorRef } from '@angular/core';
import { ComponentFixture, fakeAsync, TestBed, tick, waitForAsync } from '@angular/core/testing';
import { FormsModule } from '@angular/forms';
import { By } from '@angular/platform-browser';
import { ThyCalendarHeader, ThyCalendar, ThyCalendarModule } from 'ngx-tethys/calendar';
import { provideHttpClient, withXhr } from '@angular/common/http';
import { DateRangeItemInfo } from 'ngx-tethys/date-range';

@Component({
    template: `
        <thy-calendar (thyDateRangeChange)="dateRangeChange($event)" (thySelectChange)="selectedChange($event)" [thyValue]="value">
            <ul *thyDateCell="let date">
                @switch (date.getDate()) {
                    @case (8) {
                        @for (item of listDataMap.eight; track $index) {
                            <li>
                                {{ item.content }}
                            </li>
                        }
                    }
                    @case (10) {
                        @for (item of listDataMap.ten; track $index) {
                            <li>
                                {{ item.content }}
                            </li>
                        }
                    }
                    @case (11) {
                        @for (item of listDataMap.eleven; track $index) {
                            <li>
                                {{ item.content }}
                            </li>
                        }
                    }
                }
            </ul>

            <div *thyCalendarHeaderOperation>
                <span class="app-sign"><span class="app-color-agile mr-2"></span>Agile</span>
                <span class="app-sign"><span class="app-color-plan mr-2"></span>Plan</span>
                <span class="app-sign"><span class="app-color-prod mr-2"></span>Prod</span>
            </div>
        </thy-calendar>

        <thy-calendar [(ngModel)]="value1"> </thy-calendar>

        <thy-calendar> </thy-calendar>
    `,
    imports: [FormsModule, ThyCalendarModule]
})
export class TestCalendarBasicComponent {
    value = new Date(2021, 2, 1);

    value1 = new Date(2020, 1, 3);

    dateRangeChange(event: DateRangeItemInfo) {}

    selectedChange(event: Date) {}

    listDataMap = {
        eight: [
            { type: 'warning', content: 'This is warning event.' },
            { type: 'success', content: 'This is usual event.' }
        ],
        ten: [
            { type: 'warning', content: 'This is warning event.' },
            { type: 'success', content: 'This is usual event.' },
            { type: 'error', content: 'This is error event.' }
        ],
        eleven: [
            { type: 'warning', content: 'This is warning event' },
            { type: 'success', content: 'This is very long usual event........' },
            { type: 'error', content: 'This is error event 1.' },
            { type: 'error', content: 'This is error event 2.' },
            { type: 'error', content: 'This is error event 3.' },
            { type: 'error', content: 'This is error event 4.' }
        ]
    };
}

@Component({
    template: ` <thy-calendar [thyDisabledDate]="thyDisabledDate"> </thy-calendar> `,
    imports: [ThyCalendarModule]
})
export class TestCalendarDisabledDateComponent {
    thyDisabledDate(date: Date) {
        return true;
    }

    listDataMap = {};
}

@Component({
    template: `
        <thy-calendar-header
            [operationRender]="operationRender"
            (monthChange)="onMonthSelect($event)"
            (yearChange)="onYearSelect($event)"
            (dateRangeChange)="onDateRangeSelect($event)"
            [currentDate]="currentDate">
            <ng-template #operationRender>
                <span class="app-sign">Agile</span>
                <span class="app-sign">Plan</span>
                <span class="app-sign">Prod</span>
            </ng-template>
        </thy-calendar-header>
    `,
    imports: [ThyCalendarModule]
})
export class TestCalendarHeaderComponent {
    currentDate = new TinyDate(new Date(2020, 0, 3));

    onMonthSelect(event: number) {}
    onYearSelect(event: number) {}
    onDateRangeSelect(event: DateRangeItemInfo) {}
}

describe('calendar', () => {
    describe('basic', () => {
        let component!: TestCalendarBasicComponent;
        let fixture!: ComponentFixture<TestCalendarBasicComponent>;
        let debugElement!: DebugElement;

        beforeEach(waitForAsync(() => {
            TestBed.configureTestingModule({
                providers: [provideHttpClient(withXhr())]
            }).compileComponents();
        }));

        beforeEach(() => {
            fixture = TestBed.createComponent(TestCalendarBasicComponent);
            component = fixture.componentInstance;
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            debugElement = fixture.debugElement.query(By.directive(ThyCalendar));
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
        });

        it('should create calendar component', () => {
            expect(component).toBeTruthy();
            expect(debugElement.nativeElement.classList).toContain('thy-calendar-container');
        });

        it('should get correct class when thyMode is default', () => {
            expect(debugElement.nativeElement.querySelector('.thy-calendar-date-panel')).toBeTruthy();
            expect(debugElement.nativeElement.querySelector('.thy-calendar-full-table')).toBeTruthy();
        });

        it('should onDateSelect was beCalled when thyDisabledDate is default', waitForAsync(() => {
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();

            fixture.whenStable().then(() => {
                const calendarSpy = vi.spyOn(debugElement.componentInstance, 'onDateSelect').mockReturnValue(undefined);
                const tableCells = Array.from(
                    (fixture.debugElement.nativeElement as HTMLElement).querySelectorAll('.thy-calendar-full-cell')
                );
                dispatchFakeEvent(tableCells[0], 'click', true);
                expect(calendarSpy).toHaveBeenCalledTimes(1);
                expect(calendarSpy).toHaveBeenCalledWith(new TinyDate(new Date(2021, 2, 1)));
            });
        }));

        it('should selectedChange was beCalled when click cell', () => {
            const selectedChangeSpy = vi.spyOn(component, 'selectedChange').mockReturnValue(undefined);
            const tableCells = Array.from((fixture.debugElement.nativeElement as HTMLElement).querySelectorAll('.thy-calendar-full-cell'));
            dispatchFakeEvent(tableCells[0], 'click', true);
            expect(selectedChangeSpy).toHaveBeenCalledTimes(1);
            expect(selectedChangeSpy).toHaveBeenCalledWith(new Date(2021, 2, 1));
        });

        it('should dateRangeChange was beCalled when icon-nav was clicked', () => {
            const dateRangeChangeSpy = vi.spyOn(component, 'dateRangeChange').mockReturnValue(undefined);
            const dateRangeSelect = (fixture.debugElement.nativeElement as HTMLElement).querySelectorAll('.thy-calendar-full-header-left');
            const dateRangeIcons = dateRangeSelect[0].querySelectorAll('.thy-action');
            dispatchFakeEvent(dateRangeIcons[0], 'click', true);
            expect(dateRangeChangeSpy).toHaveBeenCalledTimes(1);
        });

        it('should support model binding', fakeAsync(() => {
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            const now = new Date();

            const calendarInstance = fixture.debugElement.queryAll(By.directive(ThyCalendar))[1].componentInstance;
            component.value1 = now;
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            tick(500);
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();

            expect(calendarInstance.currentDate.getDate()).toEqual(new TinyDate(component.value1).getDate());
        }));

        it('should show the default date in the correct format', waitForAsync(() => {
            fixture.whenStable().then(() => {
                const calendar = fixture.debugElement.queryAll(By.directive(ThyCalendar))[2];
                const calendarElement = calendar.nativeElement;
                const selectedDateText = calendarElement.querySelector('.thy-date-range-text').innerText;

                const calendarHeader = calendar.query(By.directive(ThyCalendarHeader));
                const calendarHeaderInstance = calendarHeader.componentInstance;
                const expectedDateText = calendarHeaderInstance._currentDate.format(calendarHeaderInstance.pickerFormat);

                expect(selectedDateText).toEqual(expectedDateText);
            });
        }));
    });

    describe('disabledDate', () => {
        let component!: TestCalendarDisabledDateComponent;
        let fixture!: ComponentFixture<TestCalendarDisabledDateComponent>;
        let debugElement!: DebugElement;

        beforeEach(waitForAsync(() => {
            TestBed.configureTestingModule({
                providers: [provideHttpClient(withXhr())]
            }).compileComponents();
        }));

        beforeEach(() => {
            fixture = TestBed.createComponent(TestCalendarDisabledDateComponent);
            component = fixture.componentInstance;
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            debugElement = fixture.debugElement.query(By.directive(ThyCalendar));
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
        });

        it('should onDateSelect was beCalled when thyDisabledDate is false', () => {
            const calendarSpy = vi.spyOn(debugElement.componentInstance, 'onDateSelect').mockReturnValue(undefined);
            const tableCells = Array.from((fixture.debugElement.nativeElement as HTMLElement).querySelectorAll('.thy-calendar-full-cell'));
            dispatchFakeEvent(tableCells[0], 'click', true);
            expect(calendarSpy).toHaveBeenCalledTimes(0);
        });
    });
});

describe('calendar-header', () => {
    describe('basic', () => {
        let component!: TestCalendarHeaderComponent;
        let fixture!: ComponentFixture<TestCalendarHeaderComponent>;
        let debugElement!: DebugElement;

        beforeEach(waitForAsync(() => {
            TestBed.configureTestingModule({
                providers: [provideHttpClient(withXhr())]
            }).compileComponents();
        }));

        beforeEach(() => {
            fixture = TestBed.createComponent(TestCalendarHeaderComponent);
            component = fixture.componentInstance;
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            debugElement = fixture.debugElement.query(By.directive(ThyCalendarHeader));
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
        });

        it('should backToday was be called', fakeAsync(() => {
            const rangeChangeSpy = vi.spyOn(debugElement.componentInstance, 'onChangeRange').mockReturnValue(undefined);
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            const todaySelect = (fixture.debugElement.nativeElement as HTMLElement).querySelectorAll(
                '.thy-calendar-full-header-left .btn-outline-default'
            );
            tick(500);
            dispatchFakeEvent(todaySelect[0], 'click', true);
            expect(debugElement.componentInstance.date.begin).toBe(getUnixTime(startOfMonth(new Date())));
            expect(debugElement.componentInstance.date.end).toBe(getUnixTime(endOfMonth(new Date())));
            expect(rangeChangeSpy).toHaveBeenCalledTimes(1);
            expect(rangeChangeSpy).toHaveBeenCalledWith({
                key: 'month',
                text: new TinyDate().format(debugElement.componentInstance.pickerFormat),
                begin: getUnixTime(startOfMonth(new Date())),
                end: getUnixTime(endOfMonth(new Date())),
                timestamp: {
                    interval: 1,
                    unit: 'month'
                }
            });
        }));

        it('should onChangeRange was be called', waitForAsync(() => {
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();

            fixture.whenStable().then(() => {
                const isCurrentDateSpy = vi.spyOn(debugElement.componentInstance, 'isCurrentDate').mockReturnValue(undefined);
                const onChangeYearSpy = vi.spyOn(debugElement.componentInstance, 'onChangeYear').mockReturnValue(undefined);
                const onChangeMonthSpy = vi.spyOn(debugElement.componentInstance, 'onChangeMonth').mockReturnValue(undefined);
                const dateRangeChangeSpy = vi.spyOn(component, 'onDateRangeSelect').mockReturnValue(undefined);

                const leftSelect = (fixture.debugElement.nativeElement as HTMLElement).querySelectorAll(
                    '.select-date-range .thy-action'
                )[0];
                dispatchFakeEvent(leftSelect, 'click', true);

                fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
                fixture.detectChanges();
                const dateInfo = {
                    key: 'exception',
                    text: '2020年01月',
                    begin: getUnixTime(startOfMonth(new Date(2019, 11, 3))),
                    end: getUnixTime(endOfMonth(new Date(2019, 11, 3))),
                    timestamp: {
                        interval: 1,
                        unit: 'month'
                    }
                };

                expect(isCurrentDateSpy).toHaveBeenCalledTimes(1);
                expect(isCurrentDateSpy).toHaveBeenCalledWith(new TinyDate(new Date(2020, 0, 3)));
                expect(onChangeYearSpy).toHaveBeenCalledTimes(1);
                expect(onChangeMonthSpy).toHaveBeenCalledTimes(1);
                expect(dateRangeChangeSpy).toHaveBeenCalledTimes(1);
                expect(onChangeMonthSpy).toHaveBeenCalledWith(dateInfo);
                expect(onChangeYearSpy).toHaveBeenCalledWith(dateInfo);
                expect(dateRangeChangeSpy).toHaveBeenCalledWith(dateInfo);
            });
        }));

        it('should onChangeMonth was be called', waitForAsync(() => {
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();

            fixture.whenStable().then(() => {
                const onMonthSelectSpy = vi.spyOn(component, 'onMonthSelect').mockReturnValue(undefined);
                const leftSelect = (fixture.debugElement.nativeElement as HTMLElement).querySelectorAll(
                    '.select-date-range .thy-action'
                )[0];
                dispatchFakeEvent(leftSelect, 'click', true);

                fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
                fixture.detectChanges();
                expect(onMonthSelectSpy).toHaveBeenCalledWith(11);
                expect(onMonthSelectSpy).toHaveBeenCalledTimes(1);
            });
        }));

        it('should onChangeYear was be called', waitForAsync(() => {
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();

            fixture.whenStable().then(() => {
                const onYearSelectSpy = vi.spyOn(component, 'onYearSelect').mockReturnValue(undefined);
                const leftSelect = (fixture.debugElement.nativeElement as HTMLElement).querySelectorAll(
                    '.select-date-range .thy-action'
                )[0];
                dispatchFakeEvent(leftSelect, 'click', true);

                fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
                fixture.detectChanges();
                expect(onYearSelectSpy).toHaveBeenCalledWith(2019);
                expect(onYearSelectSpy).toHaveBeenCalledTimes(1);
            });
        }));

        it('should setDate was be called other month', fakeAsync(() => {
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            const newDate = new Date(2020, 2, 3);
            component.currentDate = new TinyDate(newDate);
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();

            tick(500);

            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            expect(debugElement.componentInstance.date.begin).toBe(getUnixTime(startOfMonth(newDate)));
            expect(debugElement.componentInstance.date.end).toBe(getUnixTime(endOfMonth(newDate)));
            expect(debugElement.componentInstance.isCurrent).toBe(true);
        }));

        it('should update rendered date range and today button when currentDate changes', waitForAsync(() => {
            fixture.detectChanges();
            fixture.whenStable().then(() => {
                fixture.detectChanges();
                const headerElement = fixture.nativeElement as HTMLElement;
                expect(headerElement.querySelector('.thy-date-range-text')?.textContent?.trim()).toBe('2020年01月');
                expect(headerElement.querySelector('.thy-calendar-full-header-left .btn-outline-default')).toBeTruthy();

                const newDate = new TinyDate(new Date(2020, 2, 3));
                component.currentDate = newDate;
                fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
                fixture.detectChanges();
                fixture.whenStable().then(() => {
                    fixture.detectChanges();
                    expect(debugElement.componentInstance.date.begin).toBe(getUnixTime(startOfMonth(newDate.nativeDate)));
                    expect(headerElement.querySelector('.thy-date-range-text')?.textContent?.trim()).toBe('2020年03月');

                    const now = new TinyDate();
                    component.currentDate = now;
                    fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
                    fixture.detectChanges();
                    fixture.whenStable().then(() => {
                        fixture.detectChanges();
                        expect(debugElement.componentInstance.date.begin).toBe(getUnixTime(startOfMonth(now.nativeDate)));
                        expect(debugElement.componentInstance.isCurrent).toBe(false);
                        expect(headerElement.querySelector('.thy-date-range-text')?.textContent?.trim()).toBe(
                            now.format(debugElement.componentInstance.pickerFormat)
                        );
                        expect(headerElement.querySelector('.thy-calendar-full-header-left .btn-outline-default')).toBeFalsy();
                    });
                });
            });
        }));

        it('should setDate was be called current month', fakeAsync(() => {
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            const newDate = new Date();
            component.currentDate = new TinyDate(newDate);
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();

            tick(500);

            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            expect(debugElement.componentInstance.date.begin).toBe(getUnixTime(startOfMonth(newDate)));
            expect(debugElement.componentInstance.date.end).toBe(getUnixTime(endOfMonth(newDate)));
            expect(debugElement.componentInstance.isCurrent).toBe(false);
        }));

        it('should operationRender was be rendered', fakeAsync(() => {
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            const operationRenderSelect = (fixture.debugElement.nativeElement as HTMLElement).querySelectorAll(
                '.thy-calendar-full-header-right .app-sign'
            );

            expect(operationRenderSelect.length).toEqual(3);
            expect((operationRenderSelect[0] as HTMLElement).innerText).toBe('Agile');
        }));
    });
});
