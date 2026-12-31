---
title: FAQ
path: 'faq'
order: 100
---

## How is the component documentation generated?
The NGX-TETHYS component library documentation is automatically generated based on [Docgeni](https://github.com/docgeni/docgeni), an out-of-the-box Angular component documentation generation tool.

## Why doesn't the page update after the data changes?

To achieve better performance, most NGX-TETHYS components run in [OnPush](https://angular.io/api/core/ChangeDetectionStrategy) mode, which means directly mutating `@Input()` data will not take effect. Please operate on arrays or objects in an immutable way. For convenience, the NGX-TETHYS `Util` module includes a small immutable utility.

```ts
import { produce } from "ngx-tethys/util";

// Add Item
this.items = [ ...this.items, {
  id : `10`,
  name : `Name 10`
}];
// Or
this.items = produce(this.items).add({
  id : `10`,
  name : `Name 10`
});

// Update Item
this.items = produce(this.items, { idKey: "id" }).update('10', 'New name');

// Remove Item
this.items = this.items.filter(item => item.id !== deleteKey);
// Or
this.items = produce(this.items).remove(item => item.id === deleteKey);

```

## What is the difference between `thyValue="data"`, `[thyValue]="data"`, and `thyValue="{{data}}` in a template?

- With `thyValue="data"`, the component receives the string `data`.
- With `[thyValue]="data"`, the component receives the value stored in the component's `data` variable.
- `thyValue="{{data}}` is equivalent to [thyValue]="data.toString()".

If you need to pass a `number` or `boolean` type, we recommend using [thyValue]="data". Of course, for the `boolean` type, `thyValue="false"` will result in false; all components handle this conversion internally.
