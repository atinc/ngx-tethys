#!/usr/bin/env node

const { spawnSync } = require('child_process');
const semver = require('semver');

const packageJson = require(process.cwd() + '/package.json');
const prereleaseTag = semver.prerelease(packageJson.version);
const args = ['publish'];

if (prereleaseTag) {
    const configuredTag = process.env.npm_config_tag;
    const tag = configuredTag && configuredTag !== 'latest' ? configuredTag : 'next';
    args.push('--tag', tag);
}

const extraArgs = process.argv.slice(2);
if (extraArgs.length) {
    args.push(...extraArgs);
}

const npm = process.platform === 'win32' ? 'npm.cmd' : 'npm';
const result = spawnSync(npm, args, { stdio: 'inherit' });

if (result.error) {
    throw result.error;
}

process.exit(result.status === null ? 1 : result.status);
