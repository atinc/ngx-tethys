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
import { TinyDate } from 'ngx-tethys/util';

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

    private blockConfirm = false;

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

    prevDef($event: Event) {
        $event.preventDefault();
    }

    wheelSign($event: WheelEventInit): number {
        return Math.sign($event.deltaY!) * -1;
    }

    changeHours(step: number, source: TimeChangeSource = ''): void {
        this.invalidHours = false;
        this._store.changeHours({ step, source }, this.timeZone());
    }

    changeMinutes(step: number, source: TimeChangeSource = ''): void {
        this.invalidMinutes = false;
        this._store.changeMinutes({ step, source }, this.timeZone());
    }

    changeSeconds(step: number, source: TimeChangeSource = ''): void {
        this.invalidSeconds = false;
        this.secondsTouched = true;
        this.secondsCleared = false;
        this._store.changeSeconds({ step, source }, this.timeZone());
    }

    updateHours(event: Event): void {
        const input = event.target as HTMLInputElement;
        this.hours = input.value;
        this.applyField('hours', input, isHourInputValid(this.hours, this.isPM()));
    }

    updateMinutes(event: Event): void {
        const input = event.target as HTMLInputElement;
        this.minutes = input.value;
        this.applyField('minutes', input, isMinuteInputValid(this.minutes));
    }

    updateSeconds(event: Event): void {
        const input = event.target as HTMLInputElement;
        const previousTouched = this.secondsTouched;
        const previousCleared = this.secondsCleared;
        this.seconds = input.value;
        const emptyOptional = this.optionalSeconds() && !this.seconds.trim();
        if (emptyOptional) {
            this.secondsTouched = false;
            this.secondsCleared = true;
        } else if (this.seconds.trim()) {
            this.secondsTouched = true;
            this.secondsCleared = false;
        }
        if (!(emptyOptional || isSecondInputValid(this.seconds)) || !this.commitTime()) {
            this.secondsTouched = previousTouched;
            this.secondsCleared = previousCleared;
            this.rejectField('seconds', input);
            return;
        }
        this.markFieldInvalid('seconds', false);
        this.writeInputValue(input, this.seconds);
    }

    focusSeconds(): void {
        if (!this.showSeconds() || !this.optionalSeconds() || !this.isEditable()) {
            return;
        }
        if ((this.seconds ?? '').trim()) {
            return;
        }

        const previousSeconds = this.seconds;
        const previousTouched = this.secondsTouched;
        const previousCleared = this.secondsCleared;
        this.seconds = padNumber(new TinyDate(undefined, this.timeZone()).getSeconds());
        this.secondsTouched = true;
        this.secondsCleared = false;
        this.invalidSeconds = false;
        if (!this.commitTime()) {
            this.seconds = previousSeconds;
            this.secondsTouched = previousTouched;
            this.secondsCleared = previousCleared;
            this._cd.markForCheck();
            return;
        }
        this._cd.markForCheck();
    }

    blurSeconds(): void {
        if (!this.showSeconds() || !this.optionalSeconds() || !this.isEditable()) {
            return;
        }
        if ((this.seconds ?? '').trim()) {
            return;
        }
        this.seconds = '';
        this.secondsTouched = false;
        this.secondsCleared = true;
        this.commitTime();
        this._cd.markForCheck();
    }

    validateFields(): boolean {
        const committed = this.committedFields();
        const secondsText = this.seconds ?? '';
        const optionalEmptySeconds = this.showSeconds() && this.optionalSeconds() && !secondsText.trim();
        const hoursValid = isHourInputValid(this.hours, this.isPM());
        const minutesValid = !this.showMinutes() || isMinuteInputValid(this.minutes);
        const secondsValid = !this.showSeconds() || optionalEmptySeconds || isSecondInputValid(secondsText);
        if (!hoursValid) {
            this.hours = committed.hours;
            this.invalidHours = true;
        }
        if (!minutesValid) {
            this.minutes = committed.minutes;
            this.invalidMinutes = true;
        }
        if (!secondsValid) {
            this.seconds = committed.seconds;
            this.invalidSeconds = true;
        }
        if (!hoursValid || !minutesValid || !secondsValid) {
            this._cd.markForCheck();
            return false;
        }
        return true;
    }

    shouldBlockConfirm(): boolean {
        const blocked = this.blockConfirm;
        this.blockConfirm = false;
        return blocked;
    }

    private commitTime(): boolean {
        const next = this.valuesForCommit();
        if (
            !isInputLimitValid(
                { hour: next.hour, minute: next.minute, seconds: next.seconds, isPM: this.isPM() },
                this.max(),
                this.min(),
                this.timeZone()
            )
        ) {
            return false;
        }
        this._store.setTime({ hour: next.hour, minute: next.minute, seconds: next.seconds, isPM: this.isPM() }, this.timeZone());
        return true;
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

    private writeInputValue(input: HTMLInputElement, value: string): void {
        input.value = value ?? '';
        this._cd.markForCheck();
    }

    private committedFields(): { hours: string; minutes: string; seconds: string } {
        const value = this._store.snapshot.value;
        if (!value || !isValidDate(value)) {
            return { hours: '', minutes: '', seconds: '' };
        }

        return this.displayedClock(parseTime(value, this.timeZone()));
    }

    private valuesForCommit(): { hour: string; minute: string; seconds: string } {
        const committed = this.committedFields();
        const secondsText = this.seconds ?? '';
        const hour = isHourInputValid(this.hours, this.isPM()) ? this.hours : committed.hours;
        const minute = !this.showMinutes() || isMinuteInputValid(this.minutes) ? this.minutes : committed.minutes;
        let seconds = secondsText;
        if (this.showSeconds()) {
            const optionalEmpty = this.optionalSeconds() && !secondsText.trim();
            if (optionalEmpty) {
                seconds = '0';
            } else if (!isSecondInputValid(secondsText)) {
                seconds = committed.seconds.trim() ? committed.seconds : '0';
            }
        }
        return { hour, minute, seconds };
    }

    private applyField(field: 'hours' | 'minutes' | 'seconds', input: HTMLInputElement, valid: boolean): void {
        if (!valid || !this.commitTime()) {
            this.rejectField(field, input);
            return;
        }
        this.markFieldInvalid(field, false);
        this.writeInputValue(input, this[field]);
    }

    private rejectField(field: 'hours' | 'minutes' | 'seconds', input: HTMLInputElement): void {
        this.markFieldInvalid(field);
        this.revertField(field, input);
        this.blockConfirm = true;
        queueMicrotask(() => {
            this.blockConfirm = false;
        });
    }

    private revertField(field: 'hours' | 'minutes' | 'seconds', input: HTMLInputElement): void {
        const committed = this.committedFields();
        const previous = committed[field];
        if (field === 'hours') {
            this.hours = previous;
        } else if (field === 'minutes') {
            this.minutes = previous;
        } else {
            this.seconds = previous;
            if (!previous.trim()) {
                this.secondsTouched = false;
                this.secondsCleared = this.optionalSeconds();
            }
        }
        this.writeInputValue(input, previous);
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
        if (this.showMeridian()) {
            this.meridian = this.meridians()[_value.getHours() >= 12 ? 1 : 0];
        }
        const displayed = this.displayedClock(_value);
        this.hours = displayed.hours;
        this.minutes = displayed.minutes;
        this.seconds = displayed.seconds;
    }

    private displayedClock(value: Date): { hours: string; minutes: string; seconds: string } {
        let hours = value.getHours();
        if (this.showMeridian()) {
            hours = hours % 12 || 12;
        }
        const hideOptionalSeconds =
            this.showSeconds() && this.optionalSeconds() && (this.secondsCleared || (!this.secondsTouched && !this.prefillSeconds()));
        return {
            hours: padNumber(hours),
            minutes: padNumber(value.getMinutes()),
            seconds: hideOptionalSeconds ? '' : padNumber(value.getSeconds())
        };
    }

    private markFieldInvalid(field: 'hours' | 'minutes' | 'seconds', invalid = true): void {
        if (field === 'hours') {
            this.invalidHours = invalid;
        } else if (field === 'minutes') {
            this.invalidMinutes = invalid;
        } else {
            this.invalidSeconds = invalid;
        }
    }
}
