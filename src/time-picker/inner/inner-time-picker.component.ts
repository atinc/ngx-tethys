import { ChangeDetectorRef, Component, computed, forwardRef, inject, input, model, OnDestroy, output, StaticProvider } from '@angular/core';

import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

import { getControlsValue } from '../time-picker-controls.util';
import { TimePickerConfig } from './inner-time-picker.config';

import { TimeChangeSource, TimePickerComponentState, TimePickerControls } from './inner-time-picker.class';

import {
    isHourInputValid,
    isInputLimitValid,
    isInputValid,
    isMinuteInputValid,
    isSecondInputValid,
    isValidDate,
    padNumber,
    parseTime
} from '../time-picker.utils';

import { Subscription } from 'rxjs';

import { ThyTimePickerStore } from './inner-time-picker.store';

export const TIMEPICKER_CONTROL_VALUE_ACCESSOR: StaticProvider = {
    provide: NG_VALUE_ACCESSOR,
    useExisting: forwardRef(() => ThyInnerTimePicker),
    multi: true
};

/**
 * @internal
 */
@Component({
    selector: 'thy-inner-time-picker',
    providers: [TIMEPICKER_CONTROL_VALUE_ACCESSOR, ThyTimePickerStore],
    templateUrl: './inner-time-picker.component.html',
    imports: []
})
export class ThyInnerTimePicker implements ControlValueAccessor, TimePickerComponentState, TimePickerControls, OnDestroy {
    private _cd = inject(ChangeDetectorRef);
    private _store = inject(ThyTimePickerStore);
    private _config = inject(TimePickerConfig);

    /** hours change step */
    readonly hourStep = input<number>(this._config.hourStep);
    /** minutes change step */
    readonly minuteStep = input<number>(this._config.minuteStep);
    /** seconds change step */
    readonly secondsStep = input<number>(this._config.secondsStep);
    /** if true hours and minutes fields will be readonly */
    readonly readonlyInput = input<boolean>(this._config.readonlyInput);
    /** if true hours and minutes fields will be disabled */
    readonly disabled = model<boolean>(this._config.disabled);
    /** if true scroll inside hours and minutes inputs will change time */
    readonly mousewheel = input<boolean>(this._config.mousewheel);
    /** if true the values of hours and minutes can be changed using the up/down arrow keys on the keyboard */
    readonly arrowKeys = input<boolean>(this._config.arrowKeys);
    /** if true spinner arrows above and below the inputs will be shown */
    readonly showSpinners = input<boolean>(this._config.showSpinners);
    /** if true meridian button will be shown */
    readonly showMeridian = input<boolean>(this._config.showMeridian);
    /** show minutes in timePicker */
    readonly showMinutes = input<boolean>(this._config.showMinutes);
    /** show seconds in timePicker */
    readonly showSeconds = input<boolean>(this._config.showSeconds);
    /** seconds input may stay empty; used when confirming second precision separately */
    readonly optionalSeconds = input(false);
    /** when true with optionalSeconds, still render seconds from the bound value */
    readonly prefillSeconds = input(false);
    /** meridian labels based on locale */
    readonly meridians = input<string[]>(this._config.meridians);
    /** minimum time user can select */
    readonly min = input<Date>(this._config.min);
    /** maximum time user can select */
    readonly max = input<Date>(this._config.max);
    /** placeholder for hours field in timePicker */
    readonly hoursPlaceholder = input<string>(this._config.hoursPlaceholder);
    /** placeholder for minutes field in timePicker */
    readonly minutesPlaceholder = input<string>(this._config.minutesPlaceholder);
    /** placeholder for seconds field in timePicker */
    readonly secondsPlaceholder = input<string>(this._config.secondsPlaceholder);
    /** timezone */
    readonly timeZone = input<string>();

    /** emits true if value is a valid date */
    readonly isValid = output<boolean>();

