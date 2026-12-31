---
category: other
title: Guider
subtitle: Onboarding Guide
---

<alert>The onboarding guide component helps users effectively and quickly understand product features and get familiar with the product, so they can easily get started, experience product features, and achieve their goals.</alert>

## When to Use

- When you need to guide users on how to operate the product, or reduce the learning curve and help users get started quickly.
- Guide users to use product features or newly launched features.

## Module Import
```ts
import { ThyGuiderModule } from "ngx-tethys/guider";
```

## How to Use
The onboarding guide requires importing the `ThyGuider` service. Use the `ThyGuider.create` method provided by the service, passing in the relevant configuration, to generate a `thyGuiderRef`, which is then used to move forward, go back, close, and perform other operations in the guide.

```typescript
this.guiderRef = this.thyGuider.create({
    steps: [
        {
            key: 'basic-hint-target',
            target: '.basic-hint-target',
            data: {
                image: '',
                title: 'Basic onboarding tour',
                description: 'Configure the relevant information to get started'
            }
        }
    ] as ThyGuiderStep[]
});

startTour() {
    this.guiderRef.start();
}
```

```html
<button class="basic-hint-target" thyButton="primary" (click)="startTour()">Start</button>
```

<examples />

## Custom Display Position
The onboarding guide allows you to customize the position of the highlighted area and the tip panel.
By configuring property values in `ThyGuiderStep`, you can make the onboarding guide tip panel appear wherever you want: relative to an element or relative to the entire current page.
The position of the tip content is based on the target area's `ThyPlacement` value. For detailed configuration, refer to
  <a href="http://lib.worktile.live/ngx-tethys/components/popover/examples" target="_blank">Popover Document</a>.

Display effect:
<example name="thy-guider-custom-position-example" inline>