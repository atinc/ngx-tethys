---
category: general
title: Styles
subtitle: Styles
---

<alert>Utility style classes.</alert>

## Overview
In addition to basic components, TETHYS provides a large number of utility style classes to quickly achieve common effects such as font size, background color, and spacing. These utility classes reference [Bootstrap V4](https://v4.bootcss.com/), including naming and part of the code implementation.

## Font Size

<example name="thy-styles-font-size-example" />

## Color

<example name="thy-styles-color-example" />

## Spacing

In addition to providing the `Space` component, TETHYS also provides a series of utility style classes for `margin` and `padding` to conveniently modify the appearance of elements. These utility classes follow all responsive breakpoints from `xs` to `xl`.

The utility classes follow this naming format:
- `{property}{sides}-{size}` (applies only to `xs`)
- `{property}{sides}-{breakpoint}-{size}` (applies to `sm`, `md`, `lg`, and `xl`)

`property` values:
- `m` - sets `margin`
- `p` - sets `padding`

`sides` values:
- `t` - sets `margin-top` or `padding-top`
- `b` - sets `margin-bottom` or `padding-bottom`
- `l` - sets `margin-left` or `padding-left`
- `r` - sets `margin-right` or `padding-right`
- `s` - sets `margin-inline-start` or `padding-inline-start`, which is the left side in LTR
- `e` - sets `margin-inline-end` or `padding-inline-end`, which is the right side in LTR
- `x` - sets both `*-left` and `*-right`
- `y` - sets both `*-top` and `*-bottom`
- `blank` - empty; sets `margin` or `padding` on all four sides of the element

`size` values (`$spacer` defaults to `1rem`, which is `16px`):
- `0` - Set it to `0` to remove `margin` or `padding` (0px)
- `1` - (Default) Sets `margin` or `padding` to `$spacer * .25` (4px)
- `2` - (Default) Sets `margin` or `padding` to `$spacer * .5` (8px)
- `3` - (Default) Sets `margin` or `padding` to `$spacer * 0.75` (12px)
- `4` - (Default) Sets `margin` or `padding` to `$spacer * 1` (16px)
- `5` - (Default) Sets `margin` or `padding` to `$spacer * 1.25` (20px)
- `6` - (Default) Sets `margin` or `padding` to `$spacer * 1.5` (24px)
- `7` - (Default) Sets `margin` or `padding` to `$spacer * 1.75` (28px)
- `8` - (Default) Sets `margin` or `padding` to `$spacer * 2` (32px)
- `9` - (Default) Sets `margin` or `padding` to `$spacer * 2.25` (36px)
- `10` - (Default) Sets `margin` or `padding` to `$spacer * 2.5` (40px)
- `auto` - Sets `margin` to `auto`

In CSS, the `margin` property can be negative, while `padding` cannot. To set negative spacing for `margin`, the syntax is similar to positive spacing: add an `n` abbreviation before the size. For example, the negative spacing for `mt-1` is `mt-n1`:

```scss
.mt-n1 {
  margin-top: -0.25rem !important;
}
```

<alert>All sizes are defined through the Sass variable `$spacers`. Except in special cases, all spacing sizes follow the specifications above.</alert>

<example name="thy-styles-spacing-example" />

## Display

If the names of utility classes related to the `display` property do not contain a responsive breakpoint abbreviation (i.e., sm, md, lg, xl, etc.), they apply to all breakpoints, from `xs` to `xl`. This is because all such utility classes apply to `min-width: 0;` and above, so they are not restricted by media queries.

These classes follow this naming format:
- `d-{value}` (applies only to `xs`)
- `d-{breakpoint}-{value}` (applies to `sm`, `md`, `lg`, and `xl`)

`value` values are as follows:
- `none`
- `inline`
- `inline-block`
- `block`
- `table`
- `table-cell`
- `table-row`
- `flex`
- `inline-flex`
- `contents`

<alert>The screen widths covered by media queries start at the given breakpoint and extend to larger screen sizes. For example, .d-lg-none sets the display: none; property at lg and xl screen sizes.</alert>

<example name="thy-styles-display-example" />

## Flex

Set an element to `display: flex;` with the following utility classes:
```html
<div class="d-flex p-2 bd-highlight">I'm a flexbox container!</div>

<div class="d-inline-flex p-2 bd-highlight">I'm an inline flexbox container!</div>
```

Responsive variants also exist for `.d-flex` and `.d-inline-flex`
- `.d-flex`
- `.d-inline-flex`
- `.d-sm-flex`
- `.d-sm-inline-flex`
- `.d-md-flex`
- `.d-md-inline-flex`
- `.d-lg-flex`
- `.d-lg-inline-flex`
- `.d-xl-flex`
- `.d-xl-inline-flex`

### Direction
Set the direction with `.flex-row`, `.flex-row-reverse`, `flex-column`, and `.flex-column-reverse`:

```html
<div class="d-flex flex-row bd-highlight mb-3">
  <div class="p-2 bd-highlight">Flex item 1</div>
  <div class="p-2 bd-highlight">Flex item 2</div>
  <div class="p-2 bd-highlight">Flex item 3</div>
</div>
<div class="d-flex flex-row-reverse bd-highlight">
  <div class="p-2 bd-highlight">Flex item 1</div>
  <div class="p-2 bd-highlight">Flex item 2</div>
  <div class="p-2 bd-highlight">Flex item 3</div>
</div>

<div class="d-flex flex-column bd-highlight mb-3">
  <div class="p-2 bd-highlight">Flex item 1</div>
  <div class="p-2 bd-highlight">Flex item 2</div>
  <div class="p-2 bd-highlight">Flex item 3</div>
</div>
<div class="d-flex flex-column-reverse bd-highlight">
  <div class="p-2 bd-highlight">Flex item 1</div>
  <div class="p-2 bd-highlight">Flex item 2</div>
  <div class="p-2 bd-highlight">Flex item 3</div>
</div>
```

### Justify content

```html
<div class="d-flex justify-content-start">...</div>
<div class="d-flex justify-content-end">...</div>
<div class="d-flex justify-content-center">...</div>
<div class="d-flex justify-content-between">...</div>
<div class="d-flex justify-content-around">...</div>
<div class="d-flex justify-content-evenly">...</div>
```

### Align items
```html
<div class="d-flex align-items-start">...</div>
<div class="d-flex align-items-end">...</div>
<div class="d-flex align-items-center">...</div>
<div class="d-flex align-items-baseline">...</div>
<div class="d-flex align-items-stretch">...</div>
```

### Align self

```html
<div class="align-self-start">Aligned flex item</div>
<div class="align-self-end">Aligned flex item</div>
<div class="align-self-center">Aligned flex item</div>
<div class="align-self-baseline">Aligned flex item</div>
<div class="align-self-stretch">Aligned flex item</div>
```

Fill

```html
<div class="d-flex bd-highlight">
  <div class="p-2 flex-fill bd-highlight">Flex item with a lot of content</div>
  <div class="p-2 flex-fill bd-highlight">Flex item</div>
  <div class="p-2 flex-fill bd-highlight">Flex item</div>
</div>
```

### Grow and shrink

```html
<div class="d-flex bd-highlight">
  <div class="p-2 flex-grow-1 bd-highlight">Flex item</div>
  <div class="p-2 bd-highlight">Flex item</div>
  <div class="p-2 bd-highlight">Third flex item</div>
</div>

<div class="d-flex bd-highlight">
  <div class="p-2 w-100 bd-highlight">Flex item</div>
  <div class="p-2 flex-shrink-1 bd-highlight">Flex item</div>
</div>
```

### Auto margins

```html
<div class="d-flex bd-highlight mb-3">
  <div class="p-2 bd-highlight">Flex item</div>
  <div class="p-2 bd-highlight">Flex item</div>
  <div class="p-2 bd-highlight">Flex item</div>
</div>

<div class="d-flex bd-highlight mb-3">
  <div class="mr-auto p-2 bd-highlight">Flex item</div>
  <div class="p-2 bd-highlight">Flex item</div>
  <div class="p-2 bd-highlight">Flex item</div>
</div>

<div class="d-flex bd-highlight mb-3">
  <div class="p-2 bd-highlight">Flex item</div>
  <div class="p-2 bd-highlight">Flex item</div>
  <div class="ml-auto p-2 bd-highlight">Flex item</div>
</div>
```

With align-items

```html
<div class="d-flex align-items-start flex-column bd-highlight mb-3" style="height: 200px;">
  <div class="mb-auto p-2 bd-highlight">Flex item</div>
  <div class="p-2 bd-highlight">Flex item</div>
  <div class="p-2 bd-highlight">Flex item</div>
</div>

<div class="d-flex align-items-end flex-column bd-highlight mb-3" style="height: 200px;">
  <div class="p-2 bd-highlight">Flex item</div>
  <div class="p-2 bd-highlight">Flex item</div>
  <div class="mt-auto p-2 bd-highlight">Flex item</div>
</div>
```

### Wrap
- `.flex-nowrap`
- `.flex-wrap`
- `.flex-wrap-reverse`

### Order
`order-0` - `order-12`
```html
<div class="d-flex flex-nowrap bd-highlight">
  <div class="order-3 p-2 bd-highlight">First flex item</div>
  <div class="order-2 p-2 bd-highlight">Second flex item</div>
  <div class="order-1 p-2 bd-highlight">Third flex item</div>
</div>
```

### Align content

- `align-content-start`
- `align-content-end`
- `align-content-center`
- `align-content-between`
- `align-content-around`
- `align-content-stretch`

## Visibility
Unlike `display`, using the following classes does not change the element's `display` property and has no effect on layout. HTML elements with `.invisible` still occupy space on the page. The page content is hidden both visually and from users of assistive technologies/screen readers.

```html
<div class="visible">...</div>
<div class="invisible">...</div>
```

## Overflow

Use `overflow-{value}`, `overflow-x-{value}`, and `overflow-y-{value}` to set the overflow behavior of an element as a whole, horizontally, and vertically, respectively. `value` supports `auto`, `hidden`, `visible`, and `scroll`.

```html
<div class="overflow-auto">...</div>
<div class="overflow-x-hidden">...</div>
<div class="overflow-y-scroll">...</div>
```

## Z-index

Use `z-{value}` to set the element's `z-index`. Supports `z-0`, `z-1`, `z-2`, `z-3`, and `z-n1`, where `z-n1` corresponds to `z-index: -1`.

```html
<div class="position-relative z-1">...</div>
<div class="position-relative z-n1">...</div>
```

## Borders
<example name="thy-styles-borders-example" />

## Text

<example name="thy-styles-text-example" />

## Text Icon

<example name="thy-styles-icon-text-example" />

## Editable Text

<example name="thy-styles-editable-example" />

## Vertical Align

```html
<span class="align-baseline">baseline</span>
<span class="align-top">top</span>
<span class="align-middle">middle</span>
<span class="align-bottom">bottom</span>
<span class="align-text-top">text-top</span>
<span class="align-text-bottom">text-bottom</span>
```
<example name="thy-styles-vertical-align-example" />

## Variables

Color variables

```scss
$white: #fff;
$gray-70: #fdfdfd !default;
$gray-80: #fafafa !default; // Background color on option hover; mainly used for table row hover and table index background
$gray-100: #f5f5f5 !default; // Background color for bordered tables, completed task cards, and hovered menu items
$gray-200: #eee !default; // Hover shadow for module sidebar navigation, secondary dividers, some control borders, and message/comment icons
$gray-210: #e9e9e9 !default; // Card module background when the section background is #f3f3f3, used in file details
$gray-300: #ddd !default; // Primary divider, progress bar background, and tertiary icon color
$gray-400: #cacaca !default; // Default search input text, disabled icon color, and some icon colors
$gray-500: #aaa !default; // Border color for add participant/assignee action icons, helper text, and search input text
$gray-600: #999 !default; // Secondary text, such as tab labels
$gray-700: #666 !default; // Primary text
$gray-800: #333 !default; // Headings and emphasized text
$gray-900: #212529 !default;
$black: #000;

$body-color: $gray-800 !default;
$primary: #348fe4 !default;
$secondary: $gray-700 !default;
$success: #73d897 !default;
$info: #5dcfff !default;
$warning: #ffcd5d !default;
$danger: #ff7575 !default;
$pass: #2cccda !default;
$light: $gray-300 !default;
```