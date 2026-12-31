---
category: general
title: Icon
subtitle: Icon
order: 30
---

<alert>Vector icons.</alert>

`thy-icon` supports icon fonts and SVG icons; when `thyName` is an image resource URL (such as `http(s)`, `data:image/...`, or a static path with a `.png` / `.svg` suffix and no namespace colon), it generates the same root node `<svg>` as a vector icon, containing an SVG `<image>` referencing that URL, and its size still changes with `font-size`.

## Module Import

```ts
import { ThyIconModule } from "ngx-tethys/icon";
```

## Registering Icon Libraries
ICON depends on icon libraries. Tethys natively provides two standard icon libraries, registered as follows:

```ts
import { ThyIconRegistry } from 'ngx-tethys/icon';
import { DomSanitizer } from '@angular/platform-browser';

export class AppModule {
    constructor() {
        const iconRegistry = inject(ThyIconRegistry);
        const sanitizer = inject(DomSanitizer);
        // Register the defs SVG sprite
        iconRegistry.addSvgIconSet(sanitizer.bypassSecurityTrustResourceUrl(`assets/icons/defs/svg/sprite.defs.svg`));
        // Register the symbol SVG sprite
        iconRegistry.addSvgIconSet(sanitizer.bypassSecurityTrustResourceUrl(`assets/icons/symbol/svg/sprite.symbol.svg`));
    }
}
```

> If no icon library is registered, the error `Error retrieving icon: Unable to find icon with the name ":icon-name"` will occur.

## Icon Collection
<example name="thy-icon-all-example" inline />

## Registering Third-Party Icon (Libraries)
The icon component supports any third-party vector icon library. Registration is required before use; it supports both single SVG icons and icon collection registration.
`ThyIconRegistry` is an injectable service that lets you associate icon names with SVG URLs or HTML strings.
For third-party icon library registration, refer to the standard icon library registration method:

```ts
// Register a defs SVG sprite
iconRegistry.addSvgIconSet(domSanitizer.bypassSecurityTrustResourceUrl(`assets/icons/defs/svg/sprite.defs.svg`));
// Register a symbol SVG sprite
iconRegistry.addSvgIconSet(domSanitizer.bypassSecurityTrustResourceUrl(`assets/icons/symbol/svg/sprite.symbol.svg`));
```

## Basic Usage
The icon component supports three appearances: `outline`, `fill`, and `twotone`. You can set the appearance with `thyAppearance`, or by appending `-appearance suffix` to `thyName`.
```html
<thy-icon thyName="bell"></thy-icon>
<thy-icon thyName="bell-fill"></thy-icon>
<thy-icon thyName="bell" thyAppearance="fill"></thy-icon>

```
<example name="thy-icon-basic-example" />

## Image URL

Pass an image URL or data URL via `thyName` to use a custom icon (such as a user avatar or brand image). It can be combined with attributes such as `thyRotate`.

```html
<thy-icon thyName="https://example.com/icon.png"></thy-icon>
<thy-icon [thyName]="assetsPathOrDataUrl"></thy-icon>
```

<example name="thy-icon-image-example" />

## Two-Tone Icon twotone
A two-tone icon requires the type to be set to `twotone` along with setting `thyTwotoneColor`. For the SVG of a two-tone icon to work, it must contain a `path` whose id contains `secondary-color`; the `fill` attribute of that `path` will be filled with the provided `thyTwotoneColor`.
```html
<thy-icon class="text-info" 
   thyName="pause-circle" 
   thyAppearance="twotone" 
   thyTwotoneColor="#52c41a">
</thy-icon>
```
<example name="thy-icon-twotone-example" />

## Custom Namespace
By default, icons are looked up by icon name in the default namespace. When `thyName` is set to `mat:thumbs-up`, the corresponding icon is looked up in the `mat` namespace, and the namespace must be passed when registering the icon:
```ts
 iconRegistry.addSvgIconInNamespace(
            'mat',
            'thumbs-up',
            domSanitizer.bypassSecurityTrustResourceUrl(`assets/images/icons/thumbs-up.svg`)
```
<example name="thy-icon-namespace-example" />

## Rotating Icons

<example name="thy-icon-rotate-example" />


## Enable Background Fill

<example name="thy-icon-legging-example" />
