---
title: 17.x Migration Guide
path: 'migration-v17'
order: 990
hidden: true
---

<alert>This document will help you upgrade ngx-tethys and @tethys/cdk from 16.x to 17.x.</alert>

## Before You Start

- First, make sure you are using `Node.js >= 18.10.0`
- Create a new branch for the upgrade, or back up your current branch

## Automatic Upgrade
Run the `ng update ngx-tethys` command to upgrade automatically. This command mainly handles the following:
- Upgrades `ngx-tethys` to `17.x` and updates the dependency version in package.json.
- Automatically upgrades the dependent CDK and Angular libraries to `17.x` and updates their dependency versions in package.json.
- Removes the Component suffix from standalone components, e.g. changes `ThyButtonComponent` to `ThyButton`.
- Renames the "native select component" class from `ThySelectComponent` to `ThyNativeSelect`, with its selector changed from `thy-select` to `thy-native-select`.
- Renames the "custom select component" class from `ThySelectCustomComponent` to `ThySelect`, with its selector changed from `thy-custom-select` to `thy-select`.
- Renames the `DialogHeaderComponent`, `DialogBodyComponent`, and `DialogFooterComponent` component classes to `ThyDialogHeader`, `ThyDialogBody`, and `ThyDialogFooter`.
- Changes the input parameter of the `thy-range-picker` component and `thyRangePicker` directive from `thyShortcutRanges` to `thyShortcutPresets`.
- Changes the output parameter of the `thyDatePicker`, `thyRangePicker`, `thy-date-picker`, `thy-week-picker`, `thy-month-picker`, `thy-quarter-picker`, `thy-year-picker`, and `thy-range-picker` directives and components from `thyShortcutValueChange` to `thyDateChange`.
- Renames the `ThyShortcutRange` interface to `ThyShortcutPreset`.
- Renames the `ThyShortcutValueChange` interface to `ThyDateChangeEvent`.
- Renames the `PanelMode` type to `ThyPanelMode`.
- Renames the `RangeEntry` type to `ThyDateRangeEntry`.


## Breaking Changes
- The input parameter of the `thy-range-picker` component and `thyRangePicker` directive changed from `thyShortcutRanges` to `thyShortcutPresets`.
- The output parameter of the `thyDatePicker`, `thyRangePicker`, `thy-date-picker`, `thy-week-picker`, `thy-month-picker`, `thy-quarter-picker`, `thy-range-picker`, and `thy-year-picker` directives and components changed from `thyShortcutValueChange` to `thyDateChange`.
- The `ThyShortcutRange` interface changed to `ThyShortcutPreset`.
- The `ThyShortcutValueChange` interface changed to `ThyDateChangeEvent`.
<br/>The four changes above involve data structure changes. If you use any of them, check your code and fix it manually according to the error messages.
