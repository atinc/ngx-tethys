---
category: layout
title: Skeleton
subtitle: Skeleton
---
<div class="dg-alert dg-alert-info"> Provides a placeholder graphic combination where content needs to wait to load.</div>

## When To Use
* When the network is slow and loading takes a long time.
* In lists or cards with large amounts of text and image content.
* Only suitable for use during the first data load.

## Module Import

``` ts
import { ThySkeletonModule } from 'ngx-tethys/skeleton';
```

## Basic Usage
<example name="thy-skeleton-circle-example" />

<example name="thy-skeleton-rectangle-example" />

## Custom Composition
* Personalize your own skeleton shapes through custom templates.

<example name="thy-skeleton-custom-example" />

## Global Configuration
Skeleton supports global configuration for animation, animation speed, primary color, secondary color, and more:

```
@NgModule({
    ...,
    imports: [ThySkeletonModule],
    providers: [
           {
            provide: THY_SKELETON_CONFIG,
            useValue: {
                thyAnimatedInterval: 1.5,
                thyPrimaryColor: '#F7F7F7',
                thySecondaryColor: '#eeeeee',
                thyAnimated: true
            }
        }
    ]
})
```
