---
category: display
title: Image
subtitle: Image
---

<alert>Previewable images.</alert>


## When to use
+ Use when images need to be displayed.


## Module import
```ts
import { ThyImageModule } from "ngx-tethys/image";
```

<examples />

## Open via service
The service lets you customize the settings for opening the preview dialog, including the options in `ThyImagePreviewOptions` as well as `startIndex` to specify the index.

The `ThyImagePreviewOptions` options are as follows:
```
export interface ThyImagePreviewOptions {
    closeOnNavigation?: boolean;
    disableClose?: boolean;
    disableKeyboardSelectable?: boolean;
    zoom?: number;
    rotate?: number;
    operations?: ThyImagePreviewOperationType[];
}
```

Among them, `operations` lets you customize the bottom actions. `ThyImagePreviewOperationType` includes the following types:
```
'zoom-out' | 'zoom-in' |  'rotate-right' | 'download' ｜'original-scale' | 'fit-screen' | 'copyLink' | 'view-original' | 'full-screen'
```

<example name="thy-image-service-example" />

## Global configuration
You can configure image preview globally by injecting `THY_IMAGE_DEFAULT_PREVIEW_OPTIONS`. The default configuration is as follows:
```
export const THY_IMAGE_DEFAULT_PREVIEW_OPTIONS_PROVIDER = {
    provide: THY_IMAGE_DEFAULT_PREVIEW_OPTIONS,
    useValue: {
        hasBackdrop: true,
        closeOnNavigation: true,
        disableClose: false,
        disableKeyboardSelectable: false
    }
};
```
