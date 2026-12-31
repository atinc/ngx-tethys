---
category: form
title: Mention
subtitle: Mention
---

<alert>Mention component.</alert>


## When To Use
Used to mention someone or something while typing, commonly in comments or chat.

## Module Import
```ts
import { ThyMentionModule } from "ngx-tethys/mention";
```

## How To Use
The mention component is generally used together with `input` or `textarea`, and multiple mention rules can be configured on the same input. The mention directive requires `Mention[]`, and each `Mention` requires a data source `data` and a trigger `trigger` (the trigger is the character typed to open the selection popup, such as `@`, `#`, `/`).

```html
<input
    placeholder="Mention people using @"
    thyInput
    [thyMention]="mentions"
    [(ngModel)]="value"
  />
```

```ts
export class ThyMentionBasicExampleComponent implements OnInit {
    ...
    mentions: Mention[] = [
        {
            trigger: '@',
            data: mockUsers as Array<{ name: string; display_name: string }>,
        }
    ];
}
```

<examples />
