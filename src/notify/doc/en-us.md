---
category: feedback
title: Notify
subtitle: Notification
order: 10
---

<alert>Used to display notification reminder messages.</alert>

## When to Use
Floats in the corner of the page to show global notification reminder messages.

## Module Import
```ts
import { ThyNotifyModule } from "ngx-tethys/notify";
```

## Notification Types

- success: Used to display "success" type system messages
- warning: Used to display "warning" type system messages
- error: Used to display "error" type system messages
- info: Used to display "info" type system messages

## Notification Popup Position

- bottomLeft: The notification pops up from the top-left corner.
- bottomRight: The notification pops up from the bottom-right corner.
- topLeft: The notification pops up from the top-left corner.
- topRight: The notification pops up from the top-right corner.

<examples />

## Set Global Defaults

The default options for notifications can be specified by providing a `ThyDialogConfig` instance for the `THY_NOTIFY_DEFAULT_CONFIG` token in the application root module.

```ts
@NgModule({
  providers: [
    { provide: THY_NOTIFY_DEFAULT_CONFIG, useValue: { placement: 'topRight' }}
  ]
})
```

The default configuration is as follows:
```ts
const THY_NOTIFY_DEFAULT_CONFIG_VALUE = {
    type: 'blank',
    pauseOnHover: true,
    duration: 4500,
    maxStack: 8,
    placement: 'topRight'
};
```
