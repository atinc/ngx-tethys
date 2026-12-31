import { dispatchMouseEvent } from 'ngx-tethys/testing';
import { of, Subject } from 'rxjs';
import { OverlayContainer } from '@angular/cdk/overlay';
import { registerLocaleData } from '@angular/common';
import zh from '@angular/common/locales/zh';
import { Component, DebugElement, viewChild, ChangeDetectorRef } from '@angular/core';
import { ComponentFixture, fakeAsync, flush, inject, TestBed, tick } from '@angular/core/testing';
import { FormsModule } from '@angular/forms';
import { By } from '@angular/platform-browser';
import { provideAnimations } from '@angular/platform-browser/animations';
import { addDays, addWeeks, startOfDay, startOfWeek } from 'date-fns';
import { provideHttpClient, withXhr } from '@angular/common/http';
import { TinyDate } from 'ngx-tethys/util';
import { ThyPopover, ThyPopoverConfig, ThyPopoverModule } from 'ngx-tethys/popover';
import { ThyPropertyOperation } from 'ngx-tethys/property-operation';
import { ThyDatePickerDirective, DatePopup, CompatiblePresets, ThyShortcutPosition, DateWithTime } from 'ngx-tethys/date-picker';

registerLocaleData(zh);

describe('ThyPickerDirective', () => {
    describe('ThyPickerDirective', () => {
        let fixture!: ComponentFixture<ThyTestPickerComponent>;
        let fixtureInstance!: ThyTestPickerComponent;
        let debugElement!: DebugElement;
        let overlayContainer!: OverlayContainer;
        let overlayContainerElement!: HTMLElement;
        let popover!: ThyPopover;

        beforeEach(fakeAsync(() => {
            TestBed.configureTestingModule({
                imports: [ThyPopoverModule],
                providers: [provideHttpClient(withXhr()), provideAnimations()]
            });

            TestBed.compileComponents();
        }));

        beforeEach(() => {
            fixture = TestBed.createComponent(ThyTestPickerComponent);
            fixtureInstance = fixture.componentInstance;
            debugElement = fixture.debugElement;
        });

        beforeEach(inject([OverlayContainer, ThyPopover], (oc: OverlayContainer, _popover: ThyPopover) => {
            overlayContainer = oc;
            popover = _popover;
            overlayContainerElement = oc.getContainerElement();
        }));

        afterEach(() => {
            overlayContainer.ngOnDestroy();
        });

        describe('general api testing', () => {
            it('should support thyDefaultPickerValue', fakeAsync(() => {
                fixtureInstance.thyDefaultPickerValue = new Date('2021-10-10');
                fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
                fixture.detectChanges();
                openPickerByClickTrigger();
                expect(getSelectedDayCell().textContent.trim()).toBe('10');
                expect(queryFromOverlay('.thy-calendar-year-btn').textContent.includes('2021')).toBeTruthy();
                expect(queryFromOverlay('.thy-calendar-month-btn').textContent.includes('10')).toBeTruthy();
            }));

            it('should support thyMaxDate', fakeAsync(() => {
                fixtureInstance.thyValue = new Date('2021-10-10 10:00');
                fixtureInstance.thyMaxDate = new Date('2021-10-10');
                fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
                fixture.detectChanges();
                openPickerByClickTrigger();
                const selectedCell = getSelectedDayCell();
                expect(selectedCell.classList.contains('thy-calendar-disabled-cell')).toBeFalsy();
                const disabledCell = queryFromOverlay('tbody.thy-calendar-tbody td.thy-calendar-disabled-cell');
                expect(disabledCell.textContent.trim()).toBe('11');
            }));

            it('should support thyMinDate', fakeAsync(() => {
                fixtureInstance.thyValue = new Date('2021-10-11 11:00');
                fixtureInstance.thyMinDate = new Date('2021-10-11');
                fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
                fixture.detectChanges();
                openPickerByClickTrigger();
                const selectedCell = getSelectedDayCell();
                expect(selectedCell.classList.contains('thy-calendar-disabled-cell')).toBeFalsy();
                const disabledCells = overlayContainerElement.querySelectorAll('tbody.thy-calendar-tbody td.thy-calendar-disabled-cell');
                const lastDisabledCell = disabledCells[disabledCells.length - 1];
                expect(lastDisabledCell.textContent.trim()).toBe('10');
            }));

            it('should support thyDisabled', fakeAsync(() => {
                // fixtureInstance.thyAllowClear = true;
                fixtureInstance.thyValue = new Date();

                fixtureInstance.thyDisabled = true;
                fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
                fixture.detectChanges();
                flush();
                fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
                fixture.detectChanges();
                expect(debugElement.query(By.css('thy-picker .thy-input-disabled'))).toBeDefined();
                expect(debugElement.query(By.css('thy-picker thy-icon.thy-calendar-picker-clear'))).toBeNull();

                fixtureInstance.thyDisabled = false;
                tick(500);
                fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
                fixture.detectChanges();
                expect(debugElement.query(By.css('thy-picker .thy-input-disabled'))).toBeNull();
                expect(debugElement.query(By.css('thy-picker thy-icon.thy-calendar-picker-clear'))).toBeDefined();
            }));

            it('should support thyShowTime', fakeAsync(() => {
                // fixtureInstance.thyAllowClear = true;
                fixtureInstance.thyValue = new Date();

                fixtureInstance.thyShowTime = true;
                fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
                fixture.detectChanges();
                flush();
                fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
                fixture.detectChanges();
                expect(debugElement.query(By.css('thy-picker .thy-input-disabled'))).toBeDefined();
                expect(debugElement.query(By.css('thy-picker thy-icon.thy-calendar-picker-clear'))).toBeNull();
            }));

            it('should sync mustShowTime to DatePopup when showTimePickerChange emits', fakeAsync(() => {
                const showTimePickerChange$ = new Subject<boolean>();
                const setInputSpy = vi.fn().mockName('setInput');
                const thyPopover = TestBed.inject(ThyPopover);
                vi.spyOn(thyPopover, 'open').mockReturnValue({
                    componentInstance: {
                        valueChange: of(),
                        calendarChange: of(),
                        showTimePickerChange: showTimePickerChange$,
                        dateValueChange: of(),
                        ngOnChanges: () => {}
                    },
                    containerInstance: {
                        portalOutlet: {
                            attachedRef: { setInput: setInputSpy }
                        }
                    },
                    afterOpened: () => of(),
                    afterClosed: () => of()
                } as any);

                fixtureInstance.thyShowTime = true;
                fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
                fixture.detectChanges();
                openPickerByClickTrigger();

                showTimePickerChange$.next(true);
                expect(setInputSpy).toHaveBeenCalledWith('mustShowTime', true);

                showTimePickerChange$.next(false);
                expect(setInputSpy).toHaveBeenCalledWith('mustShowTime', false);
            }));

            it('should clear datePopupRef when popover closed', fakeAsync(() => {
                const showTimePickerChange$ = new Subject<boolean>();
                const afterClosed$ = new Subject<void>();
                const setInputSpy = vi.fn().mockName('setInput');
                const thyPopover = TestBed.inject(ThyPopover);
                vi.spyOn(thyPopover, 'open').mockReturnValue({
                    componentInstance: {
                        valueChange: of(),
                        calendarChange: of(),
                        showTimePickerChange: showTimePickerChange$,
                        dateValueChange: of(),
                        ngOnChanges: () => {}
                    },
                    containerInstance: {
                        portalOutlet: {
                            attachedRef: { setInput: setInputSpy }
                        }
                    },
                    afterOpened: () => of(),
                    afterClosed: () => afterClosed$
                } as any);

                fixtureInstance.thyShowTime = true;
                fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
                fixture.detectChanges();
                openPickerByClickTrigger();

                showTimePickerChange$.next(true);
                expect(setInputSpy).toHaveBeenCalledTimes(2);

                afterClosed$.next();
                showTimePickerChange$.next(true);
                expect(setInputSpy).toHaveBeenCalledTimes(2);
            }));

            it('should support thyShowShortcut', fakeAsync(() => {
                fixtureInstance.thyShowShortcut = true;
                fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
                fixture.detectChanges();
                dispatchClickEvent(getPickerTriggerWrapper());
                fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
                fixture.detectChanges();
                expect(queryFromOverlay('.thy-calendar-picker-shortcut')).toBeTruthy();
            }));

            it('should support thyShortcutPosition', fakeAsync(() => {
                fixtureInstance.thyShowShortcut = true;
                fixtureInstance.thyShortcutPosition = 'bottom';
                fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
                fixture.detectChanges();
                dispatchClickEvent(getPickerTriggerWrapper());
                fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
                fixture.detectChanges();
                expect(queryFromOverlay('.thy-calendar-picker-shortcut-bottom')).toBeTruthy();
            }));

            it('should support more thyShortcutPresets', fakeAsync(() => {
                fixtureInstance.thyShowShortcut = true;
                fixtureInstance.thyShortcutPresets = [
                    {
                        title: '2022-01-29',
                        value: new Date('2022-01-29').getTime()
                    }
                ];
                fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
                fixture.detectChanges();
                dispatchClickEvent(getPickerTriggerWrapper());
                fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
                fixture.detectChanges();
                const shortcutItems = overlayContainerElement.querySelectorAll('.thy-calendar-picker-shortcut-item');
                expect((shortcutItems[shortcutItems.length - 1] as HTMLElement).innerText).toBe('2022-01-29');
            }));

            it('should disable shortcut item whose preset is out of thyMinDate ~ thyMaxDate', fakeAsync(() => {
                fixtureInstance.thyShowShortcut = true;
                fixtureInstance.thyMinDate = startOfDay(addDays(new Date(), 1));
                fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
                fixture.detectChanges();

                dispatchClickEvent(getPickerTriggerWrapper());
                fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
                fixture.detectChanges();

                const shortcutItems = overlayContainerElement.querySelectorAll('.thy-calendar-picker-shortcut-item');

                const todayItem = shortcutItems[0];
                const tomorrowItem = shortcutItems[1];
                expect(todayItem.classList.contains('disabled')).toBe(true);
                expect(tomorrowItem.classList.contains('disabled')).toBe(false);
            }));

            it('should support thyDateChange', fakeAsync(() => {
                fixtureInstance.thyShowShortcut = true;
                const thyDateChange = vi.spyOn(fixtureInstance, 'thyDateChange').mockReturnValue(undefined);
                fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
                fixture.detectChanges();
                dispatchClickEvent(getPickerTriggerWrapper());
                const shortcutItems = overlayContainerElement.querySelectorAll('.thy-calendar-picker-shortcut-item');
                dispatchMouseEvent(shortcutItems[0], 'click');
                fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
                fixture.detectChanges();
                tick(500);
                fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
                fixture.detectChanges();
                expect(thyDateChange).toHaveBeenCalled();
            }));

            it('should timestampPrecision default to seconds', fakeAsync(() => {
                fixtureInstance.thyShowShortcut = true;
                const datePresets = shortcutDatePresets();
                const dateValue = new TinyDate(datePresets[0].value).getUnixTime();
                const triggerPreset = Object.assign(datePresets[0], { value: dateValue, disabled: false });
                const thyDateChange = vi.spyOn(fixtureInstance, 'thyDateChange').mockReturnValue(undefined);
                const now = new TinyDate(new Date());
                fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
                fixture.detectChanges();
                dispatchClickEvent(getPickerTriggerWrapper());
                const shortcutItems = overlayContainerElement.querySelectorAll('.thy-calendar-picker-shortcut-item');
                dispatchMouseEvent(shortcutItems[0], 'click');
                fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
                fixture.detectChanges();
                tick(500);
                fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
                fixture.detectChanges();
                expect(thyDateChange).toHaveBeenCalledTimes(1);
                expect(thyDateChange).toHaveBeenCalledWith({
                    value: now.startOfDay(),
                    triggerPreset: triggerPreset
                });
            }));

            it('should support thyTimestampPrecision set milliseconds', fakeAsync(() => {
                fixtureInstance.thyShowShortcut = true;
                fixtureInstance.timestampPrecision = 'milliseconds';
                const datePresets = shortcutDatePresets();
                const dateValue = new TinyDate(datePresets[0].value).getTime();
                const triggerPreset = Object.assign(datePresets[0], { value: dateValue, disabled: false });
                const thyDateChange = vi.spyOn(fixtureInstance, 'thyDateChange').mockReturnValue(undefined);
                const now = new TinyDate(new Date());
                fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
                fixture.detectChanges();
                dispatchClickEvent(getPickerTriggerWrapper());
                const shortcutItems = overlayContainerElement.querySelectorAll('.thy-calendar-picker-shortcut-item');
                dispatchMouseEvent(shortcutItems[0], 'click');
                fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
                fixture.detectChanges();
                tick(500);
                fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
                fixture.detectChanges();
                expect(thyDateChange).toHaveBeenCalledTimes(1);
                expect(thyDateChange).toHaveBeenCalledWith({
                    value: now.startOfDay(),
                    triggerPreset: triggerPreset
                });
            }));
        });

        describe('popover config testing', () => {
            it('should get correct thyPlacement and offset and hasBackdrop', fakeAsync(() => {
                const spy = getPopoverOpenSpy();

                fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
                fixture.detectChanges();
                openPickerByClickTrigger();

                expect(spy).toHaveBeenCalled();
                expect(spy).toHaveBeenCalledWith(DatePopup, {
                    origin: debugElement.nativeElement.childNodes[0],
                    hasBackdrop: true,
                    backdropClass: 'thy-overlay-transparent-backdrop',
                    outsideClosable: true,
                    offset: 4,
                    initialState: getInitState(),
                    placement: 'bottomLeft'
                });

                fixtureInstance.thyPlacement = 'right';
                fixtureInstance.popoverOptions = { offset: 0, hasBackdrop: false };
                fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
                fixture.detectChanges();
                openPickerByClickTrigger();

                expect(spy).toHaveBeenCalledWith(DatePopup, {
                    origin: debugElement.nativeElement.childNodes[0],
                    hasBackdrop: false,
                    backdropClass: 'thy-overlay-transparent-backdrop',
                    outsideClosable: true,
                    offset: 0,
                    initialState: getInitState(),
                    placement: fixtureInstance.thyPlacement
                });
            }));

            it('should use correct options when open popover', fakeAsync(() => {
                const spy = getPopoverOpenSpy();
                fixtureInstance.thyPlacement = 'right';
                fixtureInstance.popoverOptions = {
                    offset: 0,
                    hasBackdrop: false,
                    outsideClosable: true,
                    originActiveClass: 'popover-origin-active'
                };
                fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
                fixture.detectChanges();
                expect(spy).not.toHaveBeenCalled();
                openPickerByClickTrigger();

                expect(spy).toHaveBeenCalled();
                expect(spy).toHaveBeenCalledWith(
                    DatePopup,
                    Object.assign(
                        {
                            origin: debugElement.nativeElement.childNodes[0],
                            hasBackdrop: false,
                            backdropClass: 'thy-overlay-transparent-backdrop',
                            offset: 0,
                            initialState: getInitState(),
                            placement: fixtureInstance.thyPlacement
                        },
                        {
                            hasBackdrop: false,
                            outsideClosable: true,
                            originActiveClass: 'popover-origin-active'
                        }
                    )
                );

                fixtureInstance.thyDatePickerDirective().isRange = true;
                fixtureInstance.thyDatePickerDirective().panelMode = ['decade', 'week'];

                fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
                fixture.detectChanges();
                openPickerByClickTrigger();
                expect(fixtureInstance.thyDatePickerDirective().panelMode).toEqual(['date', 'date']);
            }));
        });

        function getPickerTriggerWrapper() {
            const element = debugElement.query(By.directive(ThyPropertyOperation)).nativeElement;
            return element;
        }

        function getSelectedDayCell(): HTMLElement {
            return queryFromOverlay('tbody.thy-calendar-tbody td.thy-calendar-selected-day') as HTMLElement;
        }

        function queryFromOverlay(selector: string): HTMLElement {
            return overlayContainerElement.querySelector(selector) as HTMLElement;
        }

        function openPickerByClickTrigger(): void {
            dispatchMouseEvent(getPickerTriggerWrapper(), 'click');
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            tick(500);
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
        }
        function dispatchClickEvent(selector: HTMLElement | HTMLInputElement): void {
            dispatchMouseEvent(selector, 'click');
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            tick(500);
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
        }

        const shortcutDatePresets = () => {
            return [
                {
                    title: '今天',
                    value: startOfDay(new Date()).getTime()
                },
                {
                    title: '下周',
                    value: startOfWeek(addWeeks(new Date(), 1), { weekStartsOn: 1 }).getTime()
                }
            ];
        };
    });

    describe('should get correct default thyPlacement and offset', () => {
        let fixture!: ComponentFixture<ThyTestPickerPlacementComponent>;
        let fixtureInstance!: ThyTestPickerPlacementComponent;
        let debugElement!: DebugElement;
        let overlayContainer!: OverlayContainer;
        let overlayContainerElement!: HTMLElement;
        let popover!: ThyPopover;

        beforeEach(fakeAsync(() => {
            TestBed.configureTestingModule({
                imports: [ThyPopoverModule],
                providers: [provideHttpClient(withXhr()), provideAnimations()]
            }).compileComponents();
        }));

        beforeEach(() => {
            fixture = TestBed.createComponent(ThyTestPickerPlacementComponent);
            fixtureInstance = fixture.componentInstance;
            debugElement = fixture.debugElement;
        });

        beforeEach(inject([OverlayContainer, ThyPopover], (oc: OverlayContainer, _popover: ThyPopover) => {
            overlayContainer = oc;
            popover = _popover;
            overlayContainerElement = oc.getContainerElement();
        }));

        afterEach(() => {
            overlayContainer.ngOnDestroy();
        });

        describe('should get correct default thyPlacement and offset and hasBackdrop', () => {
            it('should get correct default thyPlacement and offset and hasBackdrop', fakeAsync(() => {
                const spy = getPopoverOpenSpy();

                fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
                fixture.detectChanges();
                openPickerByClickTrigger();

                expect(spy).toHaveBeenCalled();
                expect(spy).toHaveBeenCalledWith(DatePopup, {
                    origin: debugElement.nativeElement.childNodes[0],
                    hasBackdrop: true,
                    backdropClass: 'thy-overlay-transparent-backdrop',
                    outsideClosable: true,
                    offset: 4,
                    initialState: {
                        ...getInitState(),
                        defaultPickerValue: null,
                        showShortcut: undefined,
                        timestampPrecision: 'seconds'
                    },
                    placement: 'bottom'
                });
            }));
        });

        describe('should Date Popup Component enablePrevNext', () => {
            it('should Date Popup Component enablePrevNext', fakeAsync(() => {
                const popoverRef = popover.open(DatePopup, {
                    origin: debugElement.nativeElement.childNodes[0],
                    hasBackdrop: true,
                    backdropClass: 'thy-overlay-transparent-backdrop',
                    offset: 4,
                    initialState: {
                        ...getInitState(),
                        defaultPickerValue: null,
                        isRange: true
                    },
                    placement: 'bottom'
                });
                const componentInstance = popoverRef.componentInstance;
                componentInstance.clearFlexibleValue();
                componentInstance.onDayHover(componentInstance.tplInnerPopup);
                componentInstance.setProperty('key', 1);
                expect(componentInstance.enablePrevNext('prev', 'right')).toBe(true);
                expect(componentInstance.enablePrevNext('prev', 'left')).toBe(true);
            }));
        });

        function getPickerTriggerWrapper() {
            const element = debugElement.query(By.directive(ThyPropertyOperation)).nativeElement;
            return element;
        }

        function openPickerByClickTrigger(): void {
            dispatchMouseEvent(getPickerTriggerWrapper(), 'click');
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            tick(500);
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
        }
    });

    function getPopoverOpenSpy() {
        const thyPopover = TestBed.inject(ThyPopover);
        const spy = vi.spyOn(thyPopover, 'open').mockReturnValue(undefined);
        spy.mockReturnValue({
            componentInstance: { valueChange: of(), calendarChange: of(), showTimePickerChange: of(), ngOnChanges: () => {} },
            containerInstance: {
                portalOutlet: {
                    attachedRef: { setInput: () => {} }
                }
            },
            afterOpened: () => of(),
            afterClosed: () => of()
        } as any);

        return spy;
    }

    function getInitState(): {} {
        return {
            isRange: false,
            showWeek: false,
            value: null,
            panelMode: 'date',
            showTime: false,
            mustShowTime: false,
            dateWithTime: DateWithTime.none,
            format: undefined,
            dateRender: undefined,
            disabledDate: undefined,
            placeholder: undefined,
            className: undefined,
            defaultPickerValue: undefined,
            minDate: undefined,
            maxDate: undefined,
            showShortcut: false,
            shortcutPresets: undefined,
            shortcutPosition: 'left',
            flexible: false,
            flexibleDateGranularity: undefined,
            timestampPrecision: undefined
        };
    }
});

