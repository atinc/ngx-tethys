import { defineConfig } from 'vitest/config';

export default defineConfig({
    test: {
        // Jasmine restores spies after each spec. Vitest keeps them unless restored explicitly.
        restoreMocks: true,
        browser: {
            screenshotFailures: false
        }
    }
});
