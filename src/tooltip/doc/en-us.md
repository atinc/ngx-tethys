---
category: display
title: Tooltip
subtitle: Text Tooltip
---

<alert>A simple text tooltip.</alert>

## When to Use
- Shows a tooltip on mouse hover and hides it on mouse leave.
- Used to replace the system default `title` tooltip, providing explanatory text for `text/buttons/actions`.

## Module Import
```ts
import { ThyTooltipModule } from "ngx-tethys/tooltip";
```

## Basic Usage
``` html
 <button thyTooltip="Hello, welcome to PingCode"> Show tooltip </button>
```

## Global Configuration
The default options for Tooltip can be specified by providing a `ThyGlobalTooltipConfig` instance for the `THY_TOOLTIP_DEFAULT_CONFIG_TOKEN` token in the application root module.
```
@NgModule({
  providers: [
    { 
        provide: THY_TOOLTIP_DEFAULT_CONFIG_TOKEN, 
        useValue: {
           offset: 4,
           panelClass: 'thy-tooltip-panel'
        }
    }
  ]
})
```
The default configuration is as follows:
```
export const thyTooltipDefaultConfig: ThyGlobalTooltipConfig = {
    showDelay: 200,
    hideDelay: 100,
    touchendHideDelay: 1500,
    offset: 4,
    panelClass: 'thy-tooltip-panel',
    tooltipPin: false,
    scrollThrottleSeconds: 20
};

```

## Scroll Events on Non-body Containers Need to Update the CDK Position
When using tooltip-related components, scroll events on the body refresh the tooltip position. Scroll events on a custom container will not refresh it. You can add the `cdkScrollable` directive to the custom container to achieve this. Note that you need to import the relevant package `import {ScrollingModule} from '@angular/cdk/scrolling';`. For more information, see [scrolling/api](https://material.angular.io/cdk/scrolling/api).

## Dynamic Creation via Service
Generally, using the Tooltip directive is enough for most scenarios. If in some special cases you cannot use the directive, you can also create a Tooltip via ThyTooltipService and control it flexibly.
``` ts
export class ExampleComponent implements OnInit {
    @ViewChild('tooltipHost', { static: true , read: ElementRef<HTMLElement>}) tooltipHostElementRef: ElementRef<HTMLElement>;

    private tooltipRef: ThyTooltipRef;

    private tooltipService = inject(ThyTooltipService);

    constructor() {}

    ngOnInit(): void {
        this.tooltipRef = this.tooltipService.create(this.tooltipHostElementRef, {
            placement: 'top'
        });
        // Show tooltip
        this.tooltipRef.show('Hello, welcome to PingCode', 200);
        // Hide tooltip 
        this.tooltipRef.hide(200);
        // Destroy tooltipRef
        this.tooltipRef.dispose();
    }
}

```


<examples />