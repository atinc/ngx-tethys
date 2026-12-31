import { defineConfig } from 'vitest/config';

export default defineConfig({
    test: {
        // Specs rely on spies being restored after each test.
        restoreMocks: true,
        // CDK runs in jsdom. The suite is small, so extra workers cost more to start than they save.
        maxWorkers: 1
    }
});
