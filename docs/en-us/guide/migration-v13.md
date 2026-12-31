---
title: 13.x Migration Guide
path: 'migration-v13'
order: 995
hidden: true
---

<alert>This document will help you upgrade from ngx-tethys 12.x to 13.x.</alert>

## Before You Start

- First, make sure you are using `Node.js ^14.15.0 || >>=16.10.0`
- Create a new branch for the upgrade, or back up your current branch

## Automatic Upgrade
Run the `ng update ngx-tethys` command to upgrade automatically. This command mainly handles the following:
- Upgrades `ngx-tethys` to `13.x` and updates the dependency version in package.json
- Automatically upgrades the dependent CDK and Angular libraries to `13.x` and updates their dependency versions in package.json
- Automatically changes `ngx-tethys/store` imports to `@tethys/store`
- Automatically changes `uploader` imports to `upload`
- Automatically changes `raster` imports to `grid`
- Automatically changes all primary entry imports to secondary entry imports, e.g. `import { ThyButtonModule } from "ngx-tethys";` becomes `import { ThyButtonModule } from "ngx-tethys/button";`


## Breaking Changes

- The `store` module has been removed from the component library; use `@tethys/store` instead
- The `uploader` component has been renamed to `upload`, including its folder, type definitions, and service naming
- Primary entry imports have been removed; all modules are now imported from secondary entries
- The root module `NgxTethysModule` has been removed; you need to import the specific modules individually. You can use the code snippet in `Appendix 1` directly
- The Markdown component has been removed; if you need it, copy the directives and styles from `Appendix 2` into your project
- The `Raster` module has been renamed to `Grid` and mainly provides grid system directives
- The deprecated `thySquare` property has been removed from the `thyButton` component. Buttons are square by default now, so no separate parameter is needed. It was rarely used, so no automatic Schematics migration was added; if you use it, remove it manually
- Styles in all folders other than the styles folder are no longer supported for import; only `ngx-tethys/styles/*` styles can be imported

## Sass Entry Changes
In previous versions, you could import style files from any folder directly:

