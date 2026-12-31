---
category: general
title: Theme
subtitle: Theme
---

<alert>Theme</alert>
When you need to use a theme.

## How it works
The component library uses [CSS variables](https://developer.mozilla.org/zh-CN/docs/Web/CSS/--*) to implement multiple themes and currently supports two themes: `light theme` and `dark theme`.


## Variable design
Inside ngx-tethys, Sass variables and CSS variables coexist, and two built-in palettes are provided for light and dark themes.
<example name="thy-theme-color-example"/>


## Basic usage
You can use `$gray-*` variables directly in .scss files, and access theme colors via `var(--gray-*)` in .html, .ts, .scss, and other files.
<example name="thy-theme-basic-example"/>


## Switching themes
The component library sets the current theme through the `theme` attribute on the `:root` element; simply change this attribute to switch themes.
<example name="thy-theme-switch-example">

## Notes
ngx-tethys uses CSS variables to build themes. Using `rgba` is not supported, nor are Sass functions such as `color.adjust()` and `color.scale-color()` for calculating on CSS variables.
