---
title: 16.x Migration Guide
path: 'migration-v16'
order: 991
hidden: true
---

<alert>This document will help you upgrade ngx-tethys and @tethys/cdk from 15.x to 16.x.</alert>

## Before You Start

- First, make sure you are using `Node.js version 16 above v16.14.0 or version 18 above v18.10.0`
- Create a new branch for the upgrade, or back up your current branch

## Automatic Upgrade
Run the `ng update ngx-tethys` command to upgrade automatically. This command mainly handles the following:
- Upgrades `ngx-tethys` to `16.x` and updates the dependency version in package.json
- Automatically upgrades the dependent CDK and Angular libraries to `16.x` and updates their dependency versions in package.json
- Automatically changes the contents of the `ThyLabelModule` module to the contents of the `ThyTagModule` module
- Automatically changes the contents of the `ThyActionMenuModule` module to the contents of the `ThyDropdownModule` module
- ⚠ For parts of the two items above that were not fully migrated or have no exact automatic equivalent, a prompt will be shown; follow the prompt and manually migrate using the mapping tables below as reference

## Breaking Changes

- All contents of the `ThyLabelModule` module have been removed from the component library; use the contents of the `ThyTagModule` module instead
- All contents of the `ThyActionMenuModule` module have been removed from the component library; use the contents of the `ThyDropdownModule` module instead
- `ThyTree` component @Input parameter `thyBeforeDragStart(event)`: the event type changed from `ThyDragStartEvent` to `ThyTreeBeforeDragStartContext`
- `ThyTree` component @Input parameter `thyBeforeDragDrop(event)`: the event type changed from `ThyDragDropEvent` to `ThyTreeBeforeDragDropContext`
- `ThyTree` component styles have been refactored; cases that override `.thy-tree-node` may be affected

## Appendix

<label type="info">Appendix 1</label> Full list of mappings from `ThyLabelModule` to `ThyTagModule`


- Template
   - thyLabel[directive] -> thyTag
   - thySize:
      - sm20, md24, lg28 -> unchanged
      - Not set (default22) -> md24. Note: the size changes after automatic replacement
      - default22 -> md24. Note: the size changes after automatic replacement
      - xlg36 -> lg28. Note: the size changes after automatic replacement
   - thyHasHover -> thyHoverable
   - thyIconPrefix -> removed, with a prompt
   - thyBeforeIcon -> inserts an icon named with the value of thyBeforeIcon before the content: ```<thy-icon  thyIconName="smile">```. Note: check whether the icon module is imported; import it manually if not
   - thyAfterIcon -> inserts an icon named with the value of thyAfterIcon after the content: ```<thy-icon  thyIconName="smile" class="ml-1">```. Note: check whether the icon module is imported; import it manually if not
   - thyLabel: default | primary | success | info | warning | danger  | emboss-default | emboss-primary | emboss-warning | emboss-danger | outline
      - thyLabel=default -> thyColor=default
      - thyLabel=primary -> thyColor=primary
      - thyLabel=success -> thyColor=success
      - thyLabel=info -> thyColor=info
      - thyLabel=warning -> thyColor=warning
      - thyLabel=danger -> thyColor=danger
      - thyLabel=emboss-default -> thyColor=default  thyTheme=weak-fill
      - thyLabel=emboss-primary -> thyColor=primary  thyTheme=weak-fill
      - thyLabel=emboss-warning -> thyColor=warning  thyTheme=weak-fill
      - thyLabel=emboss-danger -> thyColor=danger  thyTheme=weak-fill
      - thyLabel=outline -> thyTheme=outline 
   - thyLabelColor -> thyColor
   - thyBackgroundOpacity -> removed, with a prompt
   - thyLabelType: state | pill
      - thyLabelType=state -> thyShape=rectangle
      - thyLabelType=pill -> thyShape=pill
   - thyOnRemove -> removed, with a prompt
- ts
   - ThyLabelTypeSize -> ThyTagSize
   - ThyLabelType -> ThyTagColor
   - ThyLabelComponent -> ThyTagComponent
   - ThyLabelModule -> ThyTagModule
   - Import paths
- stylesheets
   - .thy-label -> .thy-tag
   - .thy-label-default -> .thy-tag-default
   - .thy-label-primary -> .thy-tag-primary
   - .thy-label-success -> .thy-tag-success
   - .thy-label-info -> .thy-tag-info
   - .thy-label-warning -> .thy-tag-warning
   - .thy-label-danger -> .thy-tag-danger
   - .thy-label-sm -> .thy-tag-sm
   - .thy-label-md -> .thy-tag-md
   - .thy-label-lg -> .thy-tag-lg
   - .thy-label-pill -> .thy-tag-pill
   - .thy-label-emboss-default -> .thy-tag-weak-fill-default
   - .thy-label-emboss-primary -> .thy-tag-weak-fill-primary
   - .thy-label-emboss-warning -> .thy-tag-weak-fill-warning
   - .thy-label-emboss-danger -> .thy-tag-weak-fill-danger
   - .thy-label-outline -> .thy-tag-outline
   - $label-size-padding -> prompt
   - $label-size-padding-sm -> prompt
   - $label-size-padding-md -> prompt
   - $label-size-padding-lg -> prompt
   - $label-size-outline-diff -> prompt
   - $label-size-paddings -> prompt
   - $label-border-radius -> prompt
   - $label-pill-radius -> prompt
   - $label-default-bg -> prompt
   - $label-primary-bg -> prompt
   - $label-success-bg -> prompt
   - $label-info-bg -> prompt
   - $label-warning-bg -> prompt
   - $label-danger-bg -> prompt