```sass
@use "ngx-tethys/button/styles/button.scss";
@use "ngx-tethys/button/styles/mixin.scss";
```
Angular 13 packages use Node.js [package entry-points](https://nodejs.org/dist/latest-v16.x/docs/api/packages.html#package-entry-points) by default, which only exports public style files (`ngx-tethys/styles/*`). The usage above will report the error `SassError: Can't find stylesheet to import.` in the new version.

All `mixin`s are forwarded and re-exported through `styles/basic.scss`, so you can use them in the new way as follows:

```sass
@use "ngx-tethys/styles/basic.scss" as basic;

.example {
    @include basic.button-variant(...);
    color: basic.$gray-400;
}
```

Importing the styles of an individual component on its own is not supported by default. You can, of course, enable importing all style files by setting the `...build.options. stylePreprocessorOptions` option in `angular.json`, but this is risky because internal scss file names and paths may change.

```json
    "stylePreprocessorOptions": {
        "includePaths": ["node_modules/"]
    }
```

The officially provided entries are:

```sass
// Includes all styles
@use "ngx-tethys/styles/index.scss"; 
@use "ngx-tethys/styles/index"; 
@use "ngx-tethys"; 

// Includes all variables and mixins
@use "ngx-tethys/styles/basic.scss";
@use "ngx-tethys/styles/basic";

// Includes all variables
@use "ngx-tethys/styles/variables.scss";
@use "ngx-tethys/styles/variables";
```

## Deprecations
- The `ActionMenu` component is marked as deprecated; use the `Dropdown` component instead. It will be completely removed in a future major version

<label type="info">Appendix 1</label> List of all module definitions

```ts

import { ThyActionMenuModule } from 'ngx-tethys/action-menu';
import { ThyAffixModule } from 'ngx-tethys/affix';
import { ThyAlertModule } from 'ngx-tethys/alert';
import { ThyAnchorModule } from 'ngx-tethys/anchor';
import { ThyArrowSwitcherModule } from 'ngx-tethys/arrow-switcher';
import { ThyAutocompleteModule } from 'ngx-tethys/autocomplete';
import { ThyAvatarModule } from 'ngx-tethys/avatar';
import { ThyBackTopModule } from 'ngx-tethys/back-top';
import { ThyBadgeModule } from 'ngx-tethys/badge';
import { ThyBreadcrumbModule } from 'ngx-tethys/breadcrumb';
import { ThyButtonModule } from 'ngx-tethys/button';
import { ThyCalendarModule } from 'ngx-tethys/calendar';
import { ThyCardModule } from 'ngx-tethys/card';
import { ThyCascaderModule } from 'ngx-tethys/cascader';
import { ThyCheckboxModule } from 'ngx-tethys/checkbox';
import { ThyCollapseModule } from 'ngx-tethys/collapse';
import { ThyCopyModule } from 'ngx-tethys/copy';
import { ThyDatePickerModule } from 'ngx-tethys/date-picker';
import { ThyDateRangeModule } from 'ngx-tethys/date-range';
import { ThyDialogModule } from 'ngx-tethys/dialog';
import { ThyDividerModule } from 'ngx-tethys/divider';
import { ThyDragDropModule } from 'ngx-tethys/drag-drop';
import { ThyDropdownModule } from 'ngx-tethys/dropdown';
import { ThyEmptyModule } from 'ngx-tethys/empty';
import { ThyFlexibleTextModule } from 'ngx-tethys/flexible-text';
import { ThyFormModule } from 'ngx-tethys/form';
import { ThyFullscreenModule } from 'ngx-tethys/fullscreen';
import { ThyGuiderModule } from 'ngx-tethys/guider';
import { ThyIconModule } from 'ngx-tethys/icon';
import { ThyImageModule } from 'ngx-tethys/image';
import { ThyInputModule } from 'ngx-tethys/input';
import { ThyLabelModule } from 'ngx-tethys/label';
import { ThyLayoutModule } from 'ngx-tethys/layout';
import { ThyListModule } from 'ngx-tethys/list';
import { ThyLoadingModule } from 'ngx-tethys/loading';
import { ThyMentionModule } from 'ngx-tethys/mention';
import { ThyMenuModule } from 'ngx-tethys/menu';
import { ThyNavModule } from 'ngx-tethys/nav';
import { ThyNotifyModule } from 'ngx-tethys/notify';
import { ThyPaginationModule } from 'ngx-tethys/pagination';
import { ThyPopoverModule } from 'ngx-tethys/popover';
import { ThyProgressModule } from 'ngx-tethys/progress';
import { ThyPropertyOperationModule } from 'ngx-tethys/property-operation';
import { ThyRadioModule } from 'ngx-tethys/radio';
import { ThyGridModule } from 'ngx-tethys/grid';
import { ThyRateModule } from 'ngx-tethys/rate';
import { ThyResizableModule } from 'ngx-tethys/resizable';
import { ThyResultModule } from 'ngx-tethys/result';
import { ThySelectModule } from 'ngx-tethys/select';
import { ThySelectCommonModule, ThySharedModule } from 'ngx-tethys/shared';
import { ThySkeletonModule } from 'ngx-tethys/skeleton';
import { ThySlideModule } from 'ngx-tethys/slide';
import { ThySliderModule } from 'ngx-tethys/slider';
import { ThyStatisticModule } from 'ngx-tethys/statistic';
import { ThyStepperModule } from 'ngx-tethys/stepper';
import { ThyStrengthModule } from 'ngx-tethys/strength';
import { ThySwitchModule } from 'ngx-tethys/switch';
import { ThyTableModule } from 'ngx-tethys/table';
import { ThyTimePickerModule } from 'ngx-tethys/time-picker';
import { ThyTimelineModule } from 'ngx-tethys/timeline';
import { ThyTooltipModule } from 'ngx-tethys/tooltip';
import { ThyTransferModule } from 'ngx-tethys/transfer';
import { ThyTreeModule } from 'ngx-tethys/tree';
import { ThyTreeSelectModule } from 'ngx-tethys/tree-select';
import { ThyUploadModule } from 'ngx-tethys/upload';
import { warnDeprecation } from 'ngx-tethys/util';
import { ThyVoteModule } from 'ngx-tethys/vote';
import { ThyInputNumberModule } from 'ngx-tethys/input-number';
import { ThySegmentModule } from 'ngx-tethys/segment';
import { ThyTabsModule } from 'ngx-tethys/tabs';

const TETHYS_MODULES = [
    ThyLayoutModule,
    ThyButtonModule,
    ThyBackTopModule,
    ThyIconModule,
    ThyImageModule,
    ThyPopoverModule,
    ThyBadgeModule,
    ThyTableModule,
    ThyGridModule,
    ThyAvatarModule,
    ThyLabelModule,
    ThyNavModule,
    ThyMenuModule,
    ThyPaginationModule,
    ThyNotifyModule,
    ThyCardModule,
    ThyLoadingModule,
    ThyAlertModule,
    ThyActionMenuModule,
    ThyTreeModule,
    ThyEmptyModule,
    ThySwitchModule,
    ThyTransferModule,
    ThyStrengthModule,
    ThyFormModule,
    ThyInputModule,
    ThyInputNumberModule,
    ThyDropdownModule,
    ThyCopyModule,
    ThyCheckboxModule,
    ThySelectModule,
    ThySlideModule,
    ThyRadioModule,
    ThySelectModule,
    ThyPropertyOperationModule,
    ThyUploadModule,
    ThyDateRangeModule,
    ThySharedModule,
    ThyListModule,
    ThyTreeSelectModule,
    ThyStepperModule,
    ThyCascaderModule,
    ThyDialogModule,
    ThyTooltipModule,
    ThyProgressModule,
    ThyBreadcrumbModule,
    ThyArrowSwitcherModule,
    ThyFlexibleTextModule,
    ThyDragDropModule,
    ThySelectCommonModule,
    ThySkeletonModule,
    ThyVoteModule,
    ThyResultModule,
    ThyMentionModule,
    ThyDatePickerModule,
    ThyTimelineModule,
    ThyDividerModule,
    ThyTimePickerModule,
    ThyStatisticModule,
    ThyAutocompleteModule,
    ThyAnchorModule,
    ThyAffixModule,
    ThySliderModule,
    ThyCalendarModule,
    ThyFullscreenModule,
    ThyGuiderModule,
    ThyResizableModule,
    ThyCollapseModule,
    ThyRateModule,
    ThySegmentModule,
    ThyTabsModule
];
```

<label type="info">Appendix 2</label> List of Markdown styles and directives
- [markdown/markdown.scss](https://github.com/atinc/ngx-tethys/blob/v12.x/src/markdown/markdown.scss)
- [thy-markdown-parser.directive.ts](https://github.com/atinc/ngx-tethys/blob/v12.x/src/markdown/thy-markdown-parser.directive.ts)
- [thy-markdown-parser.service.ts](https://github.com/atinc/ngx-tethys/blob/v12.x/src/markdown/thy-markdown-parser.service.ts)
- [thy-markdown-text-parser.directive.ts](https://github.com/atinc/ngx-tethys/blob/v12.x/src/markdown/thy-markdown-text-parser.directive.ts)
