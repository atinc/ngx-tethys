---
title: 22.x Migration Guide
path: 'migration-v22'
order: 985
---

<alert>This document will help you upgrade from ngx-tethys 21.x to 22.x.</alert>

## Before You Begin

- First, make sure you are on `Node.js ^22.22.3 || ^24.15.0 || >=26.0.0`
- Upgrade Angular to `^22.0.0` (`@angular/core`, `@angular/cdk`, etc. must be upgraded together)
- Upgrade TypeScript to `~6.0` (required by Angular 22)
- Create a new branch for the upgrade, or back up your current branch

## Automatic Upgrade

Run `ng update ngx-tethys` to upgrade automatically. This command will:

- Upgrade `ngx-tethys` and its dependent CDK and Angular libraries to `22.x`, and update `package.json`
- Run schematics to automatically migrate templates, styles, and TypeScript code (see the **Automatic Migration** subsections below for details on each component)

If you have already upgraded the dependencies manually, or only need to re-run the code migration, run the following separately:

```bash
ng generate ngx-tethys:migrate-22
```

This command only runs the v22 code migration and does not modify dependency versions in `package.json`.

## Breaking Changes

The following lists **Breaking Changes** and **Automatic Migration** by component.

---

### 1. thy-button (`thyButton` directive)

**Breaking Changes**

- Default size changed from 36px to md (32px); set `thySize="lg"` if you need to keep the 36px look
- Added `thyAppearance` (`fill` / `outline` / `link`); `thyButton` now only represents color (`default` / `primary` / `info` / `warning` / `danger` / `success`)
- Old composite types need to be split as follows:

| Old `thyButton` / `thyType` | New usage |
|---------------------------|--------|
| `outline-primary` | `thyAppearance="outline" thyButton="primary"` |
| `outline-default` | `thyAppearance="outline" thyButton="default"` |
| `link-secondary` | `thyAppearance="link" thyButton="default"` |
| `link` | `thyAppearance="link" thyButton="primary"` |
| `link-danger` and other `link-*` | `thyAppearance="link" thyButton="{color}"` |
| `secondary` | `thyButton="primary"` |
| `primary-square` and other `*-square` | Remove `-square` (e.g. `primary-square` → `primary`) |
| `link-danger-weak` | `class="link-danger-weak"` (not a Button API) |

- Size type `ButtonGroupSize` renamed to `ThyButtonSize`


**Deprecated, will be removed completely in v23**
- `thyType` on the `thy-button` component is deprecated, use `thyColor`; `ThyButtonType` is deprecated, use `ThyButtonColor`

**Automatic Migration**

- If `thySize` is not set, add back `thySize="lg"`; replace `thySize="default"` / `thySize=""` with `thySize="lg"`
- Rewrite old composite `thyButton` / `thyType` to `thyAppearance` + color type; strip the `-square` suffix from `*-square`; change `link-danger-weak` to a CSS class
- In TypeScript, `ButtonGroupSize` → `ThyButtonSize`
- On `thy-button`, `thyType` → `thyColor`
- In TypeScript, `ThyButtonType` → `ThyButtonColor`

---

### 2. thy-button-group

**Breaking Changes**

- Default size changed from 36px to md (32px); set `thySize="lg"` if you need to keep the 36px look

**Deprecated, will be removed completely in v23**
- `ButtonGroupType` is deprecated, use `ThyButtonGroupAppearance`
- `thyType` is deprecated, use `thyAppearance`; mapping as follows:

| Old `thyType` | New usage |
|--------------|--------|
| `outline-default` | `thyAppearance="outline"` |
| `outline-primary` | `thyAppearance="outline"`, add `thyButton="primary"` / `thyColor="primary"` to child buttons |
| `primary` | `thyAppearance="fill"`, add `thyButton="primary"` to child buttons (preserves the original `btn-group-primary` look) |

**Automatic Migration**

- If `thySize` is not set, add back `thySize="lg"`; replace `thySize="default"` / `thySize=""` with `thySize="lg"`
- `thyType` → `thyAppearance` (values mapped per the table above; for `outline-primary` / `primary`, `thyButton="primary"` will be added to child buttons)

---

### 3. thy-button-icon (`thyButtonIcon` directive)

**Breaking Changes**

- Default size changed from 36px to md (32px); set `thySize="lg"` if you need to keep the 36px look

**Automatic Migration**

- If `thySize` is not set, add back `thySize="lg"`; replace `thySize="default"` / `thySize=""` with `thySize="lg"`

---

### 4. thy-input

**Breaking Changes**

- Default size changed from 36px to md (32px); set `thySize="lg"` if you need to keep the 36px look
- `type` renamed to `thyType`
- `placeholder` renamed to `thyPlaceholder`
- Size types `InputSize` and `ThyInputSize` renamed to `ThyFormControlSize`

**Automatic Migration**

- If `thySize` is not set, add back `thySize="lg"`; replace `thySize="default"` / `thySize=""` with `thySize="lg"`
- `type` → `thyType`; `placeholder` → `thyPlaceholder`
- In TypeScript, `InputSize` / `ThyInputSize` → `ThyFormControlSize`

---

### 5. thy-input-search

**Breaking Changes**

- Default size changed from 36px to md (32px); set `thySize="lg"` if you need to keep the 36px look
- `placeholder` renamed to `thyPlaceholder`
- Output `(clear)` renamed to `(thyClear)`

**Automatic Migration**

- If `thySize` is not set, add back `thySize="lg"`; replace `thySize="default"` / `thySize=""` with `thySize="lg"`
- `placeholder` → `thyPlaceholder`; `(clear)` → `(thyClear)`

---

### 6. thy-input-number / thy-input-group

**Breaking Changes**

- Default size changed from 36px to md (32px); set `thySize="lg"` if you need to keep the 36px look
- `thy-input-group` no longer supports the `xs` size (options: `sm` / `md` / `lg`)
- Size type `InputGroupSize` renamed to `ThyInputGroupSize`

**Automatic Migration**

- If `thySize` is not set, add back `thySize="lg"`; replace `thySize="default"` / `thySize=""` with `thySize="lg"`
- In TypeScript, `InputGroupSize` → `ThyInputGroupSize`

