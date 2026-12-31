---
title: 13.1.0 Migration Guide
path: 'migration-v13.1.0'
order: 994
hidden: true
---


<alert>This document will help you upgrade from ngx-tethys 13.0 to 13.1.</alert>

No special handling is needed; simply change the version number to `13.1.0`.

## New Components
- Added the `Action` component module, another immediate-action component, including the `thy-action` (`thyAction` directive) and the `thy-actions` component
- Added the `Dot` component module, a component for displaying dots, including the `thy-dot` (`thyDot` directive) component
- Added the `Segment` component module, a segmented control component, including the `thy-segment` and `thy-segment-item` components
- Added the `Tag` component module, a tag component, including the `thy-tag` (`thyTag` directive) component, which replaces the previous `thy-label`

## New Features
- Layout sidebar adds the `thy-sidebar-header`, `thy-sidebar-content`, and `thy-sidebar-footer` layout components, with style adjustments
- Layout `thy-header` component size and styles adjusted; the heights for 'sm' | 'md' | 'lg' | 'xlg' are 48px, 52px, 56px, and 60px respectively (previously 100px)
- Layout `thy-sidebar` adds `thyCollapsible` and `thyCollapsed` expand/collapse functionality, plus style adjustments for width dragging
- Layout `thy-sidebar` adds `thyTrigger` to set a custom template for the expand/collapse trigger. By default it displays a circular expand/collapse icon; setting it to null hides the trigger element so you can manually control the expanded/collapsed state
- Layout `thy-sidebar` adds the `thyTheme`: 'white' | 'light' | 'dark' theme; dark is reserved for future extension
- Table `thy-table` adds the `thyLayoutFixed` property to set fixed table layout mode
- Table `thy-table` adds the `thyMinWidth` property to set the minimum table width
- Table `thy-table-column` adds the `thyMinWidth` property to set the minimum column width (note that this only takes effect when a column with width `auto` exists)
- Table `thy-table-column` adds the `thyOperational` property to mark an operations column
- Table `thy-table-column` adds the `thySecondary` property to mark a secondary column; secondary columns use a lighter color
- Table `thy-table-column` adds `thySortable`, `thySortDirection`, and `(thySortChange)` to enable column sorting
- Table `thy-table` `thyTheme` adds the `boxed` mode
- Table `thy-table` size and styles adjusted; the heights for 'xs' | 'sm' | 'md' | 'lg' | 'xlg' are 44px, 48px, 52px, 56px, and 60px respectively (previously 64px)
- Nav `thy-nav` adds the `pulled` mode, replacing the previous `primary`. In the future, the `primary | secondary | secondary-divider | thirdly` types will be gradually removed and the `pulled | tabs | lite | pill | slider | wrapped` modes will be supported
- Nav `thy-nav` component styles and sizes adjusted; the heights for 'sm' | 'md' | 'lg' are 48px, 52px, and 56px respectively, independent of type
- Nav `thyNavLink` renamed to `thyNavItem`; `thyNavLink` is kept for now and will be removed in the future
- Nav `thyNavItem` adds the `thyNavItemDisabled` property to disable a nav item
- Space component spacing adjusted; sizes support 'zero' | 'xxs' | 'xs' | 'sm' | 'md' | 'lg' | 'xlg' and custom numbers, corresponding to 0px, 4px, 8px, 12px, 16px, 20px, 24px, 28px respectively
- Menu `thy-menu` adds the `thyTheme` property to set the theme; values are `'compact' | 'loose' | 'dark'`, defaulting to `compact`
- Menu `thy-menu-group` adds `thyCollapsible` and `thyCollapsed` for expand/collapse; expand/collapse is not enabled by default. It also supports `headerContent` to set the group header content
- Menu `thy-menu-item` adds `thyIcon` to set an icon
- Divider `thy-divider` component adds `thyColor` to set the divider color. Defaults to #eee, light is #ddd, primary is the primary color, success is the success color, warning is the warning color, and danger is the danger color
- Card `thy-card` component sizes adjusted; options are sm, md, lg
- Card `thy-card` component adds `thyBordered` to set the card border
- Empty `thy-empty` component: default empty icon and styles changed, and a built-in `preset-light` icon is provided for scenarios with a background color
- Space `thy-space` component size adjusted; `thySize` supports 'zero' | 'xxs' | 'xs' | 'sm' | 'md' | 'lg' | 'xlg' and custom numeric sizes
- `thy-dropdown-menu` menu and Popover shadows and borders modified
- Breadcrumb styles adjusted; items support icon + text scenarios
- Dialog spacing modified; the header border is removed by default, and `thy-dialog-header` adds `thyDivided` to set a border
- Slide shadows and borders modified
- Calendar shadows and borders modified
- Dropdown now sets `hasBackdrop` to `false` by default, and `placement` defaults to `bottomLeft`
- Dropdown `thyDropdown` supports template and component menus and adds the base class `ThyDropdownAbstractMenu` for implementing menu components
- Dropdown uses `thy-divider` instead of `thy-dropdown-menu-divider`
- Dropdown adds `thyActiveClass` to apply the active style to the origin element of the popup menu
- Input icon color changed to $gray-400(#cacaca), icon size to 14px
- Input `thy-input-group` adds `prefix` and `suffix` templates in place of the previous `append` and `prepend` of the `thy-input` component, allowing fully customized inputs
- Input `thy-input-search` component's `thyTheme` property adds `transparent` for a transparent, borderless effect
- Progress sets a minimum width so progress remains visible when the percentage is very low
- Alert adds the `thyTheme` property supporting `'fill' | 'bordered' | 'naked'`, along with style adjustments
- Select adds the `thyAutoActiveFirstItem` property to control whether the first item is automatically activated
- Badge adds `thyContent` to replace `thyContext`
- Styles: spacer modified to 0-10 (4px, 8px, 12px, 16px, 20px, 24px, 28px, 32px, 36px, 40px) to stay consistent with thy-space component sizes
- Tree expand/collapse arrow color defaults to `#999999` and changes to `#666666` on hover
- Tree `ThyTreeNodeData` adds the `itemClass` parameter to set a node style class for custom styling
- Image adds the `thyResolveSize` property to support automatically calculating preview image size
- Avatar name spacing changed to 8px
- Deprecated the `thy-label` component; use `thy-tag` instead


## Bug Fixes
- Notify: fixed popup notifications being covered under modals
- Transfer: fixed fixed columns not being draggable to non-fixed columns
- Dialog: corrected the `supperLg` typo to `superLg`
- Form: fixed pressing Tab not focusing the next input
- Progress `thy-progress` component: changed the `primary` type to use the primary color
- Button: adjusted the size in `thy-button-group` in only-icon mode so width and height are equal
- Fixed Dropdown submenus being hidden by the mask when opening upward/downward
- Fixed horizontal scrollbars appearing in Tree in some versions of Safari and other browsers
