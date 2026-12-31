---
title: 21.x Migration Guide
path: 'migration-v21'
order: 986
---

<alert>This document will help you upgrade from ngx-tethys 20.x to 21.x.</alert>

## Before You Start

- First, make sure you are using `Node.js ^20.19.0 || ^22.12.0 || >=24.0.0`
- Create a new branch for the upgrade, or back up your current branch

## Automatic Upgrade
Run the `ng update ngx-tethys` command to upgrade automatically. This command mainly handles the following:
- Upgrades `ngx-tethys` to `21.x` and updates the dependency version in package.json
- Automatically upgrades the dependent CDK and Angular libraries to `21.x` and updates their dependency versions in package.json

## Notes
- The `ngx-tethys/drag-drop（ThyDragDropModule）` module has been completely removed; use the drag-and-drop capabilities provided by `@angular/cdk/drag-drop` instead.
- The `isActive` variable of the `thyNavItem` directive has changed from `boolean` to `Signal<boolean>`; where the value is read, change isActive to `isActive()`.
- The `collapseMotion` animation directive is marked as deprecated; use `thyAnimationCollapse` instead.
- The `fadeMotion`, `scaleXMotion`, `scaleYMotion`, and `scaleMotion` animation directives are marked as deprecated; use Angular's new animation APIs `animate.enter` and `animate.leave` instead. See https://angular.dev/guide/animations .
