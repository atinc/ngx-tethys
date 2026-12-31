import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vitest/config';

const repoRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..');

export default defineConfig({
    root: repoRoot,
    test: {
        environment: 'node',
        globals: true,
        // Schematic factories resolve collection paths to compiled JavaScript.
        include: ['dist/tethys/schematics/**/*.spec.js']
    }
});