    readonly isEditable = computed(() => !(this.readonlyInput() || this.disabled()));

    readonly isPM = computed(() => this.showMeridian() && this.meridian === this.meridians()[1]);

    // ui variables
    hours!: string;
    minutes!: string;
    seconds!: string;
    meridian!: string;

    // min/max validation for input fields
    invalidHours = false;
    invalidMinutes = false;
    invalidSeconds = false;

    // time picker controls state
    canIncrementHours!: boolean;
    canIncrementMinutes!: boolean;
    canIncrementSeconds!: boolean;

    canDecrementHours!: boolean;
    canDecrementMinutes!: boolean;
    canDecrementSeconds!: boolean;

    canToggleMeridian!: boolean;

    // control value accessor methods
    onChange = Function.prototype;
    onTouched = Function.prototype;

    private timerPickerSubscription = new Subscription();

    private secondsTouched = false;

    private secondsCleared = false;

    constructor() {
        const _cd = this._cd;
        const _store = this._store;

        this.timerPickerSubscription.add(
            _store
                .select(state => state.value)
                .subscribe((value: Date | null) => {
                    // update UI values if date changed
                    this._renderTime(value!);
                    this.onChange(value);
                    this._store.updateControls(getControlsValue(this), this.timeZone());
                })
        );

        this.timerPickerSubscription.add(
            _store
                .select(state => state.controls)
                .subscribe((controlsState: TimePickerControls) => {
                    this.isValid.emit(isInputValid(this.hours, this.minutes, this.seconds, this.isPM()));
                    Object.assign(this, controlsState);
                    _cd.markForCheck();
                })
        );
    }

    resetValidation(): void {
        this.invalidHours = false;
        this.invalidMinutes = false;
        this.invalidSeconds = false;
    }

    prevDef($event: Event) {
        $event.preventDefault();
    }

    wheelSign($event: WheelEventInit): number {
        return Math.sign($event.deltaY!) * -1;
    }

    changeHours(step: number, source: TimeChangeSource = ''): void {
        this.resetValidation();
        this._store.changeHours({ step, source }, this.timeZone());
    }

    changeMinutes(step: number, source: TimeChangeSource = ''): void {
        this.resetValidation();
        this._store.changeMinutes({ step, source }, this.timeZone());
    }

    changeSeconds(step: number, source: TimeChangeSource = ''): void {
        this.resetValidation();
        this.secondsTouched = true;
        this.secondsCleared = false;
        this._store.changeSeconds({ step, source }, this.timeZone());
    }

    updateHours(hours: string): void {
        this.resetValidation();
        this.hours = hours;

        const isValid = isHourInputValid(this.hours, this.isPM()) && this.isValidLimit();

        if (!isValid) {
            this.invalidHours = true;
            this.isValid.emit(false);
            this.onChange(null);

            return;
        }

        this._updateTime();
    }

    updateMinutes(minutes: string) {
        this.resetValidation();
        this.minutes = minutes;

        const isValid = isMinuteInputValid(this.minutes) && this.isValidLimit();

        if (!isValid) {
            this.invalidMinutes = true;
            this.isValid.emit(false);
            this.onChange(null);

            return;
        }

        this._updateTime();
    }

    updateSeconds(seconds: string, input?: HTMLInputElement) {
        this.resetValidation();
        this.seconds = seconds;
        if (this.optionalSeconds() && !seconds.trim()) {
            this.secondsTouched = false;
            this.secondsCleared = true;
        } else if (seconds.trim()) {
            this.secondsTouched = true;
            this.secondsCleared = false;
        }

        const isValid = isSecondInputValid(this.seconds) && this.isValidLimit();

        if (!isValid) {
            const currentSeconds = this.currentSecondsText();
            this.seconds = currentSeconds;
            this.secondsTouched = true;
            this.secondsCleared = false;
            if (input) {
                input.value = currentSeconds;
            }
            this.invalidSeconds = true;
            this.isValid.emit(false);
            return;
        }

        this._updateTime();
    }

