---
category: display
title: Progress
subtitle: Progress
---


<alert>Displays the current progress.</alert>

## Module Import
```ts
import { ThyProgressModule } from "ngx-tethys/progress";
```

<examples />

## Stacked
Stacked mode displays multiple progress bars. Pass an array to thyValue, where each item is a progress bar. Each progress bar can be configured with a progress value, color, label, and tips. `color` specifies the progress bar color and supports theme colors `primary | success | info | warning | danger` or any valid CSS color value.
```ts
export interface ThyProgressStackedValue {
    value: number;
    color?: ThyProgressColor | string;
    label?: string;
    tips?: string | TemplateRef<unknown>;
}
```
<example name="thy-progress-stacked-example" />  
