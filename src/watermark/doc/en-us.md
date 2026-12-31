---
category: other
title: Watermark
subtitle: Watermark
order: 10
---
<div class="dg-alert dg-alert-info"> Used for watermark generation and real-time preview.</div>

## When to Use

* When the page needs to add a watermark;
* When the page needs a watermark generation preview.

## Module Import

``` ts
import { ThyWatermarkModule } from 'ngx-tethys/watermark';
```

## How to Use
The parent node needs to set ```position: relative```; otherwise, the watermark will be positioned relative to the nearest ancestor element that is not statically positioned.

<examples />

## Custom Styles
```js
// Adjustable watermark styles
interface ThyCanvasConfigType {
    degree?: number; // Offset angle
    color?: string; // Font color
    fontSize?: number | string; // Font size: 12 || 12px
    textLineHeight?: number; // Line height
    gutter?: number[];  // Horizontal and vertical spacing
}
```
