---
title: Hotkey
subtitle: Hotkey
---

<alert>Keyboard hotkeys.</alert>

## When to Use

Use when you need to configure global shortcut key operations or shortcut key operations within a specific area.

## Module Import
```ts
import { ThyHotkeyModule } from "@tethys/cdk/hotkey";
```

## Component Overview
When a hotkey (a key or key sequence) is pressed on the keyboard, it triggers an action on the target element. By default, if the target element is a form element, the focus event is triggered; otherwise the click event is triggered 

## Basic Usage
Pass the Code corresponding to the hotkey to the directive
```html
 <input thyHotkey="Control+m" thyInput />
```
<example name="thy-hotkey-basic-example" />

If you are not sure about the Code for a hotkey, you can look it up using the input box below
<example name="thy-hotkey-query-example" />

## Using the ThyHotkeyDispatcher Service

```typescript
export class ExampleComponent implements OnInit {
    constructor(private hotkeyDispatcher: ThyHotkeyDispatcher) {}

    ngOnInit(): void {
        this.hotkeyDispatcher.keydown(this.thyHotkey, scope).subscribe((event: KeyboardEvent) => {
            // do something
        });
    }
}
```

## Utility Functions

```ts
import { hotkey, isHotkey } from "@tethys/cdk/hotkey";
```

| Function | Description |
| ------ | ------ |
| hotkey(event: KeyboardEvent) | Get the HotkeyCode corresponding to the keyboard event |
| isHotkey(event: KeyboardEvent, hotkey: string) | Check whether the keyboard event matches the provided HotkeyCode |
