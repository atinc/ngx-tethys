---
category: form
title: TreeSelect
subtitle: Tree Select
---

<alert>A selection component whose popup shows data as a tree structure. Data can be loaded asynchronously, and both single and multiple selection are supported.</alert>

## Basic usage
Once you set up the matching data, it can be displayed:
```html
<thy-tree-select 
    [thyTreeNodes]="treeSelectNodes"
    [(ngModel)]="selectedValue">
</thy-tree-select>
```
<example name="thy-tree-select-basic-example" />

## Multiple selection
Tree select also supports multiple selection; simply set `thyMultiple` to `true`:
```html
<thy-tree-select [thyTreeNodes]="treeSelectNodes" [thyMultiple]="isMultiple" [(ngModel)]="selectedValue">
  <ng-template #treeNodeTemplate let-node>
    <thy-icon class="prefix-icon" [thyName]="node.expand ? 'folder-open-fill' : 'folder-fill'"></thy-icon>
    {{ node.name }}
  </ng-template>
</thy-tree-select>
```
<example name="thy-tree-select-multiple-example" />
Here `treeNodeTemplate` is also used to change the style of the options.

## Empty options
When there are no options, there is a corresponding display style:
```html
<thy-tree-select [thyTreeNodes]="[]"> </thy-tree-select>

```
You can also customize the hint text when there are no options via `thyEmptyOptionsText`.

<example name="thy-tree-select-empty-selection-example" />

## Asynchronous options
```html
<thy-tree-select
  [thyTreeNodes]="asyncNodes"
  [thyAsyncNode]="true"
  [(ngModel)]="asyncValue"
  [thyGetNodeChildren]="fetchNodeChildren"
  thyChildCountKey="childCount"
></thy-tree-select>
```
```typescript
fetchNodeChildren(node: ThyTreeSelectNode) {
        return of([
            {
                _id: '010101',
                name: 'child-1',
                level: 2,
                icon: 'flag',
                children: []
            },
            {
                _id: '010102',
                name: 'child-2',
                level: 2,
                icon: 'flag',
                children: []
            }
        ]).pipe(delay(600));
    }
}
```

<example name="thy-tree-select-async-fetch-example" />

## Server-side search
After setting `thyServerSearchable` to `true`, the component no longer filters tree nodes on the client. Instead, it passes the search keyword to external logic via the `thyInputChange` event, and after the server returns matching data, `thyTreeNodes` is updated. During the API request, you can control the loading state with `thyLoading`: `true` means loading, and the default `false` means not loading.
```html
<thy-tree-select
  [thyTreeNodes]="treeSelectNodes()"
  [(ngModel)]="selectedValue"
  [thySearchable]="true"
  [thyServerSearchable]="true"
  [thyLoading]="loading()"
  (thyInputChange)="search($event)">
</thy-tree-select>
```
```typescript
search(value: string) {
    this.loading.set(true);
    // Call the API to load matching tree node data
    this.fetchTreeNodes(value).subscribe(data => {
        this.treeSelectNodes.set(data);
        this.loading.set(false);
    });
}
```

<example name="thy-tree-select-server-search-example" />
