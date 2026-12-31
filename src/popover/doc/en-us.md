---
category: feedback
title: Popover
subtitle: Popover
order: 1
---

<alert>Pop-up floating layer.</alert>

## Module Import
```ts
import { ThyPopoverModule } from "ngx-tethys/popover";
```

## How to Use
`Popover` provides two ways to open a popover component or template: the `ThyPopover` service and the `thyPopover` directive. Opening a popover with `ThyPopover` requires passing the `origin` trigger element; the popover calculates and maintains its popup relationship relative to `origin` based on `placement`.

The `thyPopover` directive differs from opening via the service as follows:
- Binds the configured trigger event (click/hover/focus) to the directive host element, and passes `origin` and `viewContainerRef` by default
- Except for the common property parameters `thyPlacement`, `thyShowDelay`, `thyHideDelay`, `thyAutoAdaptive`, and `thyDisabled`, all other properties are passed through the `thyConfig` parameter object

### Opening a Component
Call the `open` method and pass the component or template to load along with a configuration object to open the popover. The `open` method returns an instance of `ThyPopoverRef`:
```ts
const popoverRef = popover.open(ProfileComponent, {
  origin: event.currentTarget,
  placement: 'top'
});
```

`ThyPopoverRef` provides a reference to the opened popover, which you can use to close the popover and receive notifications after it is closed.
```ts
popoverRef.afterOpened().subscribe(result => {
  console.log(`Popover result: ${result}`); // Bar!
});
popoverRef.afterClosed().subscribe(result => {
  console.log(`Popover result: ${result}`); // Bar!
});

popoverRef.close('Bar!');
```

A component created through `ThyPopoverRef` can inject `ThyPopoverRef` and use it to close the popover containing that component. When closing, an optional result value can be provided; it will be forwarded as the result to related events such as `afterClosed`.

```ts
@Component({/* ... */})
export class YourPopover {
  constructor(public popoverRef: ThyPopoverRef<YourPopover>) { }

  closePopover() {
    this.popoverRef.close('Bar!');
  }
}
```

### Opening a Template

The `open` method of the `ThyPopover` service supports not only components but also `TemplateRef<T>`. The template can be passed as a parameter or obtained from the view via `@ViewChild()`.

```ts
openProfile(template: TemplateRef<any>) {
    const popoverRef = popover.open(template, {
       origin: event.currentTarget,
       placement: 'top'
    });
}
```

### Setting Global Defaults for Opening Popovers

The default options can be specified by providing a `ThyPopoverConfig` instance for the `THY_POPOVER_DEFAULT_CONFIG` token in the application root module.

```ts
@NgModule({
  providers: [
    {
        provide: THY_POPOVER_DEFAULT_CONFIG,
        useValue: {
            hasBackdrop: false,
            originActiveClass: 'active'
        }
    }
  ]
})
```
The default configuration is as follows:
```ts
export const THY_POPOVER_DEFAULT_CONFIG_VALUE = {
    hasBackdrop: true,
    backdropClass: 'thy-popover-backdrop',
    panelClass: '',
    offset: 0,
    backdropClosable: true,
    closeOnNavigation: true,
    placement: 'bottom' as ThyPlacement,
    insideClosable: false,
    manualClosure: false,
    originActiveClass: 'thy-popover-origin-active',
    autoAdaptive: false,
    minWidth: '240px'
};
```

### Controlling Adaptive Positioning

By default, the popover selects an available position from the current `placement` and its candidate positions based on the viewport. If you want it to always display at the specified position without flipping to candidate positions, you can disable `flexiblePosition` in the global configuration.

At the application level, you can use `provideTethys` and `withGlobalConfig` to disable adaptive positioning for all components that use the overlay:

```ts
import { provideTethys, withGlobalConfig } from 'ngx-tethys';

provideTethys(
  withGlobalConfig({
    overlay: {
      flexiblePosition: false
    }
  })
);
```

`canPush` independently controls whether the popover may be pushed back into the viewport when none of the candidate positions fit. Components that support `canPush` prioritize component or instance configuration, and fall back to the global configuration:

```ts
provideTethys(
  withGlobalConfig({
    overlay: {
      canPush: false
    }
  })
);
```

### Sharing Data with the Popover Component
To share data with the popover, pass the information to the component via the `initialState` parameter.

```ts
const popoverRef = popover.open(YourPopoverComponent, {
  initialState: { name: 'peter' },
});

@Component({/* */})
class YourPopoverComponent {
    name: string;
}
```

<examples />
