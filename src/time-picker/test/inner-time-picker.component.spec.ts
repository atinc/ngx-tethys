import { addHours, format } from 'date-fns';
import { dispatchFakeEvent, dispatchMouseEvent } from 'ngx-tethys/testing';
import { registerLocaleData } from '@angular/common';
import zh from '@angular/common/locales/zh';
import { Component, DebugElement, viewChild, ChangeDetectorRef } from '@angular/core';
import { ComponentFixture, fakeAsync, flush, TestBed } from '@angular/core/testing';
import { FormsModule } from '@angular/forms';
import { By } from '@angular/platform-browser';
import { ThyInnerTimePicker, ThyTimePickerModule } from 'ngx-tethys/time-picker';
import { provideHttpClient, withXhr } from '@angular/common/http';

registerLocaleData(zh);

const CONTAINER_CLASS = 'time-picker-container';

describe('ThyInnerTimePickerComponent', () => {
    let fixture!: ComponentFixture<ThyTestInnerTimePickerBaseComponent>;
    let fixtureInstance!: ThyTestInnerTimePickerBaseComponent;
    let debugElement!: DebugElement;

    beforeEach(fakeAsync(() => {
        TestBed.configureTestingModule({
            providers: [provideHttpClient(withXhr())]
        });

        TestBed.compileComponents();
    }));

    beforeEach(() => {
        fixture = TestBed.createComponent(ThyTestInnerTimePickerBaseComponent);
        fixtureInstance = fixture.componentInstance;
        debugElement = fixture.debugElement;
    });

    describe('general properties testing', () => {
        it('should show basic time picker component', fakeAsync(() => {
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            const container = getPickerContainer();
            expect(container).not.toBeNull();
        }));

        it('should show right time when value is string or Date or null', fakeAsync(() => {
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            const hoursContainer = getHoursContainer();
            const minutesContainer = getMinutesContainer();
            expect(hoursContainer.value).toBeFalsy();
            expect(minutesContainer.value).toBeFalsy();

            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            const dateStr = '2013-11-05 11:05';
            fixtureInstance.startDate = dateStr;
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            flush();
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            const hoursContainerOne = getHoursContainer();
            const minutesContainerOne = getMinutesContainer();
            expect(hoursContainerOne.value).toEqual(dateStr.slice(11, 13));
            expect(minutesContainerOne.value).toEqual(dateStr.slice(-2));

            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            const date = new Date();
            fixtureInstance.startDate = date;
            const hoursFormat = fixtureInstance.showMeridian ? 'hh:mm' : 'HH:mm';
            const hours = format(date, hoursFormat).slice(0, 2);
            const minutes = format(date, hoursFormat).slice(-2);
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            flush();
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            const hoursContainerTwo = getHoursContainer();
            const minutesContainerTwo = getMinutesContainer();
            expect(hoursContainerTwo.value).toEqual(hours);
            expect(minutesContainerTwo.value).toEqual(minutes);
        }));

        it('should has readonly attr when [readonlyInput] is true', fakeAsync(() => {
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            fixtureInstance.readonly = true;
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            flush();
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            const hoursContainer = getHoursContainer();
            const minutesContainer = getMinutesContainer();
            expect(hoursContainer.readOnly).toEqual(true);
            expect(minutesContainer.readOnly).toEqual(true);
        }));

        it('should has disabled class and input disabled state when disabled is true', fakeAsync(() => {
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            fixtureInstance.disabled = true;
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            flush();
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            const hoursContainer = getHoursContainer();
            const minutesContainer = getMinutesContainer();
            expect(hoursContainer.disabled).toEqual(true);
            expect(minutesContainer.disabled).toEqual(true);

            const container = getPickerContainer();
            const elementsOfDisabledClass = container.querySelectorAll('.disabled');
            expect(elementsOfDisabledClass.length).toBeGreaterThan(0);
        }));

        it('should show/hidden spinner arrows when toggle showSpinners', fakeAsync(() => {
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            const upArrowsTr: HTMLElement = debugElement.query(By.css(`.${CONTAINER_CLASS} tr:first-child`)).nativeElement;
            const downArrowsTr: HTMLElement = debugElement.query(By.css(`.${CONTAINER_CLASS} tr:nth-child(3)`)).nativeElement;
            expect(upArrowsTr.hidden).toEqual(false);
            expect(downArrowsTr.hidden).toEqual(false);

            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            fixtureInstance.showSpinners = false;
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            flush();
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            expect(upArrowsTr.hidden).toEqual(true);
            expect(downArrowsTr.hidden).toEqual(true);
        }));

        it('should show/hidden meridian element when toggle showMeridian', fakeAsync(() => {
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            const noMeridianBtn = getMeridianBtn();
            expect(noMeridianBtn).not.toBeNull();

            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            fixtureInstance.showMeridian = false;
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            flush();
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            const meridianBtn = getMeridianBtn();
            expect(meridianBtn).toBeNull();
        }));

        it('should show/hidden minutes input when toggle showMinutes', fakeAsync(() => {
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            fixtureInstance.showMinutes = false;
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            flush();
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            const showContainer = getMinutesContainer();
            expect(showContainer).toBeNull();
        }));

        it('should show/hidden seconds input when toggle showSeconds', fakeAsync(() => {
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            const container = getSecondsContainer();
            expect(container).toBeNull();
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            fixtureInstance.showSeconds = true;
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            flush();
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            const showContainer = getSecondsContainer();
            expect(showContainer).not.toBeNull();
        }));

        it('should show custom meridian when set meridians', fakeAsync(() => {
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            const dateStr = '2013-11-05 11:05';
            fixtureInstance.startDate = dateStr;
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            flush();
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            const container = getMeridianBtn();
            const originMeridian = fixtureInstance.timePicker().meridians();
            expect(container.innerText).toEqual(originMeridian[0]);

            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            const customMeridians = ['上午', '下午'];
            fixtureInstance.meridians = customMeridians;
            fixtureInstance.startDate = '2013-11-05 11:06';
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            flush();
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            const customMeridiansContainer = getMeridianBtn();
            expect(customMeridiansContainer.innerText).toEqual(customMeridians[0]);
        }));

        it('should keep entered seconds when the bound day changes', fakeAsync(() => {
            fixtureInstance.showMeridian = false;
            fixtureInstance.showSeconds = true;
            fixtureInstance.optionalSeconds = true;
            fixtureInstance.startDate = new Date('2013-11-05 12:00:30');
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            flush();
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            expect(getSecondsContainer().value).toBe('');

            const secondsContainer = getSecondsContainer();
            secondsContainer.value = '30';
            dispatchFakeEvent(secondsContainer, 'change');
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            flush();
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();

            fixtureInstance.startDate = new Date('2013-11-06 12:00:30');
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            flush();
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            expect(getSecondsContainer().value).toBe('30');
            expect(fixtureInstance.timePicker().hasSecondsValue()).toBe(true);
        }));

        it('should roll invalid seconds back and mark the field invalid', fakeAsync(() => {
            fixtureInstance.showMeridian = false;
            fixtureInstance.showSeconds = true;
            fixtureInstance.optionalSeconds = true;
            fixtureInstance.startDate = new Date('2013-11-05 12:22:00');
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            flush();
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            const dateChangeSpy = vi.spyOn(fixtureInstance, 'onDateChange').mockReturnValue(undefined);

            const secondsContainer = getSecondsContainer();
            secondsContainer.value = '99';
            dispatchFakeEvent(secondsContainer, 'change');
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            flush();
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            expect(getSecondsContainer().value).toBe('');
            expect(getSecondsContainer().classList.contains('is-invalid')).toBe(true);
            expect(getHoursContainer().value).toBe('12');
            expect(getMinutesContainer().value).toBe('22');
            expect(dateChangeSpy).not.toHaveBeenCalled();

            secondsContainer.value = '30';
            dispatchFakeEvent(secondsContainer, 'change');
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            flush();
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            expect(getSecondsContainer().value).toBe('30');
            expect(getSecondsContainer().classList.contains('is-invalid')).toBe(false);
            expect(getMinutesContainer().value).toBe('22');
            expect(getHoursContainer().value).toBe('12');

            secondsContainer.value = '99';
            dispatchFakeEvent(secondsContainer, 'change');
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            flush();
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            expect(getSecondsContainer().value).toBe('30');
            expect(getSecondsContainer().classList.contains('is-invalid')).toBe(true);
            expect(getHoursContainer().value).toBe('12');
            expect(getMinutesContainer().value).toBe('22');
            expect(dateChangeSpy).toHaveBeenCalledTimes(1);
            const emitted = (vi.mocked(dateChangeSpy).mock.lastCall as any[])[0] as unknown as Date;
            expect(emitted.getHours()).toBe(12);
            expect(emitted.getMinutes()).toBe(22);
            expect(emitted.getSeconds()).toBe(30);
        }));

        it('should restore minute precision when the seconds input is cleared', fakeAsync(() => {
            fixtureInstance.showMeridian = false;
            fixtureInstance.showSeconds = true;
            fixtureInstance.optionalSeconds = true;
            fixtureInstance.prefillSeconds = true;
            fixtureInstance.startDate = new Date('2013-11-05 12:00:30');
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            flush();
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            expect(getSecondsContainer().value).toBe('30');

            const secondsContainer = getSecondsContainer();
            secondsContainer.value = '';
            dispatchFakeEvent(secondsContainer, 'change');
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            flush();
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            expect(getSecondsContainer().value).toBe('');
            expect(fixtureInstance.timePicker().hasSecondsValue()).toBe(false);

            fixtureInstance.startDate = new Date('2013-11-06 12:00:30');
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            flush();
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            expect(getSecondsContainer().value).toBe('');
            expect(fixtureInstance.timePicker().hasSecondsValue()).toBe(false);
        }));

        it('should keep seconds empty when the day changes before seconds are entered', fakeAsync(() => {
            fixtureInstance.showMeridian = false;
            fixtureInstance.showSeconds = true;
            fixtureInstance.optionalSeconds = true;
            fixtureInstance.startDate = new Date('2013-11-05 12:00:30');
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            flush();
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();

            fixtureInstance.startDate = new Date('2013-11-06 12:00:47');
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            flush();
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            expect(getSecondsContainer().value).toBe('');
            expect(fixtureInstance.timePicker().hasSecondsValue()).toBe(false);
        }));

        describe('optional seconds focus and blur', () => {
            beforeEach(() => {
                vi.spyOn(Date, 'now').mockReturnValue(new Date('2024-06-01 08:09:07').getTime());
            });

            function setupOptionalSeconds(startDate: Date, prefillSeconds = false): void {
                fixtureInstance.showMeridian = false;
                fixtureInstance.showSeconds = true;
                fixtureInstance.optionalSeconds = true;
                fixtureInstance.prefillSeconds = prefillSeconds;
                fixtureInstance.startDate = startDate;
                fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
                fixture.detectChanges();
                flush();
                fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
                fixture.detectChanges();
            }

            function focusSecondsInput(): void {
                dispatchFakeEvent(getSecondsContainer(), 'focus');
                fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
                fixture.detectChanges();
                flush();
                fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
                fixture.detectChanges();
            }

            function blurSecondsInput(): void {
                dispatchFakeEvent(getSecondsContainer(), 'blur');
                fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
                fixture.detectChanges();
                flush();
                fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
                fixture.detectChanges();
            }

            it('should fill system seconds on focus when seconds are empty and keep them after blur', fakeAsync(() => {
                setupOptionalSeconds(new Date('2013-11-05 12:22:30'));
                expect(getSecondsContainer().value).toBe('');

                focusSecondsInput();
                expect(getSecondsContainer().value).toBe('07');
                expect(getHoursContainer().value).toBe('12');
                expect(getMinutesContainer().value).toBe('22');
                expect(fixtureInstance.timePicker().hasSecondsValue()).toBe(true);

                blurSecondsInput();
                expect(getSecondsContainer().value).toBe('07');
                expect(fixtureInstance.timePicker().hasSecondsValue()).toBe(true);
            }));

            it('should keep existing seconds when focusing a prefilled seconds field', fakeAsync(() => {
                setupOptionalSeconds(new Date('2013-11-05 12:22:30'), true);
                expect(getSecondsContainer().value).toBe('30');

                focusSecondsInput();
                blurSecondsInput();

                expect(getSecondsContainer().value).toBe('30');
                expect(fixtureInstance.timePicker().hasSecondsValue()).toBe(true);
            }));

            it('should not commit when blurring empty optional seconds in readonly mode', fakeAsync(() => {
                setupOptionalSeconds(new Date('2013-11-05 12:22:30'));
                fixtureInstance.readonly = true;
                fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
                fixture.detectChanges();
                flush();
                fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
                fixture.detectChanges();

                const dateChangeSpy = vi.spyOn(fixtureInstance, 'onDateChange').mockReturnValue(undefined);
                blurSecondsInput();
                expect(dateChangeSpy).not.toHaveBeenCalled();
                expect(getSecondsContainer().value).toBe('');
            }));
        });

        it('should show custom placeholder when set placeholder', fakeAsync(() => {
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            fixtureInstance.showSeconds = true;
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            flush();
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            const hoursContainer = getHoursContainer();
            const minutesContainer = getMinutesContainer();
            const secondsContainer = getSecondsContainer();
            const defaultPlaceholder = `${hoursContainer.placeholder}:${minutesContainer.placeholder}:${secondsContainer.placeholder}`;
            expect(defaultPlaceholder).toEqual('HH:MM:ss');

            const placeholder = '小时:分钟:秒';
            fixtureInstance.hoursPlaceholder = placeholder.slice(0, 2);
            fixtureInstance.minutesPlaceholder = placeholder.slice(3, 5);
            fixtureInstance.secondsPlaceholder = placeholder.slice(-1);
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            flush();
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            const customPlaceholder = `${hoursContainer.placeholder}:${minutesContainer.placeholder}:${secondsContainer.placeholder}`;
            expect(customPlaceholder).toEqual(placeholder);
        }));
    });

    describe('general methods testing', () => {
        it('should show right time when trigger change[Hours/Minutes/Seconds] method', fakeAsync(() => {
            const hour = 11;
            const minute = 5;
            const second = 2;
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            const dateStr = `2013-11-05 ${hour}:0${minute}:0${second}`;
            fixtureInstance.startDate = dateStr;
            fixtureInstance.showSeconds = true;
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            flush();
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            const hoursArrowContainer = getHoursSpinnerArrows();
            const minutesArrowContainer = getMinutesSpinnerArrows();
            const secondsArrowContainer = getSecondsSpinnerArrows();
            dispatchMouseEvent(hoursArrowContainer[0], 'click');
            dispatchMouseEvent(minutesArrowContainer[0], 'click');
            dispatchMouseEvent(secondsArrowContainer[0], 'click');
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            flush();
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            const { hourStep, minuteStep, secondsStep } = fixtureInstance;
            expect(getHoursContainer().value).toEqual((hour + hourStep).toString());
            expect(getMinutesContainer().value).toEqual(formatTimeForLess10(minute + minuteStep));
            expect(getSecondsContainer().value).toEqual(formatTimeForLess10(second + secondsStep));

            dispatchMouseEvent(hoursArrowContainer[1], 'click');
            dispatchMouseEvent(minutesArrowContainer[1], 'click');
            dispatchMouseEvent(secondsArrowContainer[1], 'click');
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            flush();
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            expect(getHoursContainer().value).toEqual(hour.toString());
            expect(getMinutesContainer().value).toEqual(formatTimeForLess10(minute));
            expect(getSecondsContainer().value).toEqual(formatTimeForLess10(second));
        }));

        it('should change value by step when set custom step', fakeAsync(() => {
            const hour = 11;
            const minute = 5;
            const second = 2;
            const step = 2;
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            const dateStr = `2013-11-05 ${hour}:0${minute}:0${second}`;
            const date = new Date(dateStr);

            fixtureInstance.startDate = dateStr;
            fixtureInstance.showSeconds = true;
            fixtureInstance.hourStep = step;
            fixtureInstance.minuteStep = step;
            fixtureInstance.secondsStep = step;
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            flush();
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            const hoursArrowContainer = getHoursSpinnerArrows();
            const minutesArrowContainer = getMinutesSpinnerArrows();
            const secondsArrowContainer = getSecondsSpinnerArrows();
            dispatchMouseEvent(hoursArrowContainer[0], 'click');
            dispatchMouseEvent(minutesArrowContainer[0], 'click');
            dispatchMouseEvent(secondsArrowContainer[0], 'click');
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            flush();
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            const hourValue = addHours(date, step);

            expect(getHoursContainer().value).toEqual(format(hourValue, fixtureInstance.showMeridian ? 'hh' : 'HH'));
            expect(getMinutesContainer().value).toEqual(formatTimeForLess10(minute + step));
            expect(getSecondsContainer().value).toEqual(formatTimeForLess10(second + step));

            dispatchMouseEvent(hoursArrowContainer[1], 'click');
            dispatchMouseEvent(minutesArrowContainer[1], 'click');
            dispatchMouseEvent(secondsArrowContainer[1], 'click');
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            flush();
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            expect(getHoursContainer().value).toEqual(hour.toString());
            expect(getMinutesContainer().value).toEqual(formatTimeForLess10(minute));
            expect(getSecondsContainer().value).toEqual(formatTimeForLess10(second));
        }));

        it('should show right time when change input value', fakeAsync(() => {
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            const dateStr = `2013-11-05 11:05:02`;
            fixtureInstance.startDate = dateStr;
            fixtureInstance.showSeconds = true;
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            flush();
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            const hoursContainer = getHoursContainer();
            const minutesContainer = getMinutesContainer();
            const secondsContainer = getSecondsContainer();
            const inputValue = '12';
            hoursContainer.value = inputValue;
            minutesContainer.value = inputValue;
            secondsContainer.value = inputValue;
            dispatchFakeEvent(hoursContainer, 'change');
            dispatchFakeEvent(minutesContainer, 'change');
            dispatchFakeEvent(secondsContainer, 'change');
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            flush();
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            expect(getHoursContainer().value).toEqual(inputValue);
            expect(getMinutesContainer().value).toEqual(inputValue);
            expect(getSecondsContainer().value).toEqual(inputValue);
        }));

        it('should roll each illegal time field back and mark that field invalid', fakeAsync(() => {
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            const dateStr = `2013-11-05 11:05:02`;
            fixtureInstance.startDate = dateStr;
            fixtureInstance.showSeconds = true;
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            flush();
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            const dateChangeSpy = vi.spyOn(fixtureInstance, 'onDateChange').mockReturnValue(undefined);
            const hoursContainer = getHoursContainer();
            const minutesContainer = getMinutesContainer();
            const secondsContainer = getSecondsContainer();
            hoursContainer.value = '25';
            dispatchFakeEvent(hoursContainer, 'change');
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            flush();
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            expect(dateChangeSpy).not.toHaveBeenCalled();
            expect(getHoursContainer().value).toBe('11');
            expect(getHoursContainer().classList.contains('is-invalid')).toBe(true);
            expect(getMinutesContainer().value).toBe('05');
            expect(getMinutesContainer().classList.contains('is-invalid')).toBe(false);
            expect(getSecondsContainer().value).toBe('02');

            minutesContainer.value = '115';
            dispatchFakeEvent(minutesContainer, 'change');
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            flush();
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            expect(dateChangeSpy).not.toHaveBeenCalled();
            expect(getHoursContainer().value).toBe('11');
            expect(getMinutesContainer().value).toBe('05');
            expect(getMinutesContainer().classList.contains('is-invalid')).toBe(true);
            expect(getSecondsContainer().value).toBe('02');
            expect(getSecondsContainer().classList.contains('is-invalid')).toBe(false);

            secondsContainer.value = '115';
            dispatchFakeEvent(secondsContainer, 'change');
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            flush();
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            expect(dateChangeSpy).not.toHaveBeenCalled();
            expect(getHoursContainer().value).toBe('11');
            expect(getMinutesContainer().value).toBe('05');
            expect(getSecondsContainer().value).toBe('02');
            expect(getHoursContainer().classList.contains('is-invalid')).toBe(true);
            expect(getMinutesContainer().classList.contains('is-invalid')).toBe(true);
            expect(getSecondsContainer().classList.contains('is-invalid')).toBe(true);
        }));

        it('should change half day when click meridian btn', fakeAsync(() => {
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            const dateStr = `2013-11-05 11:05`;
            fixtureInstance.startDate = dateStr;
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            flush();
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            const dateChangeSpy = vi.spyOn(fixtureInstance, 'onDateChange').mockReturnValue(undefined);
            const meridianBtn = getMeridianBtn();
            dispatchMouseEvent(meridianBtn, 'click');
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            flush();
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            expect(dateChangeSpy).toHaveBeenCalledTimes(1);
            expect(dateChangeSpy).toHaveBeenCalledWith(addHours(new Date(dateStr), 12));
        }));

        it('should show invalid behavior when change time out of max or min', fakeAsync(() => {
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            const date = new Date();
            fixtureInstance.startDate = new Date(date.getFullYear(), date.getMonth(), date.getDate(), 11, 5, 2);
            fixtureInstance.showSeconds = true;
            fixtureInstance.min = new Date(date.getFullYear(), date.getMonth(), date.getDate(), 11, 4);
            fixtureInstance.max = new Date(date.getFullYear(), date.getMonth(), date.getDate(), 11, 6);
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            flush();
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            const dateChangeSpy = vi.spyOn(fixtureInstance, 'onDateChange').mockReturnValue(undefined);
            const hoursContainer = getHoursContainer();
            hoursContainer.value = '10';
            dispatchFakeEvent(hoursContainer, 'change');
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            flush();
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            expect(dateChangeSpy).not.toHaveBeenCalled();
            expect(getHoursContainer().value).toBe('11');
            expect(getHoursContainer().classList.contains('is-invalid')).toBe(true);
            expect(getMinutesContainer().value).toBe('05');
            expect(getSecondsContainer().value).toBe('02');
        }));

        it('should roll illegal minutes back and keep a valid hour edit', fakeAsync(() => {
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            const date = new Date();
            fixtureInstance.startDate = new Date(date.getFullYear(), date.getMonth(), date.getDate(), 11, 5, 2);
            fixtureInstance.showSeconds = true;
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            flush();
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            const dateChangeSpy = vi.spyOn(fixtureInstance, 'onDateChange').mockReturnValue(undefined);
            const hoursContainer = getHoursContainer();
            hoursContainer.value = '10';
            fixtureInstance.timePicker().minutes = '66';
            dispatchFakeEvent(hoursContainer, 'change');
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            flush();
            fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
            fixture.detectChanges();
            expect(dateChangeSpy).toHaveBeenCalledTimes(1);
            const emitted = (vi.mocked(dateChangeSpy).mock.lastCall as any[])[0] as unknown as Date;
            expect(emitted.getHours()).toBe(10);
            expect(emitted.getMinutes()).toBe(5);
            expect(emitted.getSeconds()).toBe(2);
            expect(getHoursContainer().value).toBe('10');
            expect(getMinutesContainer().value).toBe('05');
        }));
    });

    function getPickerContainer(): HTMLElement {
        return debugElement.query(By.css(`.${CONTAINER_CLASS}`)).nativeElement as HTMLElement;
    }

    function getHoursContainer(): HTMLInputElement {
        const container = debugElement.query(By.css(`.${CONTAINER_CLASS} tr:nth-child(2) td:first-child input`));
        return container.nativeElement as HTMLInputElement;
    }

    function getMinutesContainer(): HTMLInputElement {
        const container = debugElement.query(By.css(`.${CONTAINER_CLASS} tr:nth-child(2) td:nth-child(3) input`));
        return container && (container.nativeElement as HTMLInputElement);
    }

    function getSecondsContainer(): HTMLInputElement {
        const container = debugElement.query(By.css(`.${CONTAINER_CLASS} tr:nth-child(2) td:nth-child(5) input`));
        return container && (container.nativeElement as HTMLInputElement);
    }

    function getHoursSpinnerArrows(): HTMLElement[] {
        return getSpinnerArrows(1);
    }

    function getMinutesSpinnerArrows(): HTMLElement[] {
        return getSpinnerArrows(3);
    }

    function getSecondsSpinnerArrows(): HTMLElement[] {
        return getSpinnerArrows(5);
    }

    function getSpinnerArrows(position: number = 1) {
        const arrowSelector = `td:nth-child(${position}) a`;
        const spinnerArrowUp: HTMLElement = debugElement.query(By.css(`.${CONTAINER_CLASS} tr:first-child ${arrowSelector}`)).nativeElement;
        const spinnerArrowDown: HTMLElement = debugElement.query(
            By.css(`.${CONTAINER_CLASS} tr:nth-child(3) ${arrowSelector}`)
        ).nativeElement;
        return [spinnerArrowUp, spinnerArrowDown];
    }

    function getMeridianBtn(): HTMLElement {
        const btn = debugElement.query(By.css(`.${CONTAINER_CLASS} tr:nth-child(2) td:last-child button`));
        return btn && (btn.nativeElement as HTMLElement);
    }

    function formatTimeForLess10(minOrSec: number): string {
        return minOrSec < 10 ? `0${minOrSec}` : minOrSec.toString();
    }
});

