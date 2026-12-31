---
category: nav
title: Breadcrumb
subtitle: Breadcrumb
---

<alert>Displays the path of the current page and allows quick navigation back to any previous page.</alert>

## When To Use

- When the system has a hierarchy of more than two levels;
- When you need to inform users of the current level;
- When users need to navigate to any page at a specified level.

## Module Import

```ts
import { ThyBreadcrumbModule } from 'ngx-tethys/breadcrumb';
```

## Component Overview

`breadcrumb` includes:

- `thy-breadcrumb`: Layout container component that holds the full path.
- `thy-breadcrumb-item`: Path node, which can only be placed inside `thy-breadcrumb`.

## How To Use

The most basic usage is as follows:

```html
<thy-breadcrumb>
  <thy-breadcrumb-item><span>Home</span></thy-breadcrumb-item>
  <thy-breadcrumb-item>
    <a href="javascript:;">Applications</a>
  </thy-breadcrumb-item>
  <thy-breadcrumb-item>
    Application 1
  </thy-breadcrumb-item>
</thy-breadcrumb>
```

Display of Results as follows:
<example name="thy-breadcrumb-basic-example"></example>

## With Icons

<example name="thy-breadcrumb-icon-example"></example>


## Separator

<example name="thy-breadcrumb-separator-example"></example>

## Active

<example name="thy-breadcrumb-with-active-example"></example>