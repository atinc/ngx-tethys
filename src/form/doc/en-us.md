---
category: form
title: Form
subtitle: Form
---

<alert>Form validation and layout component.</alert>

## When To Use

Forms provide data collection, validation, and submission, and include elements such as checkboxes, radio buttons, input fields, and dropdown selectors.
> Before using this component, make sure you have read and understood how to use [Angular Forms](https://angular.io/guide/forms#forms).

## Module Import
```ts
import { ThyFormModule } from "ngx-tethys/form";
```
## Features

- Unified form layout using the `thyForm` directive
- Unified form controls using the `thy-form-group` component
- Unified validation rules and error feedback based on Angular Forms

## Basic Usage

<example name="thy-form-basic-example" />

## Layout
`thyForm` provides three layouts:

- Horizontal: labels and form controls are arranged horizontally (default).
- Vertical: labels and form controls are stacked vertically.
- Inline: form items are arranged horizontally in a row.

<example name="thy-form-layout-example" />

## Form Validation
`thyForm` includes built-in error feedback. Users only need to configure validation error message rules through the `thyFormValidatorConfig` parameter.
The submit button inside the `thyForm` directive needs to bind `(thyFormSubmit)="submit()"`. Once bound, clicking the submit button displays error feedback in real time based on the Angular Forms validation state; if validation passes, the `submit()` function is executed, otherwise an error message is shown.

<example name="thy-form-validate-example" />

## Submit Button
The form submit button is generally displayed on the last row of the form and adjusts according to the form layout, so the `thy-form-group-footer` component is provided for convenience. `Footer` supports the `thyAlign: left | center | right` parameter to configure alignment.

```html
<form thyForm name="demoForm" #demoForm="thyForm">
  ...
  <thy-form-group-footer>
    <button [thyButton]="'primary'" [thyLoading]="saving" thyLoadingText="Signing in..." (thyFormSubmit)="login(demoForm)">
      Sign in
    </button>
    <button [thyButton]="'default'" thyAppearance="link" (click)="cancel()">Cancel</button>
  </thy-form-group-footer>
</form>
```

## Dynamic Form
For schema-driven forms, use `thy-dynamic-form`: generate a field tree from `thyFields` and render it with `thy-form-group`, without relying on the `thyForm` directive.

- **Layout** `thyLayout`: `horizontal` (default) / `vertical` / `inline`; falls back to `THY_FORM_CONFIG.layout` if not provided
- **Column span** `col`: 12-column grid, defaults to 12; ignored in `inline` mode
- **Label width** `thyLabelWidth`: horizontal only, defaults to `120px`, independent of `col`
- **Radio option direction**: when the field's `props.inline` is `true`, options are arranged horizontally (compatible with the legacy `props.layout: 'flex'`; an explicit `props.inline` takes precedence). Independent of the form's `thyLayout`.
- **Validation**: field-level `errorMessages` takes precedence, otherwise `ThyFormValidatorLoader` is used; `(thySubmit)` only emits a value after validation passes
- **Other**: content projection for the action area; `reset()` restores `defaultValue` and clears errors; `(thyFieldValueChange)` can modify `thyFields`/`thyValue`; changes to `key`/`kind`/validators rebuild the field tree

### Custom Field Types
Field rendering uses a unified registry: the library provides `input` / `textarea` / `number` / `select` / `checkbox` / `radio` / `switch` / `time` / `date` / `dateRange`; applications register custom kinds via `provideThyDynamicFormFieldTypes`. **For the same kind, later registrations override earlier ones**; priority: library presets < DI.

Extension conventions: wrap components in a second layer (do not inherit library field components); schemas can extend `ThyFormFieldBaseSchema` for type augmentation.
- Always passed down: `field`, `fieldSchema`, `size`, `invalid` (bind `[formField]` in the template; `key` / `props` come from `fieldSchema`)
- When `props.multiple === true`, the default value is `[]`; an empty array does not satisfy `required`
- Signal Forms requires `[formField]` to be written on the field component's template, so a bare control cannot be used directly as a registered component

```ts
import {
  provideThyDynamicFormFieldTypes,
  ThyFormFieldBaseSchema,
  ThyFormFieldSchemaWith
} from 'ngx-tethys/form';

interface MemberProps { label?: string; multiple?: boolean; options?: { value: string; label: string }[] }
interface MemberSchema extends ThyFormFieldBaseSchema<'member', MemberProps> {}
type AppFieldSchema = ThyFormFieldSchemaWith<MemberSchema>;

providers: [
  provideThyDynamicFormFieldTypes([{ kind: 'member', component: AppMemberField }])
]

const fields: AppFieldSchema[] = [
  { key: 'assignee', kind: 'member', props: { label: 'Assignee', multiple: true, required: true } }
];
```

An unregistered kind displays `Unsupported field kind.`.

<example name="thy-form-dynamic-example" />

## Multi-column Layout
To display multiple form controls on the same row, the form needs to work with layout components, using `thyRow` and `thyCol` to set layout rules.
```html
<form
  thyForm
  thyLayout="vertical"
>
  <div thyRow [thyGutter]="30">
    <thy-form-group thyCol [thySpan]="24" thyLabelText="Username" thyLabelRequired>
      ...
    </thy-form-group>

    <thy-form-group thyCol [thySpan]="12" thyLabelText="Email" thyLabelRequired>
      ...
    </thy-form-group>

    <thy-form-group thyCol [thySpan]="12" thyLabelText="Number" thyLabelRequired>
     ...
    </thy-form-group>
  </div>
</form>

```
## Global Configuration
For form layout and footer alignment, the corresponding components support setting parameters individually. If you need to globally replace the default configuration, you can configure the value of the `THY_FORM_CONFIG` injection token as follows:
```ts
@NgModule({
    providers: [
        ...
        { 
            provide: THY_FORM_CONFIG,
            useValue: { layout: 'horizontal', footerAlign: 'left' }}
        ...
    ]
})
export class AppModule { }
```

Global validation messages are configured by injecting `THY_VALIDATOR_CONFIG`:
```ts
@NgModule({
    providers: [
        ...
        { 
            provide: THY_VALIDATOR_CONFIG,
            useValue: { globalValidationMessages: { username: { required: 'Username is required'} } }
        }
        ...
    ]
})
export class AppModule { }
```
