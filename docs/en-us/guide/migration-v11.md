---
title: 11.x Migration Guide
path: 'migration-v11'
order: 997
hidden: true
---

This document will help you upgrade from ngx-tethys 10.x to 11.x.

## Before You Start

- First, make sure `Node.js >= 12.14`
- Create a new branch for the upgrade, or back up your current branch

## Automatic Upgrade
 Run the `ng update ngx-tethys` command to upgrade automatically. This command mainly does the following:
- Upgrades `ngx-tethys` to version `11.x` and modifies package.json.
- Automatically upgrades the dependent CDK and Angular libraries to version `11.x`.
- Renames the `thy-grid` component to `thy-table` and `thy-grid-column` to `thy-table-column`. Replace `ThyGridModule` references in code with `ThyTableModule`, and other `ThyGrid*` type definitions with `ThyTable*`.

## Breaking Changes
- Renamed the `thy-grid` component to `thy-table` and `thy-grid-column` to `thy-table-column`. Replace `ThyGridModule` references in code with `ThyTableModule`, and other `ThyGrid*` type definitions with `ThyTable*`. The automatic upgrade command handles these changes.
- In the `thy-badge` component, `thyColor` must be changed to `thyBackgroundColor`.
- In the `thy-card-content` component, `thyAlign` must be removed.
- In the `thy-dialog-footer` component, `thyShowBorderTop` must be changed to `thyDivided`.
- In the `thy-selection-list` component, `thyFirstItemDefaultActive` must be changed to `thyAutoActiveFirstItem`.
- In the `ThyNotifyService` service, `removeItemById()` must be changed to `removeNotifyById()`.
- The `ThyNotifyOption` type must be changed to `ThyNotifyOptions`.
- In the `ThySlideConfig` type, `key` must be changed to `id` and `class` must be changed to `panelClass`.
- In the `ThySlideService` service, `show()` must be changed to `open()` and `hide()` must be changed to `close()`.
- Button component style variables changed:
  ``` css
  $btn-border-radius: 1.25rem !default;
  $btn-border-radius-lg: 1.65rem !default;
  $btn-border-radius-sm: 1rem !default;
  $btn-border-radius-xs: 0.75rem !default;
  ```
  changed to
  ```css
  $btn-border-radius: 4px !default;
  $btn-border-radius-lg: 4px !default;
  $btn-border-radius-sm: 4px !default;
  $btn-border-radius-xs: 4px !default;
  ```
