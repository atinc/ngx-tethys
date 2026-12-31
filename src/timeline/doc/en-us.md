---
category: display
title: Timeline
subtitle: Timeline
---

<alert>Displays chronological flow information.</alert>

## Module Import
```ts
import { ThyTimelineModule } from "ngx-tethys/timeline";
```

## Features
 - Supports custom timeline ordering, ascending or descending
 - Supports custom timeline position: left, right, center
 - Supports custom timeline-item position: left, right
 - Supports custom timeline-item timeline dots, with customizable icons
 - Supports a custom template for the other side of a timeline-item

## Position Display
- The position of `timeline` controls the overall timeline position: `left` places the timeline on the left with content on the right; `right` places the timeline on the right with content on the left; `center` centers the timeline with content displayed alternately on both sides
- However, if a `timeline-item` has a template inserted or a custom node position, the `timeline` is displayed centered, with content displayed as above and the template displayed on the other side


<examples />


