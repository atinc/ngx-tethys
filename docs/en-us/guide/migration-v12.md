---
title: 12.x Migration Guide
path: 'migration-v12'
order: 996
hidden: true
---

This document will help you upgrade from ngx-tethys 11.x to 12.x.

## Before You Start

- First, make sure `Node.js >= 12.14`
- Create a new branch for the upgrade, or back up your current branch

## Automatic Upgrade
 Run the `ng update ngx-tethys` command to upgrade automatically. This command mainly does the following:
- Upgrades `ngx-tethys` to version `12.x` and modifies package.json.
- Automatically upgrades the dependent CDK and Angular libraries to version `12.x`.

## Breaking Changes
- Renamed the `thy-grid` component to `thy-table` and `thy-grid-column` to `thy-table-column`. Replace `ThyGridModule` references in code with `ThyTableModule`, and other `ThyGrid*` type definitions with `ThyTable*`.
- In the `thy-alert` component, the deprecated `*-week` values for the `thyType` option must be changed to `*-weak`.

## Transition
- `ngx-tethys` now uses the new [Sass module system](https://sass-lang.com/blog/the-module-system-is-launched) internally. You can use `@use` to reference variables, functions, and mixins from the component library.
- For state management, use [@tethys/store](https://github.com/tethys-org/store) instead of ngx-tethys/store.
