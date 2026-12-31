---
title: 9.x Migration Guide
path: 'migration-v9'
order: 999
hidden: true
---

This document will help you upgrade from ngx-tethys 8.x to 9.x.

## Before You Start

- First, make sure Node.js >= 10.13
- Create a new branch for the upgrade, or back up your current branch
- Delete the package-lock.json file in the project

## Automatic Upgrade
 Run the `ng update ngx-tethys` command to upgrade automatically. This command mainly does the following:
- Upgrades `ngx-tethys` to version `9.x` and modifies package.json
- Automatically upgrades the dependent CDK and Angular libraries to version `9.x`
- Changes all third-level and higher entry points to second-level
- Changes all first-level and higher entry points to second-level

## Manual Upgrade
- Go to https://update.angular.io/ to upgrade the project to Angular 9
    ```
    ng update @angular/cli@^9 @angular/core@^9 @angular/cdk@^9 --force
    ```
- Change the `ngx-tethys` version to `9.0.1`
- Manually fix all breaking changes listed below

## New Features
- Added `styles/main.bundle.scss` and `styles/basic.bundle.scss` bundle files to replace `styles/index.scss` and `styles/basic.scss`; `styles/index.scss` and `styles/basic.scss` will be removed in a later major version
- Added the ng-add Schematics, allowing quick installation of `ngx-tethys` via `ng add ngx-tethys`

## Import Changes
- Change all module imports to second-level imports, for example: `import { ThyButtonModule } from "ngx-tethys/button"`
- Avoid importing from the `ngx-tethys` main entry; the main entry will be completely removed in version `10.0.0`
  ```
    import { ThyButtonModule, ThyIconModule} from "ngx-tethys";

    // Change to
    import { ThyButtonModule } from "ngx-tethys/button";
    import { ThyIconModule} from "ngx-tethys/icon";
  ```
- The `ngx-tethys/util/helpers` function entry has been removed; change imports to `ngx-tethys/util`
    ```
    import { isString } from "ngx-tethys/util/helpers";
    // Change to
    import { isString } from "ngx-tethys/util";
    ```
- util.helpers will be kept until the next major version; replace its usage with imports from "ngx-tethys/util" in advance
    ```
    import { helpers } from "ngx-tethys/util";
    helpers.isString(xxx);
    helpers.isNumber(xxx)
    // Change to
    import { isString, isNumber } from "ngx-tethys/util";
    ```
- Types such as Id, PaginationInfo, Dictionary, NumericDictionary, and IndexableObject have moved to the `ngx-tethys/types` module
    ```
    import { PaginationInfo } from "ngx-tethys/types";
    ```
- The Id and PaginationInfo types under the `ngx-tethys/store` module can no longer be used; please switch to `ngx-tethys/types`
- All directives under `directives` have moved to the `ngx-tethys/shared` module; importing them separately requires importing `ThySharedModule`

## Breaking Changes
- Completely removed the deprecated `modal`, `datepicker`, `pop-box`, and `confirm` modules; use `dialog`, `date-picker`, `popover`, and `dialog.confirm` respectively instead
- Completely removed the `ngx-bootstrap` and `ngx-sortablejs` dependencies
- Removed scrollbar styles and switched to the browser's default scrollbar styles. If you need them, import the following scrollbar styles separately in your project

    ```
    ::-webkit-scrollbar {
        width: 6px;
        height: 9px;
        -webkit-appearance: none;
    }

    ::-webkit-scrollbar-track-piece {
        background: $scrollbar-track-piece;
    }

    ::-webkit-scrollbar-thumb {
        background: $scrollbar-thumb;
        border-radius: 10px;
    }

    ::-webkit-scrollbar-thumb:vertical:hover {
        background: darken($scrollbar-thumb, 15%);
    }

    ::-webkit-scrollbar-thumb:horizontal:hover {
        background: darken($scrollbar-thumb, 15%);
    }
    ```

## Transition

- The next major version will remove the main entry, i.e. `ngx-tethys`
- The next major version will remove the `helpers` export from `util`