@Component({
    template: `
        <thy-inner-time-picker
            #timePicker
            [class]="containerClass"
            [readonlyInput]="readonly"
            [disabled]="disabled"
            [showSpinners]="showSpinners"
            [showMeridian]="showMeridian"
            [showMinutes]="showMinutes"
            [showSeconds]="showSeconds"
            [optionalSeconds]="optionalSeconds"
            [prefillSeconds]="prefillSeconds"
            [meridians]="meridians"
            [hoursPlaceholder]="hoursPlaceholder"
            [minutesPlaceholder]="minutesPlaceholder"
            [secondsPlaceholder]="secondsPlaceholder"
            [hourStep]="hourStep"
            [minuteStep]="minuteStep"
            [secondsStep]="secondsStep"
            [min]="min"
            [max]="max"
            [ngModel]="startDate"
            (ngModelChange)="onDateChange($event)"></thy-inner-time-picker>
    `,
    imports: [FormsModule, ThyTimePickerModule]
})
class ThyTestInnerTimePickerBaseComponent {
    public containerClass = CONTAINER_CLASS;

    readonly timePicker = viewChild.required<ThyInnerTimePicker>('timePicker');
    // 默认值与 timePicker 的默认值一致，见 ../time-picker.config.ts
    readonly = false;

    disabled = false;

    showSpinners = true;

    showMeridian = true;

    showMinutes = true;

    showSeconds = false;

    optionalSeconds = false;

    prefillSeconds = false;

    meridians: string[] = ['AM', 'PM'];

    hoursPlaceholder = 'HH';

    minutesPlaceholder = 'MM';

    secondsPlaceholder = 'ss';

    hourStep = 1;

    minuteStep = 5;

    secondsStep = 10;

    min!: Date;

    max!: Date;

    startDate!: string | Date;

    onDateChange(event: Event) {}
}
