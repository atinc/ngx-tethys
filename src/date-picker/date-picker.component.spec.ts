import { addDays, addWeeks, format, fromUnixTime, isSameDay, startOfDay, startOfWeek } from 'date-fns';
import { dispatchFakeEvent, dispatchKeyboardEvent, dispatchMouseEvent } from 'ngx-tethys/testing';
import { ENTER, ESCAPE } from '@angular/cdk/keycodes';
import { OverlayContainer } from '@angular/cdk/overlay';
import { formatDate, registerLocaleData } from '@angular/common';
import { provideHttpClient, withXhr } from '@angular/common/http';
import zh from '@angular/common/locales/zh';
import { Component, DebugElement, TemplateRef, viewChild, ChangeDetectorRef } from '@angular/core';
import { ComponentFixture, TestBed, fakeAsync, flush, inject, tick } from '@angular/core/testing';
import { FormsModule } from '@angular/forms';
import { By } from '@angular/platform-browser';
import { provideAnimations } from '@angular/platform-browser/animations';
import { TinyDate } from 'ngx-tethys/util';
import { take } from 'rxjs/operators';
import {
    ThyDatePicker,
    THY_DATE_PICKER_CONFIG,
    ThyDatePickerModule,
    DatePopup,
    ThyPicker,
    DateEntry,
    DisabledDateFn
} from 'ngx-tethys/date-picker';

registerLocaleData(zh);

