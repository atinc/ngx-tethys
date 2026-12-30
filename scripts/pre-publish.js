#!/usr/bin/env node
const chalk = require('chalk');
const semver = require('semver');
const version = process.env.npm_package_version;
const publishTagName = process.env.npm_config_tag || 'latest';

if (semver.prerelease(version) && publishTagName !== 'next') {
    console.log(chalk.bgRed.black('[ERROR]'), chalk.red(`✘ Publish the prerelease version with the next tag, please use ${chalk.blue('pnpm run pub-next')}`));
    process.exit(1);
}