@Component({
    template: `
        <thy-property-operation
            thyLabelText="开始时间"
            thyIcon="calendar-check"
            thyDatePicker
            [thyDisabled]="thyDisabled"
            [(ngModel)]="thyValue"
            [thyMinDate]="thyMinDate"
            [thyMaxDate]="thyMaxDate"
            [thyDefaultPickerValue]="thyDefaultPickerValue"
            [thyPlaceholder]="thyPlaceholder"
            [thyPlacement]="thyPlacement"
            [thyPopoverOptions]="popoverOptions"
            [thyShowTime]="thyShowTime"
            [thyTimestampPrecision]="timestampPrecision"
            [thyShowShortcut]="thyShowShortcut"
            (thyDateChange)="thyDateChange($event)"
            (ngModelChange)="thyOnChange($event)"
            [thyShortcutPosition]="thyShortcutPosition"
            [thyShortcutPresets]="thyShortcutPresets"></thy-property-operation>
    `,
    imports: [ThyPropertyOperation, ThyDatePickerDirective, FormsModule]
})
class ThyTestPickerComponent {
    readonly thyDatePickerDirective = viewChild.required<ThyDatePickerDirective>(ThyDatePickerDirective);
    thyPlaceholder!: string;
    thyPanelClassName!: string;
    thyValue!: Date | null;
    thyDefaultPickerValue!: Date | number;
    thyMinDate!: Date | number;
    thyMaxDate!: Date | number;
    thyDateRender!: any;
    thyShowTime: boolean | object = false;
    thyMode!: string;
    thyDisabled!: boolean;
    thyPlacement = 'bottomLeft';
    popoverOptions!: Partial<ThyPopoverConfig>;
    thyShowShortcut!: boolean;
    thyShortcutPosition: ThyShortcutPosition = 'left';
    thyShortcutPresets!: CompatiblePresets;
    timestampPrecision!: 'seconds' | 'milliseconds';
    thyOnChange(_event?: unknown): void {}
    thyOnCalendarChange(): void {}
    thyOpenChange(): void {}
    thyDateChange(_event?: unknown): void {}
    thyOnPanelChange(): void {}

