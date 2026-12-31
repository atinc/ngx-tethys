---
category: feedback
title: Message
subtitle: Global Message
order: 10
---

<alert>Lightweight global feedback triggered by user actions.</alert>

## When to Use
- Can provide feedback such as success, warning, error, and loading messages
- A lightweight way to notify users without interrupting their operations.

## Module Import
```ts
import { ThyMessageModule } from "ngx-tethys/message";
```

## Message Types

- success: used to display "success" system messages
- warning: used to display "warning" system messages
- error: used to display "error" system messages
- info: used to display "info" system messages
- loading: used to display "loading" system messages

## Setting Global Defaults

The default options can be specified by providing a `ThyGlobalMessageConfig` instance for the `THY_MESSAGE_DEFAULT_CONFIG` token in the application root module.

```ts
@NgModule({
    providers: [
        { 
            provide: THY_MESSAGE_DEFAULT_CONFIG,
            useValue: {
                pauseOnHover: true,
                duration: 4500,
                maxStack: 8,
                offset: '20',
                showClose: false
            }
        }
    ]
})
```

The default configuration is as follows:
```ts
const THY_MESSAGE_DEFAULT_CONFIG_VALUE = {
    pauseOnHover: true,
    duration: 4500,
    maxStack: 8,
    offset: '20',
    showClose: false
};
```

<examples />
