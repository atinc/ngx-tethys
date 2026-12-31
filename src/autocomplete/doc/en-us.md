---
category: form
title: AutoComplete
subtitle: AutoComplete
---

<alert>Autocomplete for an input box.</alert>

## When to use
+ When you need an input box rather than a selector.
+ When you need input suggestions or helper hints.

The difference from Select:

+ AutoComplete is a text input with suggestions; users can type freely, and suggestions are auxiliary input.
+ Select chooses from a limited set of options; its focus is selection.


## Module import
```ts
import { ThyAutocompleteModule } from "ngx-tethys/autocomplete";
```

## How to use
The component provides the `thyAutocomplete` directive, which lets you customize the dropdown content. Basic usage:
```html
<div>
  <input
    thyInput
    [(ngModel)]="value"
    [thyAutocomplete]="auto"
    (ngModelChange)="valueChange($event)"
  />
  <thy-autocomplete #auto>
    <thy-option *ngFor="let item of listOfOption" [thyLabelText]="item.label" [thyValue]="item.value"></thy-option>
  </thy-autocomplete>
</div>
```

## Basic usage
<example name="thy-autocomplete-basic-example" />

## Highlight the first item
<example name="thy-autocomplete-active-example" />

## Custom dropdown styles
<example name="thy-autocomplete-custom-example" />

## Appearance
<example name="thy-autocomplete-appearance-example" />


## Global dropdown configuration

You can specify the default dropdown options by providing a `ThyAutocompleteConfig` instance through the `THY_AUTOCOMPLETE_DEFAULT_CONFIG` token.

```ts
@NgModule({
  providers: [
    { provide: THY_AUTOCOMPLETE_DEFAULT_CONFIG, useValue: { placement: 'topRight' }}
  ]
})
```

The default configuration is as follows:
```ts
const DEFAULT_OPTIONS = {
    hasBackdrop: false,
    panelClass: '',
    closeOnNavigation: true,
    insideClosable: true,
    manualClosure: false,
    outsideClosable: true,
    originActiveClass: 'thy-autocomplete-origin-active'
};
```
