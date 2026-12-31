import { MonoTypeOperatorFunction, SchedulerLike } from 'rxjs';
import { debounceTime } from 'rxjs/operators';

const debounceTimeOverrideKey = '__ngxTethysDebounceTime';

type DebounceTimeOverride = <T>(dueTime: number, scheduler?: SchedulerLike) => MonoTypeOperatorFunction<T>;

/**
 * for issue: https://github.com/angular/angular/issues/44351
 * only for test mock debounceTime
 *
 * Angular unit-test builds each spec as its own bundle, so a setup file cannot
 * replace this static method on the copy imported by the library. The override
 * lives on globalThis and is therefore visible to every bundle.
 */
export class DebounceTimeWrapper {
    public static debounceTime<T>(dueTime: number, scheduler?: SchedulerLike): MonoTypeOperatorFunction<T> {
        const override = (globalThis as unknown as Record<string, DebounceTimeOverride | undefined>)[debounceTimeOverrideKey];
        if (override) {
            return override(dueTime, scheduler);
        }
        return debounceTime(dueTime, scheduler);
    }
}
