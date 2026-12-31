---
category: form
title: Select
subtitle: Select
---

<alert>Dropdown select component, including the native-based `thy-native-select` and the fully customized `thy-select`</alert>

## When to Use
- Use `thy-native-select` for simple scenarios where the browser's default select style is acceptable
- Use `thy-select` for scenarios that require a consistent UI style and more complex interactions

## Module Import
```ts
import { ThySelectModule } from "ngx-tethys/select";
```

## Non-body Scroll Events Need to Update CDK Position
When using select-related components, scroll events on the body refresh the overlay position. Scroll events on a custom container do not refresh it. You can add the `cdkScrollable` directive to the custom container to achieve this. Note that you need to import the relevant package: `import {ScrollingModule} from '@angular/cdk/scrolling';`. For more information, refer to [scrolling/api](https://material.angular.io/cdk/scrolling/api).

<examples />