    isValidLimit(): boolean {
        return isInputLimitValid(
            {
                hour: this.hours,
                minute: this.minutes,
                seconds: this.seconds,
                isPM: this.isPM()
            },
            this.max(),
            this.min(),
            this.timeZone()
        );
    }

    _updateTime() {
        const _minutes = this.showMinutes() ? this.minutes : void 0;
        const secondsForUpdate = this.showSeconds() ? (this.seconds.trim() ? this.seconds : '0') : this.seconds;
        const secondsForValid = this.showSeconds() ? this.seconds : void 0;
        if (this.showSeconds() && this.optionalSeconds() && !this.seconds.trim()) {
            if (!isHourInputValid(this.hours, this.isPM()) || !isMinuteInputValid(this.minutes!) || !this.isValidLimit()) {
                this.isValid.emit(false);
                this.onChange(null);
                return;
            }
        } else if (!isInputValid(this.hours, _minutes, secondsForValid, this.isPM()) || !this.isValidLimit()) {
            this.isValid.emit(false);
            this.onChange(null);

            return;
        }

        this._store.setTime(
            {
                hour: this.hours,
                minute: this.minutes,
                seconds: secondsForUpdate,
                isPM: this.isPM()
            },
            this.timeZone()
        );
    }

    hasSecondsValue(): boolean {
        if (!this.showSeconds()) {
            return false;
        }
        if (this.optionalSeconds()) {
            return this.seconds.trim() !== '';
        }
        return isSecondInputValid(this.seconds);
    }

    toggleMeridian(): void {
        if (!this.showMeridian() || !this.isEditable()) {
            return;
        }

        const _hoursPerDayHalf = 12;
        this._store.changeHours({
            step: _hoursPerDayHalf,
            source: ''
        });
    }

    writeValue(obj: string | null | undefined | Date): void {
        if (obj && isValidDate(obj)) {
            this._store.writeValue(parseTime(obj, this.timeZone()));
        } else if (obj == null) {
            this.secondsTouched = false;
            this.secondsCleared = false;
            this._store.writeValue(null);
        }
    }

    registerOnChange(fn: (_: any) => {}): void {
        this.onChange = fn;
    }

    registerOnTouched(fn: () => {}): void {
        this.onTouched = fn;
    }

    setDisabledState(isDisabled: boolean): void {
        this.disabled.set(isDisabled);
        this._cd.markForCheck();
    }

    ngOnDestroy(): void {
        this.timerPickerSubscription.unsubscribe();
    }

    private currentSecondsText(): string {
        const value = this._store.snapshot.value;
        if (!value || !isValidDate(value)) {
            return '';
        }
        return padNumber(parseTime(value, this.timeZone()).getUTCSeconds());
    }

    private _renderTime(value: string | Date): void {
        if (!isValidDate(value)) {
            this.hours = '';
            this.minutes = '';
            this.seconds = '';
            this.meridian = this.meridians()[0];

            return;
        }

        const _value = parseTime(value, this.timeZone());
        const _hoursPerDayHalf = 12;
        let _hours = _value.getHours();

        if (this.showMeridian()) {
            this.meridian = this.meridians()[_hours >= _hoursPerDayHalf ? 1 : 0];
            _hours = _hours % _hoursPerDayHalf;
            // should be 12 PM, not 00 PM
            if (_hours === 0) {
                _hours = _hoursPerDayHalf;
            }
        }

        this.hours = padNumber(_hours);
        this.minutes = padNumber(_value.getMinutes());
        const hideOptionalSeconds =
            this.showSeconds() && this.optionalSeconds() && (this.secondsCleared || (!this.secondsTouched && !this.prefillSeconds()));
        this.seconds = hideOptionalSeconds ? '' : padNumber(_value.getUTCSeconds());
    }
}