---

### 7. thyInput directive

**Breaking Changes**

- Default size changed from 36px to md (32px); set `thySize="lg"` if you need to keep the 36px look
- Still uses the native HTML `placeholder`, unaffected by the `thyPlaceholder` rename

**Automatic Migration**

- If `thySize` is not set, add back `thySize="lg"`; replace `thySize="default"` / `thySize=""` with `thySize="lg"`

---

### 8. thy-select-control (`thySelectControl` directive)

**Breaking Changes**

- Default size changed from 36px to md (32px); set `thySize="lg"` if you need to keep the 36px look
- Size type `SelectControlSize` renamed to `ThyFormControlSize`

**Deprecated, will be removed completely in v23**

- `thyBorderless` is deprecated, use `thyAppearance="ghost"`
- `thyShowSearch` is deprecated, use `thySearchable`
- `thyAllowClear` is deprecated, use `thyClearable`
- `thyIsMultiple` is deprecated, use `thyMultiple`
- `thyOnSearch` is deprecated, use `thyInputChange`
- `(thyOnRemove)` / `(thyOnClear)` / `(thyOnBlur)` are deprecated, use `(thyRemove)` / `(thyClear)` / `(thyBlur)`

**Automatic Migration**

- If `thySize` is not set, add back `thySize="lg"`; replace `thySize="default"` / `thySize=""` with `thySize="lg"`
- In TypeScript, `SelectControlSize` → `ThyFormControlSize`
- `thyBorderless` / `thyBorderless="true"` / `[thyBorderless]="true"` → `thyAppearance="ghost"`; remove `thyBorderless="false"` / `[thyBorderless]="false"` directly; if `thyAppearance` is already set, only remove `thyBorderless`
- `thyShowSearch` → `thySearchable`; `thyAllowClear` → `thyClearable`; `thyIsMultiple` → `thyMultiple`
- `(thyOnSearch)` → `(thyInputChange)`; `(thyOnRemove)` → `(thyRemove)`; `(thyOnClear)` → `(thyClear)`; `(thyOnBlur)` → `(thyBlur)`

---

### 9. thy-select / thy-custom-select / thy-native-select

**Breaking Changes**

- Default size changed from 36px to md (32px); set `thySize="lg"` if you need to keep the 36px look (applies to all three)
- `thyPlaceHolder` renamed to `thyPlaceholder` (`thy-select` / `thy-custom-select`)

**Deprecated, will be removed completely in v23**

`thy-select` / `thy-custom-select`:

- `thyBorderless` is deprecated, use `thyAppearance="ghost"`
- `thyMode` is deprecated, use `thyMultiple`
- TypeScript type `SelectMode` is deprecated, use `boolean` with `thyMultiple` instead of `'multiple' | ''`
- `thyShowSearch` is deprecated, use `thySearchable`
- `thyServerSearch` is deprecated, use `thyServerSearchable`
- `thyAllowClear` is deprecated, use `thyClearable`
- `thyLoadState` is deprecated, use `thyLoading` (defaults to `false`, meaning not loading; opposite of the old property's semantics)
- `thyEmptySearchMessageText` is deprecated, use `thySearchEmptyText`
- `thyOnSearch` is deprecated, use `thyInputChange`
- `thyOnScrollToBottom` is deprecated, use `thyScrollToBottom`
- `thyOnExpandStatusChange` is deprecated, use `thyExpandStatusChange`

`thy-native-select`:

- `thyAllowClear` is deprecated, use `thyClearable`

**Automatic Migration**

- If `thySize` is not set, add back `thySize="lg"`; replace `thySize="default"` / `thySize=""` with `thySize="lg"`
- `thyPlaceHolder` → `thyPlaceholder` (`thy-select` / `thy-custom-select`)
- `thyBorderless` / `thyBorderless="true"` / `[thyBorderless]="true"` → `thyAppearance="ghost"`; remove `thyBorderless="false"` / `[thyBorderless]="false"` directly; if `thyAppearance` is already set, only remove `thyBorderless` (`thy-select` / `thy-custom-select` and `thySelectControl`)
- `thyMode="multiple"` / `[thyMode]="'multiple'"` → `thyMultiple`; remove other `thyMode` values directly; `[thyMode]="mode"` → `[thyMultiple]="mode === 'multiple'"`
- `thyShowSearch` → `thySearchable`; `thyServerSearch` → `thyServerSearchable`; `thyAllowClear` → `thyClearable`; `thyEmptySearchMessageText` → `thySearchEmptyText` (`thy-select` / `thy-custom-select`; `thyAllowClear` → `thyClearable` also applies to `thy-native-select`)
- `thyLoadState="false"` / `[thyLoadState]="false"` → `thyLoading`; remove `thyLoadState="true"` / `[thyLoadState]="true"` directly; `[thyLoadState]="loadState"` → `[thyLoading]="!(loadState)"` (`thy-select` / `thy-custom-select`
- `thyOnSearch` → `thyInputChange`; `thyOnScrollToBottom` → `thyScrollToBottom`; `thyOnExpandStatusChange` → `thyExpandStatusChange` (`thy-select` / `thy-custom-select`)

---

### 10. thy-tree-select

**Breaking Changes**

- Default size changed from 36px to md (32px); set `thySize="lg"` if you need to keep the 36px look
- Remove `thyIconType` and type `ThyTreeSelectType`

**Deprecated, will be removed completely in v23**

- `thyShowSearch` is deprecated, use `thySearchable`
- `thyServerSearch` is deprecated, use `thyServerSearchable`
- `thyAllowClear` is deprecated, use `thyClearable`
- `thyLoadState` is deprecated, use `thyLoading` (defaults to `false`, meaning not loading; opposite of the old property's semantics)
- `thyOnSearch` is deprecated, use `thyInputChange`

**Automatic Migration**

- If `thySize` is not set, add back `thySize="lg"`; replace `thySize="default"` / `thySize=""` with `thySize="lg"`
- Remove `thyIconType` and `ThyTreeSelectType`
- `thyShowSearch` → `thySearchable`; `thyServerSearch` → `thyServerSearchable`; `thyAllowClear` → `thyClearable`
- `thyLoadState="false"` / `[thyLoadState]="false"` → `thyLoading`; remove `thyLoadState="true"` / `[thyLoadState]="true"` directly; `[thyLoadState]="loadState"` → `[thyLoading]="!(loadState)"`
- `thyOnSearch` → `thyInputChange`

---

### 11. thy-cascader (`thy-cascader` directive)

**Breaking Changes**

- Default size changed from 36px to md (32px); set `thySize="lg"` if you need to keep the 36px look

**Deprecated, will be removed completely in v23**

- `thyShowSearch` is deprecated, use `thySearchable`
- `thyOnSearch` is deprecated, use `thyInputChange`

**Automatic Migration**

- If `thySize` is not set, add back `thySize="lg"`; replace `thySize="default"` / `thySize=""` with `thySize="lg"`
- `thyShowSearch` → `thySearchable`
- `thyOnSearch` → `thyInputChange`

---

### 12. thy-date-picker / thy-range-picker / thy-month-picker / thy-quarter-picker / thy-week-picker / thy-year-picker

**Breaking Changes**

- Default size changed from 36px to md (32px); set `thySize="lg"` if you need to keep the 36px look
- `thyPlaceHolder` renamed to `thyPlaceholder`
- Type `CompatibleDate` renamed to `ThyCompatibleDate`

**Automatic Migration**

- If `thySize` is not set, add back `thySize="lg"`; replace `thySize="default"` / `thySize=""` with `thySize="lg"`
- `thyPlaceHolder` → `thyPlaceholder`
- In TypeScript, `CompatibleDate` → `ThyCompatibleDate`

---

### 13. thyDatePicker / thyRangePicker directives

**Breaking Changes**

- Default size changed from 36px to md (32px); set `thySize="lg"` if you need to keep the 36px look
- `thyPlaceHolder` renamed to `thyPlaceholder`
- Remove `thyOffset` and `thyHasBackdrop`, merged into `[thyPopoverOptions]`, for example: `[thyPopoverOptions]="{ offset: 8, hasBackdrop: false }"`

**Automatic Migration**

- If `thySize` is not set, add back `thySize="lg"`; replace `thySize="default"` / `thySize=""` with `thySize="lg"`
- `thyPlaceHolder` → `thyPlaceholder`
- `thyOffset` / `thyHasBackdrop` are merged into `[thyPopoverOptions]`; remove them directly when they have default values (`offset: 4`, `hasBackdrop: true`)
- If `[thyPopoverOptions]` **already exists** on the element, it **will not** be migrated automatically and must be merged manually (see **Manual Checks**)

---

### 14. thy-time-picker

**Breaking Changes**

- Default size changed from 36px to md (32px); set `thySize="lg"` if you need to keep the 36px look
- Size type `TimePickerSize` renamed to `ThyFormControlSize`

**Automatic Migration**

- If `thySize` is not set, add back `thySize="lg"`; replace `thySize="default"` / `thySize=""` with `thySize="lg"`
- In TypeScript, `TimePickerSize` → `ThyFormControlSize`

---

### 15. Autocomplete (`thyAutocomplete`)

**Breaking Changes**

- `thyAutocompleteComponent` renamed to `thyAutocomplete`

**Automatic Migration**

- `thyAutocompleteComponent` → `thyAutocomplete`

---

### 16. thy-action

**Breaking Changes**

- `thyTheme` renamed to `thyAppearance`

**Automatic Migration**

- `thyTheme` → `thyAppearance`

---

### 17. thy-tag (thyTag directive)

**Breaking Changes**

- `thyTheme` renamed to `thyAppearance`
- Appearance value `weak-fill` renamed to `subtle`

**Deprecated, will be removed completely in v23**

- The old `pill` value of `thyShape: ThyTagShape` is deprecated, use `ellipse`
- CSS class `thy-tag-pill` is deprecated, use `thy-tag-ellipse`

**Automatic Migration**

- `thyTheme` → `thyAppearance`
- `thyAppearance="weak-fill"` / `thyTheme="weak-fill"` → `thyAppearance="subtle"`
- `thyShape="pill"` → `thyShape="ellipse"`
- `[thyShape]="'pill'"` → `[thyShape]="'ellipse'"`
- CSS selector `thy-tag-pill` → `thy-tag-ellipse`

**Manual Check**

- Dynamic bindings like `[thyShape]="shape"` where the variable may be `'pill'` **will not be migrated automatically**; use `'ellipse'` instead
- TypeScript runtime assignments (such as `theme.set('weak-fill')`) and old CSS class names embedded in strings (such as `thy-tag-weak-fill-*`) are not migrated automatically and require manual review

---

### 18. thy-header

**Breaking Changes**

- `thyHasBorder` renamed to `thyDivided`
- Remove `thyIconPrefix` and font icon support; `thyIcon` now only accepts SVG icon names

**Automatic Migration**

- `thyHasBorder` → `thyDivided`
- Remove `thyIconPrefix`; if `thyIcon` contains the `wtf` font icon prefix, the migration outputs a warning (you need to change it to an SVG icon name manually)

---

### 19. thy-badge

**Breaking Changes**

- `thyContext` renamed to `thyContent`
- Remove `thyIsDot` and `thyIsHollow`; use the `thy-dot` component instead for dot/hollow dot effects

**Automatic Migration**

- `thyContext` → `thyContent`
- Remove `thyIsDot` and `thyIsHollow`

---

### 20. thy-nav (`thyNavItem` / `thyNavItemActive` directives)

**Breaking Changes**

- `thyNavLink` renamed to `thyNavItem`
- `thyNavLinkActive` renamed to `thyNavItemActive`
- Remove `thyInsideClosable`, use `thyPopoverOptions.insideClosable` instead

**Deprecated, will be removed completely in v23**
- `thyType` and `ThyNavType` are deprecated, use `thyVariant` and `ThyNavVariant`; recommended values are `pulled | tabs | pills | lite`. `primary | secondary | thirdly | secondary-divider` are deprecated

**Automatic Migration**

- `thyNavLink` → `thyNavItem`; `thyNavLinkActive` → `thyNavItemActive`
- When `thyInsideClosable` is `true` (the default), remove the attribute; when `false`, write `[thyPopoverOptions]="{ insideClosable: false }"`
- If `[thyPopoverOptions]` **already exists** on the element, it **will not** be migrated automatically and must be merged manually (see **Manual Checks**)
- `thyType` → `thyVariant` (`thy-nav` only)
- `ThyNavType` → `ThyNavVariant`

---

### 21. thy-table

**Breaking Changes**

- Remove `thyShowHeader`, use `thyHeadless` instead (opposite semantics: `thyHeadless="true"` is equivalent to the old `thyShowHeader="false"`)
- Remove `thyLoadingText` (`thyLoadingText` on `thy-button` is still kept)
- `ThyTableEmptyOptions` removes `translationKey`, `translationValues`, `entityName`, and `entityNameTranslateKey`; use `message` instead or pass translated text yourself (see **30. thy-empty**)

**Automatic Migration**

- Remove the attribute when `thyShowHeader="true"`; change it to `thyHeadless` when `false`; negate it for dynamic bindings


---

### 22. thy-card / thy-card-header / thy-card-content

**Breaking Changes**

- Remove `thyHasLeftRightPadding`
- `thySize` is only kept on `thy-card`; `thy-card-header` / `thy-card-content` no longer support `thySize`

**Automatic Migration**

- Remove `thyHasLeftRightPadding`
- If `thy-card-header` / `thy-card-content` has `thySize` and the card itself does not, move it up to `thy-card`

---

### 23. thy-divider

**Breaking Changes**

- Remove `thyDeeper`, use `thyColor="light"` instead for a deeper divider line
- `thyColor="deeper"` is no longer valid (`deeper` has been removed from `$divider-colors`); use `thyColor="light"` consistently instead

**Deprecated, will be removed completely in v23**

- `thyStyle` and `ThyDividerStyle` are deprecated, use `thyAppearance` and `ThyDividerAppearance`
- `ThyDividerColor` accepts `'light' | 'lighter' | 'danger' | 'primary' | 'success' | 'warning'`, and the string type has been removed (because the component library never supported arbitrary color value strings anyway). If you previously passed `'default'`, use the equivalent `'lighter'` value.

**Automatic Migration**

- `thyDeeper` is migrated to `thyColor="light"`; if `thyColor` already exists, only remove `thyDeeper`
- CSS class name `thy-divider-deeper` is replaced with `thy-divider-light`
- `thyColor="default"` / `[thyColor]="'default'"` → `thyColor="lighter"` / `[thyColor]="'lighter'"`
- `thyStyle` → `thyAppearance`
- In TypeScript, `ThyDividerStyle` → `ThyDividerAppearance`

---

### 24. thy-avatar

**Breaking Changes**

- `thyShowRemove` renamed to `thyRemovable`
- `(thyOnRemove)` renamed to `(thyRemove)`
- `ThyAvatarService.avatarSrcTransform()` renamed to `srcTransform()`

**Automatic Migration**

- `thyShowRemove` → `thyRemovable`; `(thyOnRemove)` → `(thyRemove)`
- `avatarSrcTransform()` → `srcTransform()`

**Manual Check**

- **`avatarSrcTransform` method definitions in `ThyAvatarService` subclasses**: automatic migration only rewrites **calls** on variables of type `ThyAvatarService` (e.g. `this.thyAvatarService.avatarSrcTransform(...)` → `srcTransform(...)`), and **does not** delete or rename method declarations in subclasses; if a subclass still keeps a compatibility-only `avatarSrcTransform()` wrapper method, delete it manually and keep only the `srcTransform()` implementation


---

### 25. thy-anchor-link (formerly `thy-link`)

**Breaking Changes**

- Component renamed to `thy-anchor-link`
- Template reference `#ref="thyLink"` renamed to `#ref="thyAnchorLink"`

**Automatic Migration**

- `thy-link` → `thy-anchor-link`; `thyLink` → `thyAnchorLink`

---

### 26. thy-dialog

**Breaking Changes**

- `ThyDialogSizes.supperLg` renamed to `ThyDialogSizes.superLg`
- CSS class name `dialog-supper-lg` corrected to `dialog-super-lg`

**Automatic Migration**

- `ThyDialogSizes.supperLg` → `ThyDialogSizes.superLg`
- CSS class name `dialog-supper-lg` → `dialog-super-lg`

---

### 27. thy-tabs

**Breaking Changes**

- Type `ThyActiveTabInfo` renamed to `ThyActiveTabValue`


**Deprecated, will be removed completely in v23**

- `thyType` and `ThyTabsType` are deprecated, use `thyVariant` and `ThyTabsVariant`

**Automatic Migration**

- `ThyActiveTabInfo` → `ThyActiveTabValue`
- `thyType` → `thyVariant`
- `ThyTabsType` → `ThyTabsVariant`

---

### 28. thy-progress

**Breaking Changes**

- Type `ThyStackedValue` renamed to `ThyProgressStackedValue`
- The `thyType` of the internal private components `thy-progress-bar` and `thy-progress-circle` has been changed to `thyColor`

**Deprecated, will be removed completely in v23**

- `thyType` and `ThyProgressType` are deprecated, use `thyColor` and `ThyProgressColor`
- `ThyProgressShapeType` is deprecated, use `ThyProgressShape`
- `ThyProgressGapPositionType` is deprecated, use `ThyProgressGapPosition`
- `ThyProgressStackedValue.type` is deprecated, use `ThyProgressStackedValue.color`

**Automatic Migration**

- `ThyStackedValue` → `ThyProgressStackedValue`
- `thyType` → `thyColor`
- In TypeScript, `ThyProgressType` → `ThyProgressColor`
- In TypeScript, `ThyProgressShapeType` → `ThyProgressShape`
- In TypeScript, `ThyProgressGapPositionType` → `ThyProgressGapPosition`

**Manual Check**

- The `type` field in stacked data needs to be changed to `color` manually

---

### 29. thy-property

**Breaking Changes**

- `ThyPropertyItem.setKeepEditing()` renamed to `setEditing()`

**Automatic Migration**

- `setKeepEditing()` → `setEditing()`

---

### 30. thy-empty

**Breaking Changes**

- Remove `thyTranslationKey`, `thyTranslationValues`, `thyEntityName`, and `thyEntityNameTranslateKey`
- Remove `ThyEmptyConfig` and the `ThyTranslate` integration
- When `thyMessage` is not passed, the built-in locale default text is used (Chinese: 「暂无数据」)

**Migration Approach**

- Pass `thyMessage` directly: `<thy-empty thyMessage="没有任何数据"></thy-empty>`
- For multilingual scenarios, translate in the caller and pass the result: `<thy-empty [thyMessage]="'common.tips.NO_RESULT' | translate"></thy-empty>`
- If you configure the empty state via `ThyTableEmptyOptions`, use the `message` field instead

**Automatic Migration**

- None

---

### 31. thy-dot

**Deprecated, will be removed completely in v23**
- `thyTheme` and `ThyThemeType` are deprecated, use `thyAppearance` and `ThyDotAppearance`
- `ThyColorType`, `ThySizeType`, and `ThyShapeType` are deprecated, use `ThyDotColor`, `ThyDotSize`, and `ThyDotShape`

**Automatic Migration**

- `thyTheme` → `thyAppearance`
- `ThyThemeType` → `ThyDotAppearance`
- `ThyColorType` → `ThyDotColor`
- `ThySizeType` → `ThyDotSize`
- `ThyShapeType` → `ThyDotShape`

---

### 32. thy-alert

**Deprecated, will be removed completely in v23**
- `thyType` and `ThyAlertType` are deprecated, use `thyColor` and `ThyAlertColor`. The `primary-weak | success-weak | warning-weak | danger-weak` values are deprecated; use the `thyAppearance="bordered" + thyColor="primary | success | warning | danger"` combination instead.
- `thyTheme` and `ThyAlertTheme` are deprecated, use `thyAppearance` and `ThyAlertAppearance`

**Automatic Migration**

- `thyType` → `thyColor`
- `thyTheme` → `thyAppearance`
- `ThyAlertType` → `ThyAlertColor`
- `ThyAlertTheme` → `ThyAlertAppearance`
- When the literal `thyType` / `thyColor` value is `primary-weak | success-weak | warning-weak | danger-weak`, migrate to `thyAppearance="bordered"` + the corresponding `thyColor` (`primary | success | warning | danger`)

**Manual Check**

- Dynamic bindings like `[thyType]="type"` / `[thyColor]="type"` where the variable may be an old `*-weak` value **will not be migrated automatically**; they need to be split into a color + `thyAppearance="bordered"`
- 



---

### 33. thy-collapse

**Deprecated, will be removed completely in v23**
- `thyTheme` and `ThyCollapseTheme` are deprecated, use `thyAppearance` and `ThyCollapseAppearance`

**Automatic Migration**

- `thyTheme` → `thyAppearance`
- `ThyCollapseTheme` → `ThyCollapseAppearance`

### 34. thy-menu

**Deprecated**

- The old `thyTheme="compact" | loose | dark"` represented both form and color scheme. It is now split into:
  - `thyVariant`: `compact | loose` (form, defaults to `compact`)
  - `thyTheme`: `light | dark` (theme, defaults to `light`)
- Old values `compact | loose` passed as `thyTheme` are still compatible and will be completely removed in the next major version; use `thyVariant` instead

**Automatic Migration**

- `thyTheme="compact"` → remove (equivalent to the default form `thyVariant="compact"`)
- `thyTheme="loose"` → `thyVariant="loose"`, `[thyTheme]="'loose'"` → `[thyVariant]="'loose'"`


**Manual Check**

- For dynamic bindings `[thyTheme]="theme"` where the variable may be `compact | loose | dark`, split it manually into `thyVariant` and `thyTheme`

---

### 35. thy-slider

**Deprecated, will be removed completely in v23**

- `thyType` and `ThySliderType` are deprecated, use `thyColor` and `ThySliderColor`. `thyColor` accepts `primary | success | info | warning | danger`, and also supports any valid CSS color value, such as `#ccc`.

**Automatic Migration**

- `thyType` → `thyColor` (`thy-slider` only)
- In TypeScript, `ThySliderType` → `ThySliderColor`

| Old usage | New usage |
|--------|--------|
| `thyType="warning"` | `thyColor="warning"` |
| `[thyType]="typeValue"` | `[thyColor]="typeValue"` |
| `thyColor="#ccc"` | Unchanged |

---

### 36. thy-switch

**Deprecated, will be removed completely in v23**
- `thyType` is deprecated, use `thyColor`

**Automatic Migration**

- `thyType` → `thyColor`

---

### 37. thy-badge (`thyBadge` directive)

**Deprecated, will be removed completely in v23**
- `thyType` is deprecated, use `thyColor`

**Automatic Migration**

- `thyType` → `thyColor` (`thy-badge` and `thyBadge`)

---

### 38. thy-input-search

**Breaking Changes**
- Change the old `thyTheme="ellipse"` to `thyShape="ellipse" thyAppearance="fill"`

**Deprecated, will be removed completely in v23**

- `thyTheme` and `ThyInputSearchTheme` are deprecated: for `ellipse`, use `thyShape="ellipse" thyAppearance="fill"`; for `transparent`, use `thyAppearance="ghost"`

**Automatic Migration**

- `thyTheme="ellipse"` → `thyShape="ellipse" thyAppearance="fill"`
- `thyTheme="transparent"` → `thyAppearance="ghost"`
- `[thyTheme]="'ellipse'"` → `[thyShape]="'ellipse'" [thyAppearance]="'fill'"`
- `[thyTheme]="'transparent'"` → `[thyAppearance]="'ghost'"`
- `thyTheme="default"` → remove
- If `thyAppearance` is already set, for ellipse only add `thyShape`; for transparent only remove the old property
- In TypeScript, `ThyInputSearchTheme` → `ThyInputSearchShape`

**Manual Check**

- Dynamic bindings like `[thyTheme]="theme"` **will not be migrated automatically**; change them to `thyShape` + `thyAppearance` according to the value semantics (e.g. `ellipse` → `thyShape="ellipse" thyAppearance="fill"`, `transparent` → `thyAppearance="ghost"`)

---

### 39. thyDropdownMenuItem

**Deprecated, will be removed completely in v23**

- `thyType` and `ThyDropdownMenuItemType` are deprecated, use `thyColor` and `ThyDropdownMenuItemColor`

**Automatic Migration**

- `thyType` → `thyColor` (`thyDropdownMenuItem` only)
- In TypeScript, `ThyDropdownMenuItemType` → `ThyDropdownMenuItemColor`

---

### 40. thy-timeline / thy-timeline-item

**Breaking Changes**

- Remove the `ThyTimeModes` enum; use the `'left' | 'right' | 'center'` strings directly

**Deprecated, will be removed completely in v23**

- The `thyColor` type is deprecated, use `ThyTimelineColor` (the `thyColor` input of `thy-timeline-item` is unchanged)
- `ThyTimeMode` is deprecated, use `ThyTimelineMode`

**Automatic Migration**

- In TypeScript, `thyColor` → `ThyTimelineColor`
- In TypeScript, `ThyTimeMode` → `ThyTimelineMode`

---

### 41. thy-statistic

**Deprecated, will be removed completely in v23**

- `thyShape` and `ThyStatisticShape` are deprecated, use `thyAppearance` and `ThyStatisticAppearance`
- `ThyStatisticColorType` is deprecated, use `ThyStatisticColor`
- `ThyStatisticSizes` is deprecated, use `ThyStatisticSize`

**Automatic Migration**

- `thyShape` → `thyAppearance`
- In TypeScript, `ThyStatisticShape` → `ThyStatisticAppearance`
- In TypeScript, `ThyStatisticColorType` → `ThyStatisticColor`
- In TypeScript, `ThyStatisticSizes` → `ThyStatisticSize`

---

### 42. thy-arrow-switcher

**Deprecated, will be removed completely in v23**

- `thyTheme` is deprecated, use `thyVariant`
- `ThyArrowSwitcherTheme` is deprecated, use `ThyArrowSwitcherVariant`

**Automatic Migration**

- `thyTheme` → `thyVariant`
- In TypeScript, `ThyArrowSwitcherTheme` → `ThyArrowSwitcherVariant`

---

### 43. thy-action (`thyAction` directive)

**Deprecated, will be removed completely in v23**

- `thyType` and `ThyActionType` are deprecated, use `thyColor` and `ThyActionColor`

**Automatic Migration**

- `thyType` → `thyColor` (`thy-action` and `thyAction`)
- In TypeScript, `ThyActionType` → `ThyActionColor`

---

### 44. thy-icon-nav

**Deprecated, will be removed completely in v23**

- `thy-icon-nav` and `thyIconNavLink` are deprecated, use `thy-action`

---

### 45. thy-property-operation

**Deprecated, will be removed completely in v23**

- `thy-property-operation` / `thy-property-operation-group` / `ThyPropertyOperationModule` are deprecated

---

### 46. thy-table / thy-native-table / thy-table-skeleton

**Deprecated, will be removed completely in v23**

- `thyTheme` is deprecated, use `thyAppearance`
- `ThyNativeTableTheme` is deprecated, use `ThyNativeTableAppearance` (`thy-native-table` only)
- `ThyTableTheme` is deprecated, use `ThyTableAppearance`
- `thyMode` is deprecated, use `thyVariant` (`thy-table` only)
- `ThyTableMode` is deprecated, use `ThyTableVariant`

**Automatic Migration**

- `thyTheme` → `thyAppearance` (`thy-table`, `thy-native-table`, and `thy-table-skeleton`)
- In TypeScript, `ThyNativeTableTheme` → `ThyNativeTableAppearance`
- In TypeScript, `ThyTableTheme` → `ThyTableAppearance`
- `thyMode` → `thyVariant` (`thy-table`)
- In TypeScript, `ThyTableMode` → `ThyTableVariant`

---

### 47. thy-strength

**Deprecated, will be removed completely in v23**

- `thy-strength` / `ThyStrengthModule` are deprecated

---

### 48. thy-vote (`thyVote` directive)

**Deprecated, will be removed completely in v23**

- Color and appearance are split (the directive passes color via `thyVote`, the component uses `thyColor`):
  - `thyVote` / `thyColor`: `primary | success` (defaults to `primary`)
  - `thyAppearance`: `fill | subtle` (defaults to `fill`)
- The old composite type `ThyVoteType` (`primary-weak` / `success-weak`) is deprecated, use `thyColor`/`thyVote` + `thyAppearance` instead
- CSS classes `thy-vote-primary-weak` / `thy-vote-success-weak` renamed to `thy-vote-primary-subtle` / `thy-vote-success-subtle`
- `thyHasVoted` is deprecated, use `thyVoted`
- `thyVoteCount` is deprecated, use `thyCount`
- `ThyVoteSizes` is deprecated, use `ThyVoteSize`
- `thyRound` is deprecated, use `thyShape` (`rectangle` | `ellipse`)

| Old usage | New usage |
|--------|--------|
| `<span thyVote="success"></span>` | Unchanged (directive usage) |
| `<thy-vote thyVote="success"></thy-vote>` | `<thy-vote thyColor="success"></thy-vote>` |
| `thyVote="primary-weak"` (component) | `thyColor="primary" thyAppearance="subtle"` |
| `thyVote="success-weak"` (directive) | `thyVote="success" thyAppearance="subtle"` |
| `[thyVote]="'success-weak'"` (component) | `[thyColor]="'success'" thyAppearance="subtle"` |
| `[thyVote]="'success-weak'"` (directive) | `[thyVote]="'success'" thyAppearance="subtle"` |
| `thyHasVoted` | `thyVoted` |
| `thyVoteCount` | `thyCount` |
| `thyRound="true"` / `[thyRound]="true"` | `thyShape="ellipse"` |
| `thyRound="false"` | Remove (defaults to `rectangle`) |

**Automatic Migration**

- Literal `thyVote` / `[thyVote]` on the `thy-vote` component is migrated to `thyColor` (values of `primary-weak | success-weak` additionally get `thyAppearance="subtle"`)
- `primary` / `success` on directive hosts **are not migrated**; only `*-weak` is split into `thyVote="color"` + `thyAppearance="subtle"`
- CSS selectors `thy-vote-primary-weak` → `thy-vote-primary-subtle`; `thy-vote-success-weak` → `thy-vote-success-subtle`
- `thyHasVoted` → `thyVoted` (`thy-vote` / `thyVote`)
- `thyVoteCount` → `thyCount` (`thy-vote` / `thyVote`)
- In TypeScript, `ThyVoteSizes` → `ThyVoteSize`
- `thyRound="true"` / `[thyRound]="true"` → `thyShape="ellipse"`, `thyRound="false"` → remove `thyRound`


**Manual Check**

- Dynamic bindings like `[thyVote]="voteType"` where the variable may be an old composite value such as `'primary-weak'` **will not be migrated automatically**; they need to be split into a color + `thyAppearance`
- In TypeScript, `ThyVoteType` **will not be replaced automatically**; change it to `ThyVoteColor` / `ThyVoteAppearance`
- Dynamic bindings like `[thyRound]="isRound"` **will not be migrated automatically**; change them to `[thyShape]="isRound ? 'ellipse' : 'rectangle'"` or an equivalent expression

---

### 49. thy-loading

**Deprecated, will be removed completely in v23**

- The `thyTip` input is deprecated, use `thyTips`
- `thyDone` is deprecated, use `thyLoading` (defaults to `true`, meaning loading; opposite of the old property's semantics)

**Automatic Migration**

- `thyTip` → `thyTips`
- For `thy-loading` only: `thyDone` / `thyDone="true"` / `[thyDone]="true"` → `[thyLoading]="false"`; remove `thyDone="false"` / `[thyDone]="false"` directly; `[thyDone]="done"` → `[thyLoading]="!(done)"`. If `thyLoading` is also set, migrate according to `thyDone` and remove the original `thyLoading`

---

### 50. thy-icon (`thy-icon` directive)

**Deprecated, will be removed completely in v23**

- `thyIconType` is deprecated, use `thyAppearance`
- `thyIconName` is deprecated, use `thyName`
- `thyIconRotate` is deprecated, use `thyRotate`
- `thyIconSet` is deprecated, use `thySet`
- `thyIconLegging` is deprecated, use `thyLegging`
- `thyIconLinearGradient` is deprecated, use `thyLinearGradient`

**Automatic Migration**

- `thyIconType` → `thyAppearance`
- `thyIconName` → `thyName`
- `thyIconRotate` → `thyRotate`
- `thyIconSet` → `thySet`
- `thyIconLegging` → `thyLegging`
- `thyIconLinearGradient` → `thyLinearGradient`

---

### 51. thy-radio (`thy-radio-group`)

**Deprecated, will be removed completely in v23**

- `thyLayout` on `thy-radio-group` is deprecated, use `thyInline` (horizontal layout). `thyLayout="flex"` is equivalent to `thyInline` and is still supported for now
- `ThyFormRadioFieldProps.layout: 'flex'` in dynamic forms is deprecated, use `props.inline: true`; when `props.inline` is explicitly set, it takes precedence (when `props.inline: false`, the old `layout: 'flex'` no longer takes effect)
- The CSS class `radio-group-layout-flex` remains unchanged; no style changes needed

**Automatic Migration**

- None (old properties still work for compatibility); replace them manually according to the table above

---

### Styles (Sass / CSS)

**Breaking Changes**

The following Sass variables have been removed; use the corresponding `lg` variable or `$gray-300` instead:

| Old variable | New variable |
|--------|--------|
| `$input-btn-height` | `$input-btn-height-lg` |
| `$input-btn-line-height` | `$input-btn-line-height-lg` |
| `$input-btn-padding-x` | `$input-btn-padding-x-lg` |
| `$input-btn-padding-y` | `$input-btn-padding-y-lg` |
| `$input-padding-x` | `$input-padding-x-lg` |
| `$input-padding-y` | `$input-padding-y-lg` |
| `$input-border-radius` | `$input-border-radius-lg` |
| `$input-font-size` | `$input-font-size-lg` |
| `$btn-line-height` | `$btn-line-height-lg` |
| `$btn-padding-x` | `$btn-padding-x-lg` |
| `$btn-padding-y` | `$btn-padding-y-lg` |
| `$btn-icon-circle-padding-base` | `$btn-icon-circle-padding-lg` |
| `$btn-icon-only-padding-x` | `$btn-icon-only-padding-x-lg` |
| `$select-control-height-default` | `$select-control-height-lg` |
| `$select-control-padding-y-default` | `$select-control-padding-y-lg` |
| `$divider-deeper-color` | `$gray-300` |
| `$btn-base-min-width` | Choose `$btn-xs-min-width` / `$btn-sm-min-width` / `$btn-md-min-width` / `$btn-lg-min-width` by button size (the old default 36px look corresponds to `$btn-lg-min-width`) |

Additionally:

- The default values of `$editable-padding-x` / `$editable-padding-y` now reference the md series variables (visual size changes from 36px to 32px); for large sizes you can still use `$editable-padding-x-lg` / `$editable-padding-y-lg`
- In the Bootstrap layer, `$input-line-height` and `$input-height` now reference the md series variables

**Automatic Migration**

- Replace references to the Sass variables above, supporting namespaced usage (e.g. `variables.$input-padding-x`) as well as both `.scss` and `.sass` syntax

---



## Manual Checks

The following scenarios are not fully covered by automatic migration; please pay special attention to them after upgrading:

- All old APIs listed in this document are **removed directly**; code that has not been updated via `ng update` or manually changed will fail to compile
- **`thyPopoverOptions` merge migration** (involves `thy-nav` and the `thyDatePicker` / `thyRangePicker` directives):
  - **`thy-nav`**: `thyInsideClosable` has been removed; use `thyPopoverOptions.insideClosable` instead
    - **Migrated automatically** (when `[thyPopoverOptions]` is **not yet** bound on the element):
      - `thyInsideClosable="true"`, `thyInsideClosable`, or `[thyInsideClosable]="true"` → removed directly (default value `true`)
      - `thyInsideClosable="false"` or `[thyInsideClosable]="false"` → `[thyPopoverOptions]="{ insideClosable: false }"`
      - `[thyInsideClosable]="insideClosable"` → `[thyPopoverOptions]="{ insideClosable: insideClosable }"`
    - When `[thyPopoverOptions]` **already exists** on the element, as in `<thy-nav thyInsideClosable="false" [thyPopoverOptions]="popoverOptions"></thy-nav>`, it **will not be migrated automatically**; remove `thyInsideClosable` yourself and merge `insideClosable` into `popoverOptions`

  - **`thyDatePicker` / `thyRangePicker` directives**: `thyOffset` and `thyHasBackdrop` have been removed and merged into `[thyPopoverOptions]`
    - **Migrated automatically** (when `[thyPopoverOptions]` is **not yet** bound on the element):
      - Default values `thyOffset="4"`, `[thyOffset]="4"`, `thyHasBackdrop="true"`, `thyHasBackdrop`, `[thyHasBackdrop]="true"` → removed directly
      - `thyHasBackdrop="false"` or `[thyHasBackdrop]="false"` → `[thyPopoverOptions]="{ hasBackdrop: false }"`
    - When `[thyPopoverOptions]` **already exists** on the element, as in `<div thyDatePicker [thyOffset]="0" [thyHasBackdrop]="false" [thyPopoverOptions]="popoverOptions"></div>`, it **will not be migrated automatically**; remove `thyOffset` / `thyHasBackdrop` yourself and merge `offset` / `hasBackdrop` into `popoverOptions`
- `thy-badge` no longer supports `thyIsDot` / `thyIsHollow`
- `thy-header` no longer supports `thyIconPrefix` or font icons; `thyIcon` only accepts SVG icon names. For scenarios using `wtf` font icons, replace them with SVG icon names manually
- `thy-empty` no longer supports `thyTranslationKey`, `thyTranslationValues`, `thyEntityName`, `thyEntityNameTranslateKey`, or the `ThyEmptyConfig` translation integration; change to `thyMessage`. `ThyTableEmptyOptions` no longer supports `translationKey`, `translationValues`, `entityName`, or `entityNameTranslateKey` translation integration; change to `message`
- **Button / size dynamic bindings** (automatic migration only supports literals):
  - Button variables: dynamic bindings like `[thyButton]="buttonType"` where `buttonType` may be an old composite value such as `'outline-primary'` **will not be migrated automatically**; manually change to `[thyButton]="'primary'" thyAppearance="outline"`, or split it into two variables `buttonColor` / `buttonAppearance` in the component
  - Button ternary expressions: expressions like `[thyButton]="shouldDisplayReview ? 'outline-default' : 'danger'"` must be split manually
  - Size: dynamic bindings like `[thySize]="size"` **will not** automatically add `lg`; check them manually
  - `thy-button-group`: dynamic bindings like `[thyType]="type"` **will not be migrated automatically**; change them to `[thyAppearance]` manually and map the old values (`outline-default` / `outline-primary` / `primary`) to `outline` / `fill`, and set `default` or `primary` on child buttons via `thyButton` or `thyColor`
- **`thy-tag` runtime assignments / old values in strings** (schematics only handle template literals):
  - In TypeScript, code like `this.theme.set('weak-fill')` **will not be migrated automatically**; the valid values in v22 are `'outline' | 'fill' | 'subtle'`, so change it to `'subtle'` (the same applies if the template uses `[thyAppearance]="theme()"`, etc.)
- **`thyBorderless` dynamic bindings on `thy-select` / `thySelectControl`** (schematics only handle literals):
  - Bindings like `[thyBorderless]="borderless"` **will not be migrated automatically**; manually change to `[thyAppearance]="borderless ? 'ghost' : 'outline'"`, or use `thyAppearance="ghost"` directly
- **`thyLoadState` dynamic bindings on `thy-select`** (for non-literals, the schematic generates a negated expression):
  - If the variable's semantics are not "`true` means loading is complete", after migration please manually verify that `[thyLoading]` matches the API loading state
  - Old CSS class names embedded in i18n / TS strings: names like `thy-tag-weak-fill-primary` **will not be replaced automatically**; change them to `thy-tag-subtle-primary` (the same applies to other color suffixes, e.g. `thy-tag-weak-fill-default` → `thy-tag-subtle-default`)
- **`avatarSrcTransform` method definitions in `ThyAvatarService` subclasses**: automatic migration only rewrites **calls** on variables of type `ThyAvatarService` (e.g. `this.thyAvatarService.avatarSrcTransform(...)` → `srcTransform(...)`), and **does not** delete or rename method declarations in subclasses; if a subclass still keeps a compatibility-only `avatarSrcTransform()` wrapper method, delete it manually and keep only the `srcTransform()` implementation
- **Removed CSS classes** (if custom styles rely on these classes they will stop working; use the new approach or remove the selectors):
  - `thy-divider-deeper` → `thy-divider-light` (`thyColor="light"`)
  - `thy-card--clear-left-right-padding` (no longer generated after `thyHasLeftRightPadding` is removed)
  - `thy-card-header--{sm,md,lg}`, `thy-card-content--sm` (`thySize` is only kept on `thy-card`)
  - `thy-badge-dot` / `thy-badge-hollow` (use the `thy-dot` component instead)
  - CSS styles: `thy-vote-primary-weak` / `thy-vote-success-weak` → `thy-vote-primary-subtle` / `thy-vote-success-subtle`
  - Vote dynamic bindings: dynamic bindings like `[thyVote]="voteType"` where the value may be an old composite value such as `'primary-weak'` **will not be migrated automatically**; split them manually into a color + `[thyAppearance]`
  - CSS styles: `thy-tag-pill` → `thy-tag-ellipse` (`thyShape="ellipse"`)
  - Tag dynamic bindings: dynamic bindings like `[thyShape]="shape"` where the value may be `'pill'` **will not be migrated automatically**; at runtime `'pill'` is still compatible (treated as `ellipse`), but changing it to `'ellipse'` is recommended

