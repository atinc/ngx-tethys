---
category: form
title: Radio
subtitle: Radio
---

<alert>Radio button.</alert>

## When To Use
Used to select a single state from multiple options. Since the options are visible by default, there should not be too many options.

## Module Import
```ts
import { ThyRadioModule } from "ngx-tethys/radio";
```

## How To Use

- When used standalone, either the `thyRadio` or `thyRadioButton` style can be used.
- When selecting one option from a group, use `thy-radio-group`:
  - Place `thyRadio` / `thyRadioButton` inside the group;
  - Or configure the option list via `thyOptions` (`value` should be unique within the group). If both are provided, `thyOptions` takes precedence.
  - Use `thyInline` to control whether options in the group are arranged horizontally; the default is vertical. The old `thyLayout="flex"` is deprecated; use `thyInline` instead.

## Code Examples

<examples />