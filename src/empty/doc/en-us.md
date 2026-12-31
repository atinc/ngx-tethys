---
category: display
title: Empty
subtitle: Empty State
description: Placeholder component shown when there is no data.
---

<alert>Placeholder component shown when there is no data.</alert>

## When to use

Used to explicitly inform the user when no data is available.

## Module import
```ts
import { ThyEmptyModule } from "ngx-tethys/empty";
```

<examples />

## Default text

When `thyMessage` is not provided, the component uses the built-in locale default text, which is "No data" in Chinese. To customize the prompt, pass `thyMessage` directly:

```html
<thy-empty thyMessage="No data"></thy-empty>
```

For multilingual support, translate the text on the caller side and then pass it in:

```html
<thy-empty [thyMessage]="'common.tips.NO_RESULT' | translate"></thy-empty>
```