    thyOnOk(): void {}
}

@Component({
    template: `
        <thy-property-operation
            thyLabelText="开始时间"
            [thyShowTime]="thyShowTime"
            thyDatePicker
            [(ngModel)]="thyValue"></thy-property-operation>
    `,
    imports: [ThyPropertyOperation, ThyDatePickerDirective, FormsModule]
})
class ThyTestPickerPlacementComponent {
    thyValue!: Date | null;
    thyShowTime: boolean | object = false;
}

@Component({
    template: `
        <div (click)="testStopPropagation()">
            <thy-property-operation thyLabelText="开始时间" thyDatePicker [thyStopPropagation]="thyStopPropagation">
            </thy-property-operation>
        </div>
    `,
    imports: [ThyPropertyOperation, ThyDatePickerDirective]
})
class ThyTestPickerStopPropagationComponent {
    thyStopPropagation = true;
    testStopPropagation = vi.fn().mockName('opened event spy callback');
}

describe('should get correct default thyStopPropagation', () => {
    let fixture!: ComponentFixture<ThyTestPickerStopPropagationComponent>;
    let fixtureInstance!: ThyTestPickerStopPropagationComponent;
    let debugElement!: DebugElement;

    beforeEach(fakeAsync(() => {
        TestBed.configureTestingModule({
            imports: [ThyPopoverModule],
            providers: [provideHttpClient(withXhr()), provideAnimations()]
        }).compileComponents();
    }));

    beforeEach(() => {
        fixture = TestBed.createComponent(ThyTestPickerStopPropagationComponent);
        fixtureInstance = fixture.componentInstance;
        debugElement = fixture.debugElement.query(By.css('thy-property-operation'));
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
    });

    it('should get correct default thyStopPropagation value', () => {
        debugElement.nativeElement.click();
        expect(fixtureInstance.testStopPropagation).toHaveBeenCalledTimes(0);
    });

    it('should propagation when thyStopPropagation is false', () => {
        fixtureInstance.thyStopPropagation = false;
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        debugElement.nativeElement.click();
        expect(fixtureInstance.testStopPropagation).toHaveBeenCalledTimes(1);
    });
});
