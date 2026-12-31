---
category: nav
title: Dropdown
subtitle: Dropdown
---

<alert>A menu or list that pops up downward.</alert>

## When to Use
When there are too many action commands on a page, this component can be used to hold action elements. Clicking or hovering over a trigger displays a dropdown menu. Users can select an item from the list and execute the corresponding command.
<alert>Select is used for dropdown selection, whereas Dropdown is a collection of commands.</alert>

## Module Import
```ts
import { ThyDropdownModule } from "ngx-tethys/dropdown";
```
## Basic Usage

<example name="thy-dropdown-basic-example" />

## Icon Menu
Menu items can contain icons, trailing icons, subtitles, descriptions, and other elements. For convenience, the Dropdown module provides the following directives:
- `thyDropdownMenuItem`: menu item
- `thyDropdownMenuItemIcon`: leading icon of a menu item
- `thyDropdownMenuItemName`: display name of a menu item
- `thyDropdownMenuItemExtendIcon`: trailing extend icon of a menu item, used to indicate selection or submenu
- `thyDropdownMenuItemMeta`: supplementary information after the menu item name
- `thyDropdownMenuItemDesc`: description of a menu item


<example name="thy-dropdown-icon-example" />

## Grouped Menu

<example name="thy-dropdown-group-example" />

## Active

<example name="thy-dropdown-active-example" />

## Divider Menu

<example name="thy-dropdown-group-example" />

## Disabled Menu

<example name="thy-dropdown-disabled-example" />

## Nested Menu

<example name="thy-dropdown-submenu-example" />

## Trigger Methods

<example name="thy-dropdown-trigger-example" />

## Menu Color

<example name="thy-dropdown-color-example" />

## Component Menu
In business scenarios, the same menu often needs to pop up in multiple places. It is therefore necessary to define a reusable menu component and use it in multiple places via `[thyDropdown]="menuComponent"`. Custom menu components need to add the `thy-dropdown-menu` class on the outer layer; you can directly extend `ThyDropdownAbstractMenu` to have the style class added automatically.

```ts
@Component({
    selector: 'thy-custom-menu',
    template: `
        <a thyDropdownMenuItem href="javascript:;">
            <span>Menu Item1</span>
        </a>
    `
})
export class CustomMenuComponent extends ThyDropdownAbstractMenu {}
```

<example name="thy-dropdown-component-example" />

## Passing popoverOptions
The default value of thyPopoverOptions is `{ placement: 'bottom' }`

<example name="thy-dropdown-options-example" />
