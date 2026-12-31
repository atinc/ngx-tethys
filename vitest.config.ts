import { defineConfig } from 'vitest/config';

export default defineConfig({
    test: {
        // Specs rely on spies being restored after each test.
        restoreMocks: true,
        browser: {
            screenshotFailures: false
        }
    }
});