<label type="info">Appendix 2</label> Full list of mappings from `ThyActionMenuModule` to `ThyDropdownModule`

- Template
   - thyActionMenuItem[directive] -> thyDropdownMenuItem
      - thyDisabled -> unchanged
      - thyType -> unchanged
   - thyActionMenuItemIcon[directive] -> thyDropdownMenuItemIcon
   - thyActionMenuItemName[directive] -> thyDropdownMenuItemName
   - thyActionMenuItemMeta[directive] -> thyDropdownMenuItemMeta
   - thyActionMenuItemInfo[directive] -> thyDropdownMenuItemDesc
   - thyActionMenuItemExtendIcon[directive] -> thyDropdownMenuItemExtendIcon
   - thyActionMenuItemActive[directive] -> thyDropdownMenuItemActive
   - thyActionMenuSubItem[directive] -> thyDropdownSubmenu + thyDirection
   - thyActionMenuToggle[directive] -> thyDropdown
      - thyPlacement -> unchanged. Note: the previous value was lowercase with a space, e.g. 'right bottom'; manually change it to camelCase 'rightBottom'
      - thyAction -> thyTrigger
      - thyStopPropagation -> unchanged
      - thyContainerClass -> thyPanelClass
      - thyOriginActiveClass -> thyActiveClass
   - thy-action-menu[component] -> thy-dropdown-menu + thyImmediateRender
      - thyTheme -> removed, with a prompt: if thyTheme=group, manually replace it with thy-dropdown-menu-group
      - thyWidth -> unchanged
   - thy-action-menu-group[component] -> thy-dropdown-menu-group
      - thyTitle -> unchanged
   - thy-action-menu-divider[component] -> thy-divider
      - thyTitle -> thyText
      - thyType=crossing -> class=m-0
- ts
   - ThyActionMenuModule -> ThyDropdownModule
   - ThyActionMenuTheme -> removed, with a prompt
   - ThyActionMenuDividerType -> removed, with a prompt
   - ThyActionMenuComponent -> ThyDropdownMenuComponent
   - ThyActionMenuGroupComponent -> ThyDropdownMenuGroupComponent
   - ThyActionMenuDividerComponent -> ThyDropdownMenuDividerComponent
   - ThyActionMenuDividerTitleDirective -> removed, with a prompt
   - ActionEnum -> ThyDropdownTrigger
   - ThyActionMenuToggleDirective -> ThyDropdownDirective
   - ThyActionMenuSubItemDirective -> ThyDropdownSubmenuDirective
   - ThyActionMenuItemType -> ThyDropdownMenuItemType
   - ThyActionMenuItemDirective -> ThyDropdownMenuItemDirective
   - ThyActionMenuItemIconDirective -> ThyDropdownMenuItemIconDirective
   - ThyActionMenuItemNameDirective -> ThyDropdownMenuItemNameDirective
   - ThyActionMenuItemMetaDirective -> ThyDropdownMenuItemMetaDirective
   - ThyActionMenuItemInfoDirective -> ThyDropdownMenuItemDescDirective
   - ThyActionMenuItemExtendIconDirective -> ThyDropdownMenuItemExtendIconDirective
   - ThyActionMenuItemActiveDirective -> ThyDropdownMenuItemActiveDirective
   - ThyActionMenuModule -> ThyDropdownModule
   - Import paths
- stylesheets
   - .action-menu -> .thy-dropdown-menu
   - $action-menu-width -> $dropdown-menu-width
   - $action-menu-group-width -> $dropdown-group-width
   - $action-menu-padding-y -> $dropdown-menu-padding-y
   - $action-menu-max-height -> $dropdown-menu-max-height
   - $action-menu-bg -> $dropdown-menu-bg
   - $action-menu-item-padding-x -> $dropdown-menu-item-padding-x
   - $action-menu-item-padding-y -> $dropdown-menu-item-padding-y
   - $action-menu-item-color -> $dropdown-menu-item-color
   - $action-menu-item-hover-color -> $dropdown-menu-item-hover-color
   - $action-menu-item-icon-color -> $dropdown-menu-item-icon-color
   - $action-menu-item-extend-color -> $dropdown-menu-item-extend-color
   - $action-menu-item-hover-bg -> $dropdown-menu-item-hover-bg
   - $action-menu-divider-title-color -> $dropdown-menu-divider-title-color
   - $action-menu-divider-border-color -> $dropdown-menu-divider-border-color
   - $action-menu-divider-margin-y(5px) -> $dropdown-menu-divider-margin-y(4px). Note: the size changes after automatic replacement
   - $action-menu-divider-margin-x -> $dropdown-menu-divider-margin-x
   - $action-menu-group-name-color -> $dropdown-menu-group-name-color
   - $action-menu-group-name-padding-y(5px) -> $dropdown-menu-group-name-padding-y(2px). Note: the size changes after automatic replacement
   - $action-menu-group-name-padding-x -> $dropdown-menu-group-name-padding-x
