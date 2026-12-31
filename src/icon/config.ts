const printErrorWhenNotFoundKey = '__ngxTethysPrintErrorWhenIconNotFound';

/**
 * Angular unit-test builds the setup file and each spec as separate bundles,
 * so a module variable set in setup is not visible to ThyIcon. The flag lives
 * on globalThis and defaults to true when unset.
 */
function iconPrintState(): Record<string, boolean | undefined> {
    return globalThis as unknown as Record<string, boolean | undefined>;
}

export function setPrintErrorWhenIconNotFound(value: boolean) {
    iconPrintState()[printErrorWhenNotFoundKey] = value;
}

export function getWhetherPrintErrorWhenIconNotFound() {
    const value = iconPrintState()[printErrorWhenNotFoundKey];
    return value === undefined ? true : value;
}
