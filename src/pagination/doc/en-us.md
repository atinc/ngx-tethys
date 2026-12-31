---
category: display
title: Pagination
subtitle: Pagination
---

<alert>Pagination component for displaying lists of data.</alert>

## When To Use  
- When loading or rendering all data would take a lot of time.
- When users need to browse data by switching pages.

## Module Import
```ts
import { ThyPaginationModule } from "ngx-tethys/pagination";
```

<examples />

## Global Configuration
Pagination supports global configuration for many settings, including the default number of items per page and the labels of the previous/next buttons. The specific configuration is as follows:

```
@NgModule({
    ...,
    imports: [ThyPaginationModule],
    providers: [
        {
            provide: THY_PAGINATION_CONFIG,
            useValue: {
                boundaryLinks: false,
                directionLinks: true,
                pageSize: 20,
                maxCount: 7,
                rangeCount: 5,
                showQuickJumper: true,
                firstText: 'First',
                lastText: 'Last',
                previousText: '',
                nextText: '',
                firstIcon: '',
                lastIcon: '',
                previousIcon: 'angle-left',
                nextIcon: 'angle-right',
                totalPagesFormat: 'Total {total} pages'
            }
        }
    ]
})
```
