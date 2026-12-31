import { isDevMode } from '@angular/core';

const record: Record<string, boolean> = {};

const warnDeprecationKey = '__ngxTethysWarnDeprecation';

export const PREFIX = '[NGX-TETHYS]:';

/**
 * Angular unit-test builds the setup file and each spec as separate bundles,
 * so a module variable set in setup is not visible to components. The flag
 * lives on globalThis and defaults to true when unset.
 */
function isWarnDeprecationEnabled() {
    const value = (globalThis as unknown as Record<string, boolean | undefined>)[warnDeprecationKey];
    return value === undefined ? true : value;
}

function notRecorded(...args: any[]): boolean {
    const asRecord = args.reduce((acc, c) => acc + c.toString(), '');

    if (record[asRecord]) {
        return false;
    } else {
        record[asRecord] = true;
        return true;
    }
}

function consoleCommonBehavior(consoleFunc: (...args: any) => void, ...args: any[]): void {
    if (isDevMode() && notRecorded(...args)) {
        consoleFunc(...args);
    }
}

// Warning should only be printed in dev mode and only once.
export const warn = (...args: any[]) => consoleCommonBehavior((...arg: any[]) => console.warn(PREFIX, ...arg), ...args);

export function createWarnDeprecation(prefix: string): (...args: any[]) => void {
    return (...args: any[]) => {
        const stack = new Error().stack;
        return consoleCommonBehavior(
            (...arg: any[]) => {
                if (isWarnDeprecationEnabled()) {
                    console.warn(prefix, 'deprecated:', ...arg, stack);
                }
            },
            ...args
        );
    };
}

export const warnDeprecation = createWarnDeprecation(PREFIX);

// Log should only be printed in dev mode.
export const log = (...args: any[]) => {
    if (isDevMode()) {
        console.log(PREFIX, ...args);
    }
};

export function setWarnDeprecation(enabled: boolean) {
    (globalThis as unknown as Record<string, boolean>)[warnDeprecationKey] = enabled;
}