describe('ThyDatePickerComponent', () => {
    let fixture!: ComponentFixture<ThyTestDatePickerComponent>;
    let fixtureInstance!: ThyTestDatePickerComponent;
    let debugElement!: DebugElement;
    let overlayContainer!: OverlayContainer;
    let overlayContainerElement!: HTMLElement;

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

    const weekStartsOn = 0;

    beforeEach(fakeAsync(() => {
        TestBed.configureTestingModule({
            providers: [
                provideHttpClient(withXhr()),
                provideAnimations(),
                {
                    provide: THY_DATE_PICKER_CONFIG,
                    useValue: {
                        showShortcut: true,
                        shortcutDatePresets: shortcutDatePresets,
                        weekStartsOn: weekStartsOn,
                        timestampPrecision: 'seconds'
                    }
                }
            ]
        });

        TestBed.compileComponents();
    }));

    beforeEach(() => {
        fixture = TestBed.createComponent(ThyTestDatePickerComponent);
        fixtureInstance = fixture.componentInstance;
        debugElement = fixture.debugElement;
    });

    beforeEach(inject([OverlayContainer], (oc: OverlayContainer) => {
        overlayContainer = oc;
        overlayContainerElement = oc.getContainerElement();
    }));

    afterEach(() => {
        overlayContainer.ngOnDestroy();
    });

    describe('date picker global config testing', () => {
        beforeEach(() => (fixtureInstance.useSuite = 1));

        it('show should global config shortcut', fakeAsync(() => {
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            openPickerByClickTrigger();
            const shortcutItems = getShortcutItems();
            const datePresets = shortcutDatePresets();
            shortcutItems.forEach((shortcut, index) => {
                expect(shortcut.innerHTML.trim()).toBe(datePresets[index].title);
            });
        }));

        it('show should global config weekStartsOn', fakeAsync(() => {
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            openPickerByClickTrigger();
            const cell = getFirstHederCell();
            const dateText = formatDate(startOfWeek(new Date(), { weekStartsOn: weekStartsOn }), 'EEEEE', 'zh-Hans');
            expect(cell.textContent.trim()).toBe(dateText);
        }));

        it('should disable shortcut item whose preset value is less than thyMinDate', fakeAsync(() => {
            fixtureInstance.thyMinDate = new Date(startOfDay(addDays(new Date(), 1)).getTime());
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            openPickerByClickTrigger();

            const shortcutItems = getShortcutItems();
            dispatchMouseEvent(shortcutItems[0], 'click');
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            tick(500);

            const todayItem = shortcutItems[0];
            expect(todayItem.classList.contains('disabled')).toBe(true);

            const input = getPickerTrigger();
            expect(input.value.trim()).toBe('');
        }));

        it('show not disable shortcut item whose preset value is less than thyMaxDate', fakeAsync(() => {
            fixtureInstance.thyMaxDate = new Date(startOfWeek(addWeeks(new Date(), 2), { weekStartsOn: 1 }).getTime());
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            openPickerByClickTrigger();

            const shortcutItems = getShortcutItems();
            dispatchMouseEvent(shortcutItems[1], 'click');
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            tick(500);

            const nextWeekItem = shortcutItems[1];
            expect(nextWeekItem.classList.contains('disabled')).toBe(false);

            const input = getPickerTrigger();
            const datePresets = shortcutDatePresets();
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            tick(500);
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            expect(input.value).toBe(format(datePresets[1].value, 'yyyy-MM-dd'));
        }));

        it('should return if value of shortcutPresets is null', fakeAsync(() => {
            fixtureInstance.thyMinDate = new Date(startOfDay(addDays(new Date(), -2)).getTime());
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            openPickerByClickTrigger();

            const datePopupComponent = fixture.debugElement.query(By.directive(DatePopup)).componentInstance;
            datePopupComponent.shortcutSetValue({ value: null });

            const input = getPickerTrigger();
            expect(input.value.trim()).toBe('');
        }));

        it('should selected cell value when show time picker shortcutPresets click', fakeAsync(() => {
            const value = `2018-11-11 07:31`;
            fixtureInstance.thyValue = new Date(value);
            fixtureInstance.thyShowTime = true;
            const shortcutTime = `2023-03-18 07:31`;
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();

            openPickerByClickTrigger();
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            tick(500);

            const datePopupComponent = fixture.debugElement.query(By.directive(DatePopup)).componentInstance;
            datePopupComponent.shortcutSetValue({ value: shortcutTime });

            const input = getPickerTrigger();
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            tick(500);
            expect(input.value).toContain(value);
            expect(getSelectedDayCell().textContent.trim()).toBe('18');
        }));

        it('should not reset the selected time when shortcut select date', fakeAsync(() => {
            const selectedTime = `11:22`;
            fixtureInstance.thyValue = new Date(`2018-11-11 ${selectedTime}`);
            fixtureInstance.thyShowTime = true;
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();

            openPickerByClickTrigger();
            const shortcutItems = getShortcutItems();
            dispatchMouseEvent(shortcutItems[0], 'click');
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            tick(500);

            const input = getPickerTrigger();
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            tick(500);
            expect(input.value).toContain(selectedTime);
        }));

        it('should get the correct preset value when time passes', fakeAsync(() => {
            const currentDate = new Date('2023-07-01');
            // fakeAsync replaces Date with Zone's FakeDate, so vi.setSystemTime alone does not
            // change the clock that tick() advances.
            const fakeAsyncZone = Zone.current.get('FakeAsyncTestZoneSpec') as {
                setFakeBaseSystemTime(time: number): void;
            };
            fakeAsyncZone.setFakeBaseSystemTime(currentDate.getTime());
            assertPresets('2023-07-01');

            tick(24 * 60 * 60 * 1000);
            assertPresets('2023-07-02');

            tick(2 * 24 * 60 * 60 * 1000);
            assertPresets('2023-07-04');
        }));

        function assertPresets(expectedValue: string) {
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            openPickerByClickTrigger();

            const shortcutItems = getShortcutItems();
            const todayItem = shortcutItems[0];
            dispatchMouseEvent(todayItem, 'click');
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            tick(500);

            const input = getPickerTrigger();
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            tick(500);
            expect(input.value).toBe(expectedValue);
        }
    });

    describe('general api testing', () => {
        beforeEach(() => (fixtureInstance.useSuite = 1));

        it('should open by click and close by click at outside', fakeAsync(() => {
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            dispatchMouseEvent(getPickerTriggerWrapper(), 'click');
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            tick(500);
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            expect(getPickerContainer()).not.toBeNull();

            dispatchMouseEvent(queryFromOverlay('.cdk-overlay-backdrop'), 'click');
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            tick(500);
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            expect(getPickerContainer()).toBeNull();
        }));

        it('should focus on the trigger after a click outside', fakeAsync(() => {
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            openPickerByClickTrigger();

            dispatchMouseEvent(queryFromOverlay('.cdk-overlay-backdrop'), 'click');
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            tick(500);
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            expect(document.activeElement).toEqual(getPickerTrigger());
        }));

        it('should call onFocus methods when focus', fakeAsync(() => {
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            const focusSpy = vi.spyOn(fixture.componentInstance.datePicker(), 'onFocus');
            const dataPickerElement = fixture.debugElement.query(By.directive(ThyDatePicker)).nativeElement;
            dispatchFakeEvent(dataPickerElement, 'focus');
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            flush();
            expect(focusSpy).toHaveBeenCalled();
        }));

        it('should call onBlur methods when blur', fakeAsync(() => {
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            const blurSpy = vi.spyOn(fixture.componentInstance.datePicker(), 'onBlur');
            const datePickerElement = fixture.debugElement.query(By.directive(ThyDatePicker)).nativeElement;
            dispatchFakeEvent(datePickerElement, 'blur');
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            flush();
            expect(blurSpy).toHaveBeenCalled();
        }));

        it('should call blur and not call onTouchFn when blur', fakeAsync(() => {
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();

            const blurSpy = vi.spyOn(fixture.componentInstance.datePicker() as any, 'onTouchedFn').mockReturnValue(undefined);
            const trigger = fixture.debugElement.query(By.css('input')).nativeElement;
            fixture.componentInstance.datePicker().onBlur({ relatedTarget: trigger } as FocusEvent);

            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            flush();
            expect(blurSpy).not.toHaveBeenCalled();
        }));

        it('should be openable after closed by "Escape" key', fakeAsync(() => {
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            dispatchMouseEvent(getPickerTriggerWrapper(), 'click');
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            tick(500);
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            expect(getPickerContainer()).not.toBeNull();

            dispatchKeyboardEvent(document.body, 'keydown', ESCAPE);
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            tick(500);
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            expect(getPickerContainer()).toBeNull();

            dispatchMouseEvent(getPickerTriggerWrapper(), 'click');
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            tick(500);
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            expect(getPickerContainer()).not.toBeNull();
        }));

        it('should support thyAllowClear and work properly', fakeAsync(() => {
            const clearBtnSelector = By.css('thy-picker .thy-calendar-picker-clear .thy-icon');
            const initial = (fixtureInstance.thyValue = new Date());
            fixtureInstance.thyAllowClear = false;
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            expect(debugElement.query(clearBtnSelector)).toBeFalsy();

            fixtureInstance.thyAllowClear = true;
            tick(500);
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            expect(fixtureInstance.thyValue).toBe(initial);
            expect(debugElement.query(clearBtnSelector)).toBeDefined();

            const thyOnChange = vi.spyOn(fixtureInstance, 'thyOnChange').mockReturnValue(undefined);
            debugElement.query(clearBtnSelector).nativeElement.click();
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            tick(500);
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            expect(fixtureInstance.thyValue).toBe(initial);
            expect(thyOnChange).toHaveBeenCalledWith(null);
            expect(debugElement.query(clearBtnSelector)).toBeFalsy();
        }));

        it('should support thyAutoFocus', () => {
            fixtureInstance.thyAutoFocus = true;
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            expect(getPickerTrigger() === document.activeElement).toBeTruthy();
        });

        it('should support thyDisabled', fakeAsync(() => {
            fixtureInstance.thyAllowClear = true;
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

        it('should make an open calendar panel inert when the picker is disabled', fakeAsync(() => {
            fixture.detectChanges();
            openPickerByClickTrigger();
            fixture.detectChanges();
            const panel = getPickerContainer();
            expect(panel.closest('[inert]')).toBeNull();

            fixtureInstance.thyDisabled = true;
            fixture.detectChanges();
            expect(getPickerContainer()).toBe(panel);
            expect(panel.closest('[inert]')).not.toBeNull();

            fixtureInstance.thyDisabled = false;
            fixture.detectChanges();
            expect(panel.closest('[inert]')).toBeNull();
        }));

        it('should support thyDisabledDate', fakeAsync(() => {
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            const compareDate = new Date('2018-11-15 00:00:00');
            fixtureInstance.thyValue = new Date('2018-11-11 12:12:12');
            fixtureInstance.thyDisabledDate = (current: Date) => isSameDay(current, compareDate);
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            dispatchMouseEvent(getPickerTriggerWrapper(), 'click');
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            tick(500);
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            flush();
            const disabledCell = queryFromOverlay('tbody.thy-calendar-tbody td.thy-calendar-disabled-cell');
            expect(disabledCell.textContent.trim()).toBe('15');
        }));

        it('should support thyPlaceholder', () => {
            const featureKey = (fixtureInstance.thyPlaceholder = 'TEST_PLACEHOLDER');
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            expect(getPickerTrigger().getAttribute('placeholder')).toBe(featureKey);
        });

        it('should support thySize', () => {
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            expect(getPickerTrigger().classList.contains('form-control-lg')).not.toBeTruthy();
            fixtureInstance.thySize = 'lg';
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            expect(getPickerTrigger().classList.contains('form-control-lg')).toBeTruthy();
        });

        it('should use outline appearance by default', () => {
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            expect(getPickerTrigger().classList.contains('form-control-subtle')).toBe(false);
            expect(getPickerTrigger().classList.contains('form-control-ghost')).toBe(false);
        });

        it('should add form-control-subtle when thyAppearance is subtle', () => {
            fixtureInstance.thyAppearance = 'subtle';
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            expect(getPickerTrigger().classList.contains('form-control-subtle')).toBe(true);
            expect(getPickerTrigger().classList.contains('form-control-ghost')).toBe(false);
        });

        it('should add form-control-fill when thyAppearance is fill', () => {
            fixtureInstance.thyAppearance = 'fill';
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            expect(getPickerTrigger().classList.contains('form-control-fill')).toBe(true);
            expect(getPickerTrigger().classList.contains('form-control-subtle')).toBe(false);
            expect(getPickerTrigger().classList.contains('form-control-ghost')).toBe(false);
        });

        it('should add form-control-ghost when thyAppearance is ghost', () => {
            fixtureInstance.thyAppearance = 'ghost';
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            expect(getPickerTrigger().classList.contains('form-control-ghost')).toBe(true);
            expect(getPickerTrigger().classList.contains('form-control-subtle')).toBe(false);
        });

        it('should support thySuffixIcon', () => {
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            expect(getPickerTriggerWrapper().querySelector('.thy-icon-angry')).toBeNull();
            fixtureInstance.thySuffixIcon = 'angry';
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            expect(getPickerTriggerWrapper().querySelector('.thy-icon-angry')).toBeTruthy();
        });

        it('should support thyReadonly', fakeAsync(() => {
            fixtureInstance.thyReadonly = true;
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            expect(getPickerTrigger().readOnly).toBe(true);

            fixtureInstance.thyReadonly = false;
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            flush();
            expect(getPickerTrigger().readOnly).toBe(false);
        }));

        it('should support thyFormat', fakeAsync(() => {
            fixtureInstance.thyFormat = 'dd.MM.yyyy';
            fixtureInstance.thyValue = new Date('2020-03-04');
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            take(500);
            flush();
            openPickerByClickTrigger();
            const input = getPickerTrigger();
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            take(500);
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            expect(input.value).toBe('04.03.2020');
        }));

        it('should support thyHasBackdrop to be true', fakeAsync(() => {
            fixtureInstance.hasBackdrop = true;
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            dispatchMouseEvent(getPickerTriggerWrapper(), 'click');
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            tick(500);
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            expect(getPickerContainer()).not.toBeNull();
            expect(queryFromOverlay('.cdk-overlay-backdrop')).toBeTruthy();

            dispatchMouseEvent(queryFromOverlay('.cdk-overlay-backdrop'), 'click');
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            tick(500);
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            expect(getPickerContainer()).toBeNull();
        }));

        it('should support thyHasBackdrop to be false and outside closable', fakeAsync(() => {
            fixtureInstance.hasBackdrop = false;
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            dispatchMouseEvent(getPickerTriggerWrapper(), 'click');
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            tick(500);
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            expect(queryFromOverlay('.cdk-overlay-backdrop')).toBeFalsy();

            dispatchMouseEvent(document, 'click');
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            tick(500);
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            expect(getPickerContainer()).toBeNull();
        }));

        it('should support thyOpenChange', () => {
            const thyOpenChange = vi.spyOn(fixtureInstance, 'thyOpenChange').mockReturnValue(undefined);
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            dispatchMouseEvent(getPickerTriggerWrapper(), 'click');
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            expect(thyOpenChange).toHaveBeenCalledWith(true);

            dispatchMouseEvent(queryFromOverlay('.cdk-overlay-backdrop'), 'click');
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            expect(thyOpenChange).toHaveBeenCalledWith(false);
            expect(thyOpenChange).toHaveBeenCalledTimes(2);
        });

        it('should not emit thyOpenChange when thyOpen is false and input is clicked', () => {
            const thyOpenChange = vi.spyOn(fixtureInstance, 'thyOpenChange').mockReturnValue(undefined);
            fixtureInstance.useSuite = 2;
            fixtureInstance.thyOpen = false;

            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            dispatchMouseEvent(getPickerTriggerWrapper(), 'click');
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();

            expect(thyOpenChange).not.toHaveBeenCalledWith(true);
        });

        it('should support thyValue', fakeAsync(() => {
            fixtureInstance.thyValue = new Date('2018-11-11');
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            dispatchMouseEvent(getPickerTriggerWrapper(), 'click');
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            tick(500);
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            flush();
            expect(getSelectedDayCell().textContent.trim()).toBe('11');
        }));

        it('should support thyDefaultPickerValue', fakeAsync(() => {
            fixtureInstance.thyDefaultPickerValue = new Date('2021-10-10');
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            openPickerByClickTrigger();
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            tick(500);
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            expect(getSelectedDayCell().textContent.trim()).toBe('10');
            expect(queryFromOverlay('.thy-calendar-year-btn').textContent.includes('2021')).toBeTruthy();
            expect(queryFromOverlay('.thy-calendar-month-btn').textContent.includes('10')).toBeTruthy();
        }));

        it('should support thyOnChange', fakeAsync(() => {
            fixtureInstance.thyValue = new Date('2018-11-11');
            const thyOnChange = vi.spyOn(fixtureInstance, 'thyOnChange').mockReturnValue(undefined);
            const thyOnCalendarChange = vi.spyOn(fixtureInstance, 'thyOnCalendarChange').mockReturnValue(undefined);
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            dispatchMouseEvent(getPickerTriggerWrapper(), 'click');
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            tick(500);
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();

            const cell = getFirstCell(); // Use the first cell
            const cellText = cell.textContent.trim();
            dispatchMouseEvent(cell, 'click');
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            tick(500);
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            expect(thyOnChange).toHaveBeenCalled();
            expect(thyOnCalendarChange).not.toHaveBeenCalled();
            const result = (vi.mocked(thyOnChange).mock.calls[0] as number[])[0];
            expect(fromUnixTime(result).getDate()).toBe(+cellText);
        }));

        it('should support clear', fakeAsync(() => {
            fixtureInstance.thyValue = new Date('2018-11-11');
            fixtureInstance.thyShowTime = true;
            const thyOnChange = vi.spyOn(fixtureInstance, 'thyOnChange').mockReturnValue(undefined);
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            dispatchMouseEvent(getPickerTriggerWrapper(), 'click');
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            tick(500);
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            dispatchMouseEvent(getClearButton(), 'click');
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            tick(500);
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            expect(thyOnChange).toHaveBeenCalledTimes(1);
            expect(getPickerTriggerWrapper().textContent.trim()).toBe('');
        }));

        it('should support clear by thyMustShowTime is true', fakeAsync(() => {
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            tick(500);
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();

            fixtureInstance.thyValue = new Date('2018-11-11');
            const thyOnChange = vi.spyOn(fixtureInstance, 'thyOnChange').mockReturnValue(undefined);
            fixtureInstance.thyShowTime = true;
            fixtureInstance.datePicker().setTimePickerState(true);
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            dispatchMouseEvent(getPickerTriggerWrapper(), 'click');
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            tick(500);
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            dispatchMouseEvent(getClearButton(), 'click');
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            tick(500);
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            expect(thyOnChange).toHaveBeenCalledTimes(1);
            expect(getPickerTriggerWrapper().textContent.trim()).toBe('');
        }));

        it('should support thyDateChange', fakeAsync(() => {
            const thyDateChange = vi.spyOn(fixtureInstance, 'thyDateChange').mockReturnValue(undefined);
            const datePresets = shortcutDatePresets();
            const dateValue = new TinyDate(datePresets[0].value).getUnixTime();
            const triggerPreset = Object.assign(datePresets[0], { value: dateValue, disabled: false });
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            openPickerByClickTrigger();
            const shortcutItems = getShortcutItems();
            const now = new TinyDate(new Date());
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

        it('should support thyDateChange without triggerPreset when manual', fakeAsync(() => {
            fixtureInstance.thyValue = new Date('2018-11-11');
            const thyDateChange = vi.spyOn(fixtureInstance, 'thyDateChange').mockReturnValue(undefined);
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            openPickerByClickTrigger();
            const cell = getFirstCell();
            const cellText = cell.textContent.trim();
            dispatchMouseEvent(cell, 'click');
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            tick(500);
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            expect(thyDateChange).toHaveBeenCalled();
            const result = (vi.mocked(thyDateChange).mock.calls[0] as any[])[0];

            expect(result.value instanceof TinyDate).toBe(true);
            expect(result.value.getDate()).toBe(+cellText);
            expect(result.triggerPreset).toBeUndefined();
        }));

        it('should support thyTimestampPrecision to milliseconds', fakeAsync(() => {
            const thyDateChange = vi.spyOn(fixtureInstance, 'thyDateChange').mockReturnValue(undefined);
            fixtureInstance.thyTimestampPrecision = 'milliseconds';
            const datePresets = shortcutDatePresets();
            const triggerPreset = Object.assign(datePresets[0], { value: new TinyDate(datePresets[0].value).getTime(), disabled: false });
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            openPickerByClickTrigger();
            const shortcutItems = getShortcutItems();
            const now = new TinyDate(new Date());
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

        it('should support thyTimeZone', fakeAsync(() => {
            fixtureInstance.thyValue = new Date('2023-11-11T12:00:00Z');
            fixtureInstance.thyShowTime = true;
            fixtureInstance.thyTimeZone = 'Asia/Shanghai';
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            tick(500);
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            expect(getPickerTrigger().value).toBe('2023-11-11 20:00');

            fixtureInstance.thyTimeZone = 'America/New_York';
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            tick(500);
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            expect(getPickerTrigger().value).toBe('2023-11-11 07:00');

            fixtureInstance.thyTimeZone = 'Europe/London';
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            tick(500);
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            expect(getPickerTrigger().value).toBe('2023-11-11 12:00');
        }));
    });

    describe('panel switch and move forward/afterward', () => {
        beforeEach(() => (fixtureInstance.useSuite = 1));

        it('should support date panel changes', fakeAsync(() => {
            fixtureInstance.thyValue = new Date('2018-11-11');
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            tick(500);
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            openPickerByClickTrigger();
            // Click previous year button
            dispatchMouseEvent(queryFromOverlay('.thy-calendar-prev-year-btn'), 'click');
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            tick(500);
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            expect(queryFromOverlay('.thy-calendar-year-btn').textContent.indexOf('2017') > -1).toBeTruthy();
            // Click next year button * 2
            dispatchMouseEvent(queryFromOverlay('.thy-calendar-next-year-btn'), 'click');
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            tick(500);
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            dispatchMouseEvent(queryFromOverlay('.thy-calendar-next-year-btn'), 'click');
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            tick(500);
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            expect(queryFromOverlay('.thy-calendar-year-btn').textContent.indexOf('2019') > -1).toBeTruthy();
            // Click previous month button
            dispatchMouseEvent(queryFromOverlay('.thy-calendar-prev-month-btn'), 'click');
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            tick(500);
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            expect(queryFromOverlay('.thy-calendar-month-btn').textContent.indexOf('10') > -1).toBeTruthy();
            // Click next month button * 2
            dispatchMouseEvent(queryFromOverlay('.thy-calendar-next-month-btn'), 'click');
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            tick(500);
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            dispatchMouseEvent(queryFromOverlay('.thy-calendar-next-month-btn'), 'click');
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            tick(500);
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            expect(queryFromOverlay('.thy-calendar-month-btn').textContent.indexOf('12') > -1).toBeTruthy();
        }));

        it('should set correct cell selected', fakeAsync(() => {
            fixtureInstance.thyValue = new Date('2018-11-11');
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            tick(500);
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            openPickerByClickTrigger();
            expect(getSelectedDayCell().textContent.trim()).toBe('11');
            dispatchMouseEvent(queryFromOverlay('.thy-calendar-next-month-btn'), 'click');
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            tick(500);
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            expect(getSelectedDayCell()).toBeNull();
            dispatchMouseEvent(queryFromOverlay('.thy-calendar-prev-month-btn'), 'click');
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            tick(500);
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            expect(getSelectedDayCell().textContent.trim()).toBe('11');
        }));

        it('should support month panel changes', fakeAsync(() => {
            fixtureInstance.thyValue = new Date('2018-11-11');
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            tick(500);
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            openPickerByClickTrigger();
            // Click month select to show month panel
            dispatchMouseEvent(queryFromOverlay('.thy-calendar-header .thy-calendar-month-btn'), 'click');
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            tick(500);
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            expect(queryFromOverlay('.thy-calendar .thy-calendar-month')).toBeDefined();
            expect(queryFromOverlay('.thy-calendar-my-select').textContent.indexOf('2018') > -1).toBeTruthy();
            // Goto previous year
            dispatchMouseEvent(queryFromOverlay('.thy-calendar-prev-year-btn'), 'click');
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            tick(500);
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            expect(queryFromOverlay('.thy-calendar-my-select').textContent.indexOf('2017') > -1).toBeTruthy();
            // Goto next year
            dispatchMouseEvent(queryFromOverlay('.thy-calendar-next-year-btn'), 'click');
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            tick(500);
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            expect(queryFromOverlay('.thy-calendar-my-select').textContent.indexOf('2018') > -1).toBeTruthy();
            // Click to choose a year to change panel
            dispatchMouseEvent(queryFromOverlay('.thy-calendar-month-panel-selected-cell'), 'click');
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            tick(500);
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            expect(queryFromOverlay('.thy-calendar .thy-calendar-month')).toBeFalsy();
        }));

        it('should support year panel changes', fakeAsync(() => {
            fixtureInstance.thyValue = new Date('2018-11-11');
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            tick(500);
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            openPickerByClickTrigger();
            // Click year select to show year panel
            dispatchMouseEvent(queryFromOverlay('.thy-calendar .thy-calendar-year-btn'), 'click');
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            tick(500);
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            expect(queryFromOverlay('.thy-calendar .thy-calendar-year')).toBeDefined();
            expect(queryFromOverlay('.thy-calendar-year-btn').textContent.indexOf('2010') > -1).toBeTruthy();
            expect(queryFromOverlay('.thy-calendar-year-btn').textContent.indexOf('2019') > -1).toBeTruthy();

            // Goto previous decade
            dispatchMouseEvent(queryFromOverlay('.thy-calendar-prev-year-btn'), 'click');
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            tick(500);
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            expect(queryFromOverlay('.thy-calendar-year-btn').textContent.indexOf('2000') > -1).toBeTruthy();
            expect(queryFromOverlay('.thy-calendar-year-btn').textContent.indexOf('2009') > -1).toBeTruthy();
            // Goto next decade * 2
            dispatchMouseEvent(queryFromOverlay('.thy-calendar-next-year-btn'), 'click');
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            tick(500);
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            dispatchMouseEvent(queryFromOverlay('.thy-calendar-next-year-btn'), 'click');
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            tick(500);
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            expect(queryFromOverlay('.thy-calendar-year-btn').textContent.indexOf('2020') > -1).toBeTruthy();
            expect(queryFromOverlay('.thy-calendar-year-btn').textContent.indexOf('2029') > -1).toBeTruthy();
            // Click to choose a year to change panel
            dispatchMouseEvent(queryFromOverlay('td.thy-calendar-year-panel-cell'), 'click');
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            tick(500);
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            expect(queryFromOverlay('.thy-calendar .thy-calendar-year')).toBeFalsy();
        }));

        it('should make year selectable when the year only partially exceeds the max date', fakeAsync(() => {
            // 激活日期 2026-11-10，maxDate 2027-11-03
            // 2027 年内仍有可选日期（2027-01-01 ~ 2027-11-03），因此 2027 年应可选，2028 年不可选
            fixtureInstance.thyValue = new Date('2026-11-10');
            fixtureInstance.thyMaxDate = new Date('2027-11-03 23:59:59');
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            openPickerByClickTrigger();
            dispatchMouseEvent(queryFromOverlay('.thy-calendar .thy-calendar-year-btn'), 'click');
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            tick(500);
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();

            const year2027Cell = getYearPanelCell(2027);
            expect(year2027Cell.classList.contains('thy-calendar-year-panel-cell-disabled')).toBe(false);
            const year2028Cell = getYearPanelCell(2028);
            expect(year2028Cell.classList.contains('thy-calendar-year-panel-cell-disabled')).toBe(true);

            dispatchMouseEvent(year2027Cell, 'click');
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            tick(500);
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            // 选中后回到日期面板，年份切换到 2027
            expect(queryFromOverlay('.thy-calendar .thy-calendar-year')).toBeFalsy();
            expect(queryFromOverlay('.thy-calendar-year-btn').textContent).toContain('2027');
        }));
    });

    describe('specified date picker testing', () => {
        beforeEach(() => (fixtureInstance.useSuite = 1));

        it('should use format rule yyyy-MM-dd when with_time is 0', fakeAsync(() => {
            const date = 1587629556;
            const initial = { date, with_time: 0 } as DateEntry;
            fixtureInstance.thyValue = initial;
            flush();
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            const thyOnChange = vi.spyOn(fixtureInstance, 'thyOnChange').mockReturnValue(undefined);
            openPickerByClickTrigger();
            dispatchMouseEvent(getSelectedDayCell(), 'click');
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            tick(500);
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            expect(getPickerTrigger().value).toBe(format(new Date(date * 1000), 'yyyy-MM-dd'));
            expect(thyOnChange).toHaveBeenCalledWith({ date: new TinyDate(date * 1000).startOfDay().getUnixTime(), with_time: 0 });
        }));

        it('should show hours and minutes when thyShowTime is true and date is selected without setting time', fakeAsync(() => {
            const date = 1587629556;
            const initial = { date, with_time: 0 } as DateEntry;
            fixtureInstance.thyValue = initial;
            fixtureInstance.thyShowTime = true;
            flush();
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            openPickerByClickTrigger();
            dispatchMouseEvent(getSelectedDayCell(), 'click');
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            tick(500);
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            expect(getPickerTrigger().value).toBe(format(new TinyDate(date * 1000).startOfDay().nativeDate, 'yyyy-MM-dd HH:mm'));
        }));

        it('should use format rule yyyy-MM-dd HH:mm when with_time is 1', fakeAsync(() => {
            const initial = { date: 1587629556, with_time: 1 } as DateEntry;
            fixtureInstance.thyValue = initial;
            fixtureInstance.thyShowTime = true;
            flush();
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            openPickerByClickTrigger();
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            tick(500);
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            expect(getPickerTrigger().value).toBe(format(new Date(1587629556000), 'yyyy-MM-dd HH:mm'));
        }));

        it('should use format rule yyyy-MM-dd HH:mm:ss when with_time is 2', fakeAsync(() => {
            const initial = { date: 1587629556, with_time: 2 } as DateEntry;
            fixtureInstance.thyValue = initial;
            fixtureInstance.thyShowTime = true;
            flush();
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            openPickerByClickTrigger();
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            tick(500);
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            expect(getPickerTrigger().value).toBe(format(new Date(1587629556000), 'yyyy-MM-dd HH:mm:ss'));
        }));

        it('should keep typed seconds when an invalid month is rolled back', fakeAsync(() => {
            const date = 1587629556;
            fixtureInstance.thyValue = { date, with_time: 0 } as DateEntry;
            fixtureInstance.thyShowTime = true;
            flush();
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            openPickerByClickTrigger();
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            tick(500);
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();

            const minuteText = format(new TinyDate(date * 1000).startOfDay().nativeDate, 'yyyy-MM-dd HH:mm');
            expect(getPickerTrigger().value).toBe(minuteText);
            const thyOnChange = vi.spyOn(fixtureInstance, 'thyOnChange').mockReturnValue(undefined);
            commitPickerInput(`${minuteText.replace(/-(\d{2})-/, '-13-')}:30`);

            const expectedText = `${minuteText}:30`;
            expect(getPickerTrigger().value).toBe(expectedText);
            expect(thyOnChange).toHaveBeenCalledWith({
                date: new TinyDate(expectedText).getUnixTime(),
                with_time: 2
            });
        }));

        it('should roll illegal time text back to the previous time', fakeAsync(() => {
            const date = 1587629556;
            fixtureInstance.thyValue = { date, with_time: 2 } as DateEntry;
            fixtureInstance.thyShowTime = true;
            flush();
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            openPickerByClickTrigger();
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            tick(500);
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            const shown = getPickerTrigger().value;
            expect(shown).toBe(format(new Date(date * 1000), 'yyyy-MM-dd HH:mm:ss'));

            const thyOnChange = vi.spyOn(fixtureInstance, 'thyOnChange').mockReturnValue(undefined);
            const datePart = shown.slice(0, 10);
            commitPickerInput(`${datePart} 11:00x`);

            expect(getPickerTrigger().value).toBe(shown);
            expect(thyOnChange).toHaveBeenCalledWith({
                date: new TinyDate(shown).getUnixTime(),
                with_time: 2
            });
        }));

        it('should roll back only the illegal hour, minute, or second in the date input', fakeAsync(() => {
            const date = 1587629556;
            fixtureInstance.thyValue = { date, with_time: 2 } as DateEntry;
            fixtureInstance.thyShowTime = true;
            flush();
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            openPickerByClickTrigger();
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            tick(500);
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            const shown = getPickerTrigger().value;
            const [datePart, timePart] = shown.split(' ');
            const [, minutes, seconds] = timePart.split(':');
            vi.spyOn(fixtureInstance, 'thyOnChange').mockReturnValue(undefined);

            commitPickerInput(`${datePart} 15:${minutes}:99`);
            expect(getPickerTrigger().value).toBe(`${datePart} 15:${minutes}:${seconds}`);

            commitPickerInput(`${datePart} 15:99:40`);
            expect(getPickerTrigger().value).toBe(`${datePart} 15:${minutes}:40`);

            commitPickerInput(`${datePart} 25:22:40`);
            expect(getPickerTrigger().value).toBe(`${datePart} 15:22:40`);

            commitPickerInput(`${datePart} 23:59:59`);
            expect(getPickerTrigger().value).toBe(`${datePart} 23:59:59`);

            commitPickerInput(`${datePart} 24:59:59`);
            expect(getPickerTrigger().value).toBe(`${datePart} 23:59:59`);

            commitPickerInput(`${datePart} 23:60:59`);
            expect(getPickerTrigger().value).toBe(`${datePart} 23:59:59`);

            commitPickerInput(`${datePart} 23:59:60`);
            expect(getPickerTrigger().value).toBe(`${datePart} 23:59:59`);
        }));

        it('should commit a valid custom format when show time is enabled', fakeAsync(() => {
            const formatValue = 'yyyy年MM月dd日 HH:mm';
            const date = 1587629556;
            fixtureInstance.thyFormat = formatValue;
            fixtureInstance.thyValue = { date, with_time: 1 } as DateEntry;
            fixtureInstance.thyShowTime = true;
            flush();
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            openPickerByClickTrigger();
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            tick(500);
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();

            const shown = getPickerTrigger().value;
            expect(shown).toBe(new TinyDate(date * 1000).format(formatValue));
            const thyOnChange = vi.spyOn(fixtureInstance, 'thyOnChange').mockReturnValue(undefined);
            const next = shown.replace(/\d{2}:\d{2}$/, '11:00');
            commitPickerInput(next);

            expect(getPickerTrigger().value).toBe(next);
            expect(thyOnChange).toHaveBeenCalledWith({
                date: new TinyDate(next).getUnixTime(),
                with_time: 1
            });
        }));

        it('should use format rule yyyy年MM月dd日 HH:mm when initial value is empty', fakeAsync(() => {
            const formatValue = 'yyyy年MM月dd日 HH:mm';
            const changeValue = 1587629556;
            fixtureInstance.thyValue = null;
            fixtureInstance.thyFormat = formatValue;
            flush();
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            tick(500);
            fixtureInstance.thyValue = changeValue;
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            openPickerByClickTrigger();
            fixtureInstance.thyValue = changeValue;
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            tick(500);
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            expect(getPickerTrigger().value).toBe(new TinyDate(changeValue * 1000).startOfDay().format(formatValue));
        }));

        it('should emit value type is same with incoming value type', fakeAsync(() => {
            const initial = 1587629556;
            fixtureInstance.thyValue = initial;
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            flush();
            openPickerByClickTrigger();

            const thyOnChange = vi.spyOn(fixtureInstance, 'thyOnChange').mockReturnValue(undefined);
            dispatchMouseEvent(getSelectedDayCell(), 'click');
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            tick(500);
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            expect(thyOnChange).toHaveBeenCalledWith(new TinyDate(initial * 1000).startOfDay().getUnixTime());
        }));

        it('should support thyDateRender', fakeAsync(() => {
            fixtureInstance.thyDateRender = fixtureInstance.tplDateRender();
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            dispatchMouseEvent(getPickerTriggerWrapper(), 'click');
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            tick(500);
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            flush();
            expect(queryFromOverlay('.test-first-day').textContent.trim()).toBe('1');
        }));

        it('should support thyDateRender with typeof function', fakeAsync(() => {
            const featureKey = 'TEST_FIRST_DAY';
            fixtureInstance.thyDateRender = (d: Date) => (d.getDate() === 1 ? featureKey : d.getDate());
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            dispatchMouseEvent(getPickerTriggerWrapper(), 'click');
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            tick(500);
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            flush();
            expect(overlayContainerElement.textContent.indexOf(featureKey) > -1).toBeTruthy();
        }));

        it('should support thyShowTime', fakeAsync(() => {
            fixtureInstance.thyValue = new Date('2018-11-11 11:22:33');
            fixtureInstance.thyShowTime = true;
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            openPickerByClickTrigger();
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            tick(500);
            expect(queryFromOverlay('.time-picker-section')).toBeDefined();
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            tick(500);
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            expect(getTimePickerWrap()).toBeDefined();
            expect((queryFromOverlay('.time-picker-wrap input.thy-time-picker-field') as HTMLInputElement).value).toBe('11');
        }));

        it('should keep other fields when panel seconds change, and block confirm after an illegal value', fakeAsync(() => {
            const initial = new Date('2018-11-11 11:22:00');
            fixtureInstance.thyValue = { date: new TinyDate(initial).getUnixTime(), with_time: 1 } as DateEntry;
            fixtureInstance.thyShowTime = true;
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            flush();
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            openPickerByClickTrigger();
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            tick(500);
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();

            const timeFields = () =>
                overlayContainerElement.querySelectorAll('calendar-footer .thy-time-picker-field') as NodeListOf<HTMLInputElement>;
            const thyOnChange = vi.spyOn(fixtureInstance, 'thyOnChange').mockReturnValue(undefined);
            timeFields()[2].value = '30';
            dispatchFakeEvent(timeFields()[2], 'change');
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            flush();
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            expect(timeFields()[0].value).toBe('11');
            expect(timeFields()[1].value).toBe('22');
            expect(timeFields()[2].value).toBe('30');

            timeFields()[2].value = '99';
            dispatchFakeEvent(timeFields()[2], 'change');
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            expect(timeFields()[1].value).toBe('22');
            expect(timeFields()[2].value).toBe('30');
            expect(timeFields()[2].classList.contains('is-invalid')).toBe(true);

            dispatchMouseEvent(queryFromOverlay('.time-picker-btn-wrap > .time-picker-ok-btn')!, 'click');
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            expect(thyOnChange).not.toHaveBeenCalled();

            flush();
            timeFields()[2].value = '45';
            dispatchFakeEvent(timeFields()[2], 'change');
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            flush();
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            expect(timeFields()[2].classList.contains('is-invalid')).toBe(false);

            dispatchMouseEvent(queryFromOverlay('.time-picker-btn-wrap > .time-picker-ok-btn')!, 'click');
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            flush();
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            const result = (vi.mocked(thyOnChange).mock.lastCall as any[])[0] as {
                date: number;
                with_time: number;
            };
            const saved = new TinyDate(result.date * 1000);
            expect(saved.getHours()).toBe(11);
            expect(saved.getMinutes()).toBe(22);
            expect(saved.getSeconds()).toBe(45);
            expect(result.with_time).toBe(2);
        }));

        it('should save second precision after focusing empty seconds', fakeAsync(() => {
            vi.spyOn(Date, 'now').mockReturnValue(new Date('2024-06-01 08:09:07').getTime());
            const initial = new Date('2018-11-11 11:22:00');
            fixtureInstance.thyValue = { date: new TinyDate(initial).getUnixTime(), with_time: 1 } as DateEntry;
            fixtureInstance.thyShowTime = true;
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            flush();
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            openPickerByClickTrigger();
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            tick(500);
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();

            const timeFields = () =>
                overlayContainerElement.querySelectorAll('calendar-footer .thy-time-picker-field') as NodeListOf<HTMLInputElement>;
            expect(timeFields()[2].value).toBe('');

            const thyOnChange = vi.spyOn(fixtureInstance, 'thyOnChange').mockReturnValue(undefined);
            dispatchFakeEvent(timeFields()[2], 'focus');
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            flush();
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            expect(timeFields()[2].value).toBe('07');
            expect(timeFields()[0].value).toBe('11');
            expect(timeFields()[1].value).toBe('22');

            dispatchFakeEvent(timeFields()[2], 'blur');
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            dispatchMouseEvent(queryFromOverlay('.time-picker-btn-wrap > .time-picker-ok-btn')!, 'click');
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            flush();
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();

            const result = (vi.mocked(thyOnChange).mock.lastCall as any[])[0] as {
                date: number;
                with_time: number;
            };
            const saved = new TinyDate(result.date * 1000);
            expect(saved.getHours()).toBe(11);
            expect(saved.getMinutes()).toBe(22);
            expect(saved.getSeconds()).toBe(7);
            expect(result.with_time).toBe(2);
        }));

        it('should support thyPlacement', fakeAsync(() => {
            const placement = 'top';
            fixtureInstance.thyPlacement = placement;
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            openPickerByClickTrigger();
            const pickComponentInstance = fixture.debugElement.query(By.directive(ThyPicker)).componentInstance;
            expect(pickComponentInstance.overlayPositions()[0].originY).toEqual(placement);
        }));

        it('should support thyMode', fakeAsync(() => {
            fixtureInstance.thyValue = new Date('2020-12-01');
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            flush();
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            expect(getPickerTrigger().placeholder).toEqual('选择日期');
            fixtureInstance.thyMode = 'month';
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            flush();
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            openPickerByClickTrigger();
            expect(overlayContainerElement.querySelector('.thy-calendar .thy-calendar-month')).toBeDefined();
        }));

        it('should support thyOnPanelChange', fakeAsync(() => {
            vi.spyOn(fixtureInstance, 'thyOnPanelChange').mockReturnValue(undefined);
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            openPickerByClickTrigger();

            // Click header to month panel
            dispatchMouseEvent(overlayContainerElement.querySelector('.thy-calendar-header .thy-calendar-month-btn')!, 'click');
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            tick(500);
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            expect(fixtureInstance.thyOnPanelChange).toHaveBeenCalledWith('month');
        }));

        it('should support thyOnOk', fakeAsync(() => {
            vi.spyOn(fixtureInstance, 'thyOnOk').mockReturnValue(undefined);
            const date = new Date('2018-11-11 11:22:33');
            fixtureInstance.thyValue = new Date('2018-11-11 11:22:33');
            fixtureInstance.thyShowTime = true;
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            flush();
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            openPickerByClickTrigger();
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            tick(500);

            dispatchMouseEvent(overlayContainerElement.querySelector('.time-picker-btn-wrap > .time-picker-ok-btn')!, 'click');
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            tick(500);
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            expect(fixtureInstance.thyOnOk).toHaveBeenCalledWith(new TinyDate(date).setSeconds(0).nativeDate);
        }));
    });

    describe('ngModel value accesors', () => {
        beforeEach(() => (fixtureInstance.useSuite = 3));

        it('should specified date provide by "modelValue" be choose', fakeAsync(() => {
            fixtureInstance.modelValue = new Date('2018-11-11');
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            flush(); // Wait writeValue() tobe done
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            take(500);
            expect(getSelectedDayCell().textContent.trim()).toBe('11');

            // Click the first cell to change ngModel
            const cell = getFirstCell();
            const cellText = cell.textContent.trim();
            dispatchMouseEvent(cell, 'click');
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            flush();
            const result = fixtureInstance.modelValue as unknown as number;
            expect(fromUnixTime(result).getDate()).toBe(+cellText);
        }));

        it('modify the time and then the date to null, value should be the correct time', fakeAsync(() => {
            fixtureInstance.modelValue = null;
            fixtureInstance.thyShowTime = true;
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            flush();
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            openPickerByClickTrigger();
            dispatchMouseEvent(getSetTimeButton(), 'click');
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            flush();
            // change time
            const addHourArrow = queryFromOverlay('calendar-footer .time-picker-wrap a.btn-link') as HTMLElement;
            dispatchMouseEvent(addHourArrow, 'click');

            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            const updateHours = (queryFromOverlay('calendar-footer .time-picker-wrap .thy-time-picker-field') as HTMLInputElement).value;

            dispatchMouseEvent(getFirstCell(), 'click');
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            dispatchMouseEvent(queryFromOverlay('.time-picker-btn-wrap > .time-picker-ok-btn'), 'click');
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            flush();
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();

            const result = fixtureInstance.modelValue as unknown as number;
            expect(fromUnixTime(result).getHours()).toBe(+updateHours);

            const input = getPickerTrigger();
            expect(input.value).toBe(format(fromUnixTime(result), 'yyyy-MM-dd HH:mm'));
        }));

        it('modify the time and then the date, value should be the correct time', fakeAsync(() => {
            fixtureInstance.modelValue = new Date('2018-11-11 11:22:33');
            fixtureInstance.thyShowTime = true;
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            flush();
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            openPickerByClickTrigger();
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            flush();
            // change time
            const addHourArrow = queryFromOverlay('calendar-footer .time-picker-wrap a.btn-link') as HTMLElement;
            dispatchMouseEvent(addHourArrow, 'click');

            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            const updateHours = (queryFromOverlay('calendar-footer .time-picker-wrap .thy-time-picker-field') as HTMLInputElement).value;

            dispatchMouseEvent(getFirstCell(), 'click');
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            dispatchMouseEvent(queryFromOverlay('.time-picker-btn-wrap > .time-picker-ok-btn'), 'click');
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            flush();
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();

            const result = fixtureInstance.modelValue as unknown as number;
            expect(fromUnixTime(result).getHours()).toBe(+updateHours);

            const input = getPickerTrigger();
            expect(input.value).toBe(format(fromUnixTime(result), 'yyyy-MM-dd HH:mm'));
        }));
    });

    describe('date picker offset testing', () => {
        beforeEach(() => (fixtureInstance.useSuite = 1));
        it('should open date picker offset', fakeAsync(() => {
            fixtureInstance.thyValue = new Date('2020-12-07');
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            flush();
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            openPickerByClickTrigger();
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            const result = getCdkOverlayPane();
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            // flexiblePosition may flip to top fallback when viewport space is insufficient (common in CI),
            // so offset can be +4px (bottom*) or -4px (top*).
            expect(result.style.transform).toMatch(/^translateY\(-?4px\)$/);
        }));
    });

    describe('disable ok button of time according to thyMinDate and thyMaxDate', () => {
        beforeEach(() => (fixtureInstance.useSuite = 1));

        it('should disable to click the ok button of time when the selected date value is less than thyMinDate', fakeAsync(() => {
            assertIsDisableTimeConfirm({
                selectedDate: new Date(startOfDay(new Date()).getTime()),
                minDate: new Date(startOfDay(addDays(new Date(), 1)).getTime()),
                maxDate: null,
                disabled: true,
                onOkCallTimes: 0
            });
        }));

        it('should disable to click the ok button of time when the selected date value is greater than thyMaxDate', fakeAsync(() => {
            assertIsDisableTimeConfirm({
                selectedDate: new Date(startOfDay(new Date()).getTime()),
                minDate: null,
                maxDate: new Date(startOfDay(addDays(new Date(), -1)).getTime()),
                disabled: true,
                onOkCallTimes: 0
            });
        }));

        it('should disable to click the ok button of time when the selected date value is null and thyMaxDate is less than today', fakeAsync(() => {
            assertIsDisableTimeConfirm({
                selectedDate: new Date(startOfDay(new Date()).getTime()),
                minDate: null,
                maxDate: new Date(startOfDay(addDays(new Date(), -1)).getTime()),
                disabled: true,
                onOkCallTimes: 0
            });
        }));

        it('should disable to click the ok button of time when the selected date value is null and thyMinDate is greater than today', fakeAsync(() => {
            assertIsDisableTimeConfirm({
                selectedDate: new Date(startOfDay(new Date()).getTime()),
                minDate: null,
                maxDate: new Date(startOfDay(addDays(new Date(), -1)).getTime()),
                disabled: true,
                onOkCallTimes: 0
            });
        }));

        it('should not disable to click the ok button of time when the selected date value is between thyMinDate and thyMaxDate', fakeAsync(() => {
            assertIsDisableTimeConfirm({
                selectedDate: new Date(startOfDay(new Date()).getTime()),
                minDate: new Date(startOfDay(addDays(new Date(), -1)).getTime()),
                maxDate: new Date(startOfDay(addDays(new Date(), 1)).getTime()),
                disabled: false,
                onOkCallTimes: 1
            });
        }));

        it('should not disable to click the ok button of time when the selected date value is null and today is between thyMinDate and thyMaxDate', fakeAsync(() => {
            assertIsDisableTimeConfirm({
                selectedDate: null,
                minDate: new Date(startOfDay(addDays(new Date(), -1)).getTime()),
                maxDate: new Date(startOfDay(addDays(new Date(), 1)).getTime()),
                disabled: false,
                onOkCallTimes: 1
            });
        }));

        function assertIsDisableTimeConfirm(options: {
            selectedDate: Date | null;
            minDate: Date | null;
            maxDate: Date | null;
            disabled: boolean;
            onOkCallTimes: number;
        }) {
            fixtureInstance.thyShowTime = true;
            fixtureInstance.thyValue = options.selectedDate;
            fixtureInstance.thyMinDate = options.minDate!;
            fixtureInstance.thyMaxDate = options.maxDate!;
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();

            openPickerByClickTrigger();
            !options.selectedDate && dispatchMouseEvent(getSetTimeButton(), 'click');
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            const confirmButton = getConfirmButton();
            expect(confirmButton.hasAttribute('disabled')).toBe(options.disabled);

            const onOkSpy = vi.spyOn(fixtureInstance, 'thyOnOk').mockReturnValue(undefined);
            dispatchMouseEvent(confirmButton, 'click');
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            tick(500);
            expect(onOkSpy).toHaveBeenCalledTimes(options.onOkCallTimes);
        }
    });

    describe('date picker allow input', () => {
        beforeEach(() => (fixtureInstance.useSuite = 1));

        it('should input value assessable', fakeAsync(() => {
            fixtureInstance.thyFormat = 'yyyy-MM-dd hh:mm:ss';
            fixtureInstance.thyShowTime = true;
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            const onChange = vi.spyOn(fixtureInstance, 'thyOnChange').mockReturnValue(undefined);
            openPickerByClickTrigger();
            const input = getPickerTrigger();
            input.value = '2023-11-01 08:00';
            input.dispatchEvent(new Event('input'));
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            take(500);
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            flush();
            const selectedDay = getSelectedDayCell();
            expect(selectedDay.textContent.trim()).toBe('1');
            dispatchKeyboardEvent(input, 'keydown', ENTER);
            flush();
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            take(500);
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            expect(onChange).toHaveBeenCalled();
            expect(onChange).toHaveBeenCalledWith(new TinyDate('2023-11-01 08:00').getUnixTime());
            flush();
        }));

        it('should fix input date to format date', fakeAsync(() => {
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            const onChange = vi.spyOn(fixtureInstance, 'thyOnChange').mockReturnValue(undefined);
            fixtureInstance.thyFormat = 'yyyy年MM月dd hh时mm分ss秒';
            fixtureInstance.thyShowTime = true;
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            openPickerByClickTrigger();
            const input = getPickerTrigger();
            input.value = '2023-11-1 08:00';
            input.dispatchEvent(new Event('input'));
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            take(500);
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            flush();
            dispatchKeyboardEvent(input, 'keydown', ENTER);
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            take(500);
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            flush();
            expect(onChange).toHaveBeenCalledWith(new TinyDate(new Date('2023-11-01 08:00')).getUnixTime());
        }));

        it('should return startOfDay when thyShowTime false', fakeAsync(() => {
            fixtureInstance.thyFormat = 'yyyy-MM-dd hh:mm:ss';
            fixtureInstance.thyShowTime = false;
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            const onChange = vi.spyOn(fixtureInstance, 'thyOnChange').mockReturnValue(undefined);
            openPickerByClickTrigger();
            const input = getPickerTrigger();
            input.value = '2023-11-01 08:00';
            input.dispatchEvent(new Event('input'));
            dispatchKeyboardEvent(input, 'keydown', ENTER);
            flush();
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            take(500);
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            expect(onChange).toHaveBeenCalled();
            expect(onChange).toHaveBeenCalledWith(new TinyDate('2023-11-01 00:00').getUnixTime());
            flush();
        }));

        it('should withtime when input formatdate has time', fakeAsync(() => {
            fixtureInstance.thyShowTime = true;
            fixtureInstance.thyValue = { date: new Date(), with_time: 0 };
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            const onChange = vi.spyOn(fixtureInstance, 'thyOnChange').mockReturnValue(undefined);
            openPickerByClickTrigger();
            const input = getPickerTrigger();
            input.value = '2023-11-01 08:00';
            input.dispatchEvent(new Event('input'));
            dispatchKeyboardEvent(input, 'keydown', ENTER);
            flush();
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            take(500);
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            expect(onChange).toHaveBeenCalled();
            expect(onChange).toHaveBeenCalledWith({
                date: new TinyDate('2023-11-01 08:00').getUnixTime(),
                with_time: 1
            });
            flush();

            input.value = '2023-11-01';
            input.dispatchEvent(new Event('input'));
            dispatchKeyboardEvent(input, 'keydown', ENTER);
            flush();
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            take(500);
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            expect(onChange).toHaveBeenCalled();
            expect(onChange).toHaveBeenCalledWith({
                date: new TinyDate('2023-11-01 00:00').getUnixTime(),
                with_time: 0
            });
            flush();
        }));

        it('should allow input format date', fakeAsync(() => {
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            openPickerByClickTrigger();
            const input = getPickerTrigger();
            input.value = '2023年11月1';
            input.dispatchEvent(new Event('input'));
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            take(500);
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            flush();
            expect(getSelectedDayCell().textContent.trim()).toBe('1');

            input.value = '2023-11-2';
            input.dispatchEvent(new Event('input'));
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            take(500);
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            flush();
            expect(getSelectedDayCell().textContent.trim()).toBe('2');

            input.value = '2023/11/3';
            input.dispatchEvent(new Event('input'));
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            take(500);
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            flush();
            expect(getSelectedDayCell().textContent.trim()).toBe('3');

            input.value = '2023.11.4';
            input.dispatchEvent(new Event('input'));
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            take(500);
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            flush();
            expect(getSelectedDayCell().textContent.trim()).toBe('4');

            input.value = '11.5';
            input.dispatchEvent(new Event('input'));
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            take(500);
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            flush();
            expect(getSelectedDayCell().textContent.trim()).toBe('5');
        }));

        it('should limit date by thyMinDate、thyMaxDate and thyDisabledDate', fakeAsync(() => {
            const onChange = vi.spyOn(fixtureInstance, 'thyOnChange').mockReturnValue(undefined);
            fixtureInstance.thyMinDate = new Date('2023-01-02 12:00');
            fixtureInstance.thyValue = null;
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            openPickerByClickTrigger();
            const input = getPickerTrigger();
            input.value = '2022-01-02 12:00';
            input.dispatchEvent(new Event('input'));
            input.dispatchEvent(new Event('blur'));
            flush();
            expect(onChange).toHaveBeenCalledWith(null);

            fixtureInstance.thyMaxDate = new Date('2023-11-20 12:00');
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            input.value = '2024-01-02 12:00';
            input.dispatchEvent(new Event('input'));
            input.dispatchEvent(new Event('blur'));
            flush();
            expect(onChange).toHaveBeenCalledWith(null);

            const thyDisabledDate: DisabledDateFn = (date: Date) => {
                return date > new Date();
            };
            fixtureInstance.thyDisabledDate = thyDisabledDate;
            input.value = '2024-01-02 12:00';
            input.dispatchEvent(new Event('input'));
            input.dispatchEvent(new Event('blur'));
            flush();
            expect(onChange).toHaveBeenCalledWith(null);
        }));
    });

    function getShortcutItems() {
        return overlayContainerElement.querySelectorAll('.thy-calendar-picker-shortcut-item');
    }

    function getPickerTrigger(): HTMLInputElement {
        return debugElement.query(By.css('thy-picker input.thy-calendar-picker-input')).nativeElement as HTMLInputElement;
    }

    function commitPickerInput(value: string) {
        const input = getPickerTrigger();
        input.value = value;
        input.dispatchEvent(new Event('input', { bubbles: true }));
        dispatchFakeEvent(input, 'blur');
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
        tick(500);
        fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
        fixture.detectChanges();
    }

    function getPickerTriggerWrapper(): HTMLInputElement {
        return debugElement.query(By.css('thy-picker .thy-calendar-picker')).nativeElement as HTMLInputElement;
    }

    function getPickerContainer(): HTMLElement {
        return queryFromOverlay('.thy-calendar-picker-container') as HTMLElement;
    }

    function getSelectedDayCell(): HTMLElement {
        return queryFromOverlay('tbody.thy-calendar-tbody td.thy-calendar-selected-day') as HTMLElement;
    }

    function getFirstHederCell(): HTMLElement {
        return queryFromOverlay('thead th.thy-calendar-column-header .thy-calendar-column-header-inner') as HTMLElement;
    }

    function getFirstCell(): HTMLElement {
        return queryFromOverlay('tbody.thy-calendar-tbody td.thy-calendar-cell') as HTMLElement;
    }

    function getTimePickerWrap(): HTMLElement {
        return queryFromOverlay('calendar-footer time-picker-wrap') as HTMLElement;
    }

    function getSetTimeButton(): HTMLElement {
        return queryFromOverlay('calendar-footer .time-picker-set-btn') as HTMLElement;
    }

    function getConfirmButton(): HTMLElement {
        return queryFromOverlay('calendar-footer .time-picker-ok-btn') as HTMLElement;
    }

    function getClearButton(): HTMLElement {
        return queryFromOverlay('calendar-footer .time-picker-clear-btn') as HTMLElement;
    }

    function getCdkOverlayPane(): HTMLElement {
        return queryFromOverlay('.cdk-overlay-pane') as HTMLElement;
    }

    function queryFromOverlay(selector: string): HTMLElement {
        return overlayContainerElement.querySelector(selector) as HTMLElement;
    }

    function getYearPanelCell(year: number): HTMLElement {
        const cells = Array.from(overlayContainerElement.querySelectorAll('td.thy-calendar-year-panel-cell'));
        return cells.find(cell => cell.textContent!.trim() === String(year)) as HTMLElement;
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

@Component({
    template: `
        @switch (useSuite) {
            <!-- Suite 1 -->
            @case (1) {
                <thy-date-picker
                    [thyAllowClear]="thyAllowClear"
                    [thyAutoFocus]="thyAutoFocus"
                    [thyDisabled]="thyDisabled"
                    [thyDisabledDate]="thyDisabledDate"
                    [thyPlaceholder]="thyPlaceholder"
                    [thyPanelClassName]="thyPanelClassName"
                    [thyDefaultPickerValue]="thyDefaultPickerValue"
                    [thySize]="thySize"
                    [thyAppearance]="thyAppearance"
                    [thyFormat]="thyFormat"
                    [thySuffixIcon]="thySuffixIcon"
                    [thyReadonly]="thyReadonly"
                    (thyOpenChange)="thyOpenChange($event)"
                    [ngModel]="thyValue"
                    (ngModelChange)="thyOnChange($event)"
                    [thyDateRender]="thyDateRender"
                    [thyMode]="thyMode"
                    [thyTimestampPrecision]="thyTimestampPrecision"
                    [thyPlacement]="thyPlacement"
                    (thyOnPanelChange)="thyOnPanelChange($event)"
                    (thyOnCalendarChange)="thyOnCalendarChange($event)"
                    (thyDateChange)="thyDateChange($event)"
                    [thyShowTime]="thyShowTime"
                    [thyMinDate]="thyMinDate"
                    [thyMaxDate]="thyMaxDate"
                    [thyHasBackdrop]="hasBackdrop"
                    [thyTimeZone]="thyTimeZone"
                    (thyOnOk)="thyOnOk($event)"></thy-date-picker>
            }

            <!-- Suite 2 -->
            <!-- use another picker to avoid thyOpen's side-effects because thyOpen act as "true" if used -->
            @case (2) {
                <thy-date-picker [thyOpen]="thyOpen" (thyOpenChange)="thyOpenChange($event)"></thy-date-picker>
            }
            <!-- Suite 3 -->
            @case (3) {
                <thy-date-picker thyOpen [thyShowTime]="thyShowTime" [(ngModel)]="modelValue"></thy-date-picker>
            }
        }

        <ng-template #tplDateRender let-current>
            <div [class.test-first-day]="current.getDate() === 1">{{ current.getDate() }}</div>
        </ng-template>
    `,
    imports: [FormsModule, ThyDatePickerModule]
})
class ThyTestDatePickerComponent {
    readonly tplDateRender = viewChild.required<TemplateRef<Date>>('tplDateRender');

    readonly datePicker = viewChild.required<ThyDatePicker>(ThyDatePicker);

    useSuite!: 1 | 2 | 3;

    // --- Suite 1
    hasBackdrop: boolean = true;
    thyAllowClear!: boolean;
    thyAutoFocus!: boolean;
    thyDisabled!: boolean;
    thyDisabledDate!: (d: Date) => boolean;
    thyPlaceholder!: string;
    thyPanelClassName!: string;
    thySize!: string;
    thyAppearance!: string;
    thySuffixIcon!: string;
    thyFormat!: string;
    thyReadonly!: boolean;
    thyValue!: Date | null | DateEntry | number;
    thyDefaultPickerValue!: Date | number;
    thyDateRender!: any;
    thyShowTime: boolean | object = false;
    thyMode!: string;
    thyPlacement: string = 'bottomLeft';
    thyTimestampPrecision = 'seconds';
    thyMinDate!: Date | number;
    thyMaxDate!: Date | number;
    thyOnChange(_event?: unknown): void {}
    thyOnCalendarChange(): void {}
    thyOpenChange(): void {}
    thyDateChange(_event?: unknown): void {}
    thyOnPanelChange(): void {}
    thyTimeZone!: string;

    thyOnOk(): void {}

    // --- Suite 2
    thyOpen!: boolean;

    // --- Suite 3
    modelValue!: Date | null;
}
