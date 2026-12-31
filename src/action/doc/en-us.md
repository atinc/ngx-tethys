---
category: general
title: Action
subtitle: Action
---

<alert>Another instant action.</alert>

## When to use
Use when you need to perform an action with an icon or an icon plus text in a non-button scenario.

## Module import
```ts
import { ThyActionModule } from "ngx-tethys/action";
```

## How to use

Both component and directive usage are supported:
```html
<a href="javascript:;" thyAction thyActionIcon="vertical-view-lines"></a>
<a href="javascript:;" thyAction><thy-icon thyName="vertical-view-lines"></thy-icon></a>

<thy-action  thyActionIcon="vertical-view-lines"></thy-action>
<thy-action><thy-icon thyName="vertical-view-lines"></thy-icon></thy-action>
```

Manually triggered success and error feedback is also supported:
```html
<a #action1 thyAction thyIcon="copy" href="javascript:;" (click)="action1.success()"></a>
<a #action2 thyAction thyIcon="copy" href="javascript:;" (click)="action2.error({ duration: 2000 })"></a>
```


<examples />
