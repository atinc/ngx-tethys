---
category: layout
title: Layout
subtitle: Layout
---

<alert>Overall layout container component.</alert>

## When to Use
Used for overall layout. When using `ngx-tethys`, all elements are required to be inside a layout component.

## Module Import
```ts
import { ThyLayoutModule } from "ngx-tethys/layout";
```
## Component Overview
`layout` contains multiple sub-layout components, which can be used as components or directives:
- `thy-layout, [thyLayout]`: Layout container component; can be nested inside.
- `thy-header, [thyHeader]`: Header layout container component; can contain any nested elements, and can only be placed inside `thy-layout` or `[thyLayout]`.
- `thy-sidebar, [thySidebar]`: Sidebar; can contain any nested elements, and can only be placed inside `thy-layout` or `[thyLayout]`.
- `thy-content, [thyContent]`: Content layout component; can nest `thy-content-section, [thyContentSection]`, `thy-content-main, [thyContentMain]`, and any other elements; can only be placed inside `thy-layout` or `thyLayout`, and its content fills the remaining height of the entire screen.
- `thy-content-section, [thyContentSection]`: Content section area component; can contain any nested elements, and can only be placed inside `thy-content` or `thyContent`.
- `thy-content-main, [thyContentMain]`: Main content area; can contain any nested elements, and can only be placed inside `thy-content` or `thyContent`; its content fills the remaining height of the entire screen.

> Note: All layouts are implemented with `flex`; please pay attention to <a href="http://caniuse.com/#search=flex" target="_blank">browser compatibility</a>.

## How to Use
All layout components support both component and directive usage.
```html
<thy-layout>
  <thy-header thyTitle="Header"></thy-header>
  <thy-content> Content </thy-content>
</thy-layout>

<div thyLayout>
  <div thyHeader> Header </div>
  <div thyContent> Content </div>
</div>
```