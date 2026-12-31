---
category: feedback
title: Slide
subtitle: Slide
description: Slides in from the edge of the parent window and covers part of the parent window content.
order: 30
---

<alert>Slides in from the edge of the parent window and covers part of the parent window content.</alert>

## When To Use

- When you need an additional panel to control the parent window content, opened when needed, such as setting filter conditions.
- When you need to preview additional content, such as displaying a message list or viewing a changelog.

## Module Import
```ts
import { ThySlideModule } from "ngx-tethys/slide";
```

## How To Use

`Slide` mainly provides the `ThySlideService` service for opening slide popups; call the `open` method to open a popup.

### Open a Component
Call the `open` method with the component to load and an optional configuration object to open the popup.

```ts
this.thySlideService.open(ThySlideContentComponent, {
    hasBackdrop: true,
    mode: 'over',
    from: 'right',
});
```

### Open a Template

Call the `open` method with the template `TemplateRef<T>` to load and an optional configuration object to open the popup.

```ts
openSlide(template: TemplateRef<any>) {
    this.thySlideService.open(template, {
        hasBackdrop: true,
        mode: 'over',
        from: 'right',
    });
}
```

<examples />

### Set Global Defaults

The default options for the popup can be specified by providing a `ThySlideConfig` instance for the `THY_SLIDE_DEFAULT_CONFIG` token in the module.

```ts
@NgModule({
  providers: [
    { provide: THY_SLIDE_DEFAULT_CONFIG, useValue: { hasBackdrop: false }}
  ]
})
```
The default configuration is as follows:
```ts
const DEFAULT_OPTIONS = {
    hasBackdrop: true,
    backdropClass: 'thy-slide-backdrop',
    backdropClosable: true,
    closeOnNavigation: true,
    autoFocus: true,
    restoreFocus: true,
    from: 'right',
    panelClass: 'thy-slide',
    containerClass: '',
    role: 'slide',
    offset: 0,
    originActiveClass: 'thy-slide-origin-active',
    mode: 'over',mode: 'over',,
    drawerContainer: ''
};
```

### Sharing Data with the Popup Component
To share data with the popup, pass information to the component via the `initialState` parameter.

```ts
this.thySlideService.open(YourSlideComponent, {
  initialState: { name: 'slide'},
});

@Component({/* */})
class YourslideComponent {
    name: string;
}
```

## Popup Layout Components

`slide` includes the following layout components to easily define the structure of popup content.
- `thy-slide-header`: popup header
- `thy-slide-body`: popup body content
- `thy-slide-body-section`: popup content section component
- `thy-slide-footer`: popup footer

```html
<thy-slide-header thyTitle="slide Title"></thy-slide-header>
<thy-slide-body>
    <thy-slide-body-section>
        slide body
    </thy-slide-body-section>
</thy-slide-body>
<thy-slide-footer>
</thy-slide-footer>
```


