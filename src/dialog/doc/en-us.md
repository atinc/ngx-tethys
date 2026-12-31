---
category: feedback
title: Dialog
subtitle: Dialog
order: 1
---

<alert>Open a modal dialog.</alert>

## When to Use
- Use when you need to pop up an additional dialog over the parent window, such as a form submission dialog.
- Use when you need to ask the user to confirm a cautious operation (such as deletion) a second time.

## Module Import
```ts
import { ThyDialog } from 'ngx-tethys';

// Import ThyDialogRef and ThyDialogSizes as needed
```

## How to Use
The Dialog component provides a `ThyDialog` service for configuring and opening modals.

### Open a Component
You can open a dialog by calling the `open` method and passing the component to load and an optional configuration object. The `open` method returns an instance of `ThyDialogRef`:

```ts
const dialogRef = dialog.open(ProfileComponent, {
  height: '400px',
  width: '600px',
});
```

`ThyDialogRef` provides a reference to the opened dialog. You can use it to close the dialog and receive notifications after it is closed.
```ts
dialogRef.afterOpened().subscribe(result => {
  console.log(`Dialog result: ${result}`); // Bar!
});
dialogRef.afterClosed().subscribe(result => {
  console.log(`Dialog result: ${result}`); // Bar!
});

dialogRef.close('Bar!');
```

Components created through `ThyDialog` can inject `ThyDialogRef` and use it to close the dialog that contains them. When closing, you can optionally provide a result value, which is forwarded as the result to related events such as `afterClosed`.

```ts
@Component({/* ... */})
export class YourDialog {
  constructor(public dialogRef: ThyDialogRef<YourDialog>) { }

  closeDialog() {
    this.dialogRef.close('Bar!');
  }
}
```

### Open a Template

The `open` method of the `ThyDialog` service supports not only components but also `TemplateRef<T>`. The template can be passed as a parameter or obtained from the view via `@ViewChild()`.

```ts
openProfile(template: TemplateRef<any>) {
    const dialogRef = dialog.open(template, {
        height: '400px',
        width: '600px',
    });
}
```

The result is shown below:
<example name="thy-dialog-basic-example" />

### Set Global Defaults for Opening Dialogs

The default options for dialogs can be specified by providing a `ThyDialogConfig` instance for the `THY_DIALOG_DEFAULT_OPTIONS` token in the application root module.

```ts
@NgModule({
  providers: [
    { provide: THY_DIALOG_DEFAULT_OPTIONS, useValue: { hasBackdrop: false }}
  ]
})
```
The default configuration is as follows:
```ts
const DEFAULT_OPTIONS = {
    role: 'dialog',
    hasBackdrop: true,
    backdropClass: '',
    panelClass: '',
    backdropClosable: true,
    closeOnNavigation: true,
    autoFocus: true,
    restoreFocus: true,
    restoreFocusOptions: {
      preventScroll: true
    },
    hostClass: 'thy-dialog-content'
};
```

### Set Global Defaults for the Dialog Footer Layout
The default footer layout values for dialogs can be specified by providing a `ThyDialogLayoutConfig` instance for the `THY_DIALOG_LAYOUT_CONFIG` token in the application root module.
```ts
@NgModule({
  providers: [
    { provide: THY_DIALOG_LAYOUT_CONFIG, useValue: {
        footerAlign: 'right',
        footerDivided: true
    }}
  ]
})
```
The default configuration is as follows:
```ts
const DEFAULT_CONFIG = {
    footerAlign: 'left',
    footerDivided: false
};
```


### Share Data with Modal Components
To share data with a dialog, pass information to the component via the `initialState` parameter.

```ts
const dialogRef = dialog.open(YourDialogComponent, {
  initialState: { name: 'peter' },
});

@Component({/* */})
class YourDialogComponent {
    name: string;
}
```

## Modal Content

`Dialog` comes with the following layout components, making it easy to define the structure of dialog content.

Component| Description 
---| --- 
`thy-dialog-header`| Dialog header
`thy-dialog-footer`| Dialog footer
`thy-dialog-body`| Dialog body content

```html
<thy-dialog-header thyTitle="Dialog Title"></thy-dialog-header>
<thy-dialog-body>
    <p>dialog body</p>
</thy-dialog-body>
<thy-dialog-footer>
    <button thyButton="primary" (click)="thyDialog.close()">OK</button>
    <button thyButton="default" thyAppearance="link" (click)="thyDialog.close()">Close</button>
    <ng-template #description>
      <span class="text-desc">A dialog is currently open</span>
    </ng-template>
</thy-dialog-footer>
```

## Open Confirm
The `ThyDialog` service provides a `confirm` method that supports opening a confirmation prompt by passing a `ThyConfirmConfig` instance.

<example name="thy-dialog-confirm-example" />

The default options for the Confirm dialog can be specified by providing a `ThyConfirmConfig` instance for the `THY_CONFIRM_DEFAULT_OPTIONS` token in the application root module.

```ts
@NgModule({
  providers: [
    { provide: THY_CONFIRM_DEFAULT_OPTIONS, useValue: { 
        title: 'Archive',
        content: 'Archive the 6 selected tasks?',
        okText: 'Archive',
        okType: 'primary',
        cancelText: 'Cancel',
        footerAlign: 'right',
        onOk: () => {
          console.log('Archived 6 tasks');
        }
      }
    }
  ]
})
```
The default configuration is as follows:
```ts
const DEFAULT_OPTIONS = {
  title: 'Confirm Delete',
  okText: 'OK',
  okType: 'danger',
  cancelText: 'Cancel',
  footerAlign: 'left'
};
```
