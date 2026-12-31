---
category: general
title: Button
subtitle: Button
order: 10
---

<alert>Buttons are used to start an instant action.</alert>

## When to use
Marks an action command (or a set of commands) and responds to user clicks by triggering the corresponding event.

## Module import
```ts
import { ThyButtonModule } from "ngx-tethys/button";
```

## Button types
In Worktile Design, buttons combine `thyAppearance` with color parameters:
- Fill button (fill): a button with a background color, the default appearance; `primary` is commonly used for the main action, and only one is recommended per action area
- Outline button (outline): used for views and approval states
- Link button (link): used for secondary or external-link actions, such as `Cancel`
- Icon button: used for toolbar actions

## Basic usage
The directive form is recommended, applied to a native `button`. When disabled, use the native `disabled`.
```html
<button thyButton>Default</button>
<button thyButton="primary" thyAppearance="fill">Primary</button>
<button thyButton thyAppearance="outline">Default</button>
<button thyButton="primary" thyAppearance="outline">Primary</button>
<button thyButton thyAppearance="link">Default</button>
<button thyButton="primary" thyAppearance="link">Primary</button>

<!-- thy-button component usage -->
<thy-button thyColor="primary">Primary</thy-button>
```
<example name="thy-button-basic-example"></example>

## Fill button
<example name="thy-button-fill-example"></example>

## Outline button
<example name="thy-button-outline-example"></example>

## Link button
<example name="thy-button-link-example"></example>

## Button size
- `md: 32px` (default), generally used for form confirmations and the create/edit actions at the top-right of a page
- `sm: 28px`, generally used for confirm buttons on inline editing pages, such as editing the description on a detail page or confirming creation in a board view
- `xs: 24px`, generally used for icon buttons, such as setting the due date and assignee of a sub-task
- `lg: 44px`, generally used for confirm buttons on pages such as login and registration, usually displayed across the full row

<example name="thy-button-size-example"></example>

## Loading
<example name="thy-button-loading-example"></example>

## Block button
<example name="thy-button-block-example"></example>

## Button with icon
<example name="thy-button-icon-example"></example>

## Icon button
<example name="thy-button-btn-icon-example"></example>

## Button pair
<example name="thy-button-pair-example"></example>

## Button group
<example name="thy-button-group-example"></example>
