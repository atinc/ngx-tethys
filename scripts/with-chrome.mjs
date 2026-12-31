import { spawnSync } from 'node:child_process';
import { existsSync } from 'node:fs';

const candidates = [
    process.env.CHROME_BIN,
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/Applications/Chromium.app/Contents/MacOS/Chromium',
    '/usr/bin/google-chrome',
    '/usr/bin/google-chrome-stable',
    '/usr/bin/chromium',
    '/usr/bin/chromium-browser'
].filter(Boolean);

const chrome = candidates.find(candidate => existsSync(candidate));
if (chrome) {
    process.env.CHROME_BIN = chrome;
}

// Spec tsconfigs use isolatedModules, so the unit-test build can skip the discarded semantic walk.
process.env.NG_BUILD_TYPE_CHECK = '0';

const [command, ...args] = process.argv.slice(2);
if (!command) {
    console.error('Usage: node scripts/with-chrome.mjs <command> [...args]');
    process.exit(1);
}

const result = spawnSync(command, args, {
    stdio: 'inherit',
    env: process.env,
    shell: process.platform === 'win32'
});

process.exit(result.status ?? 1);
