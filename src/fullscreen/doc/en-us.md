---
category: feedback
title: Fullscreen
subtitle: Fullscreen
order: 1
---


<alert>Fullscreen display component.</alert>

## Module Import

```ts
import { ThyFullscreenModule } from "ngx-tethys/fullscreen";
```



## How To Use

The fullscreen feature supports two usage styles: the `thy-fullscreen` component and the `thyFullscreen` directive.
Taking the directive style as an example:
- Add the `thyFullscreen` directive to the outer element and set the fullscreen mode `thyMode` to `emulated`
- Add the `fullscreen-target` attribute to the target element that should go fullscreen
- Add the `fullscreen-launch` attribute to the element that triggers and exits fullscreen

```html
<div thyFullscreen thyMode="emulated" (thyFullscreenChange)="changeFullscreen($event)">
  <div fullscreen-target [style.backgroundColor]="'#fff'" class="p-2">
    <button thyButton="primary" fullscreen-launch>
      {{ btnContent }}
    </button>
    <div class="mt-2">Normal fullscreen</div>
  </div>
</div>
```

<examples />

## Using the Service
The fullscreen module provides the global `ThyFullscreen` service; inject it and call the `launch` method to enter fullscreen.

After entering fullscreen, you can exit and subscribe to related events through the `fullscreenRef` returned by the `launch` function, or exit via the `exit` method on the global `ThyFullscreen` service.

```ts
class MyComponent{
  constructor(private thyFullscreen: ThyFullscreen){}

  open(){
    const fullscreenRef = this.thyFullscreen.launch({
            target: '.fullscreen-target',
            mode: ThyFullscreenMode.emulated,
            emulatedContainer: 'body'
    });
  }

  exit(){
    this.thyFullscreen.exit();
  }
}
```
