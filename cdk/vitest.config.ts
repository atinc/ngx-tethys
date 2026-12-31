import { defineConfig } from 'vitest/config';

export default defineConfig({
    test: {
        // Jasmine restores spies after each spec. Vitest keeps them unless restored explicitly.
        restoreMocks: true,
        // CDK runs in jsdom. The suite is small, so extra workers cost more to start than they save.
        maxWorkers: 1
    }
});
