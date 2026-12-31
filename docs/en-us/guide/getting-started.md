---
title: Getting Started
path: 'getting-started'
order: 10
---

## Set Up a Local Project with the CLI

We strongly recommend using the official @angular/cli toolchain to assist development. Below is a simple example; you can read the [official documentation on setting up the environment](https://angular.cn/guide/setup-local) to set up your local development environment and workspace.

### Install the CLI Tool

<tabs mode="code-group">
 <tab label="npm">
 ```bash
npm install -g @angular/cli
```
 </tab>
 <tab label="pnpm">
 ```bash
pnpm add @angular/cli -g 
```
 </tab>
 <tab label="yarn">
 ```bash
yarn add @angular/cli -g 
```
 </tab>
</tabs>

### Create a Project

> Before creating a project, make sure `@angular/cli` has been installed successfully.

Run the following command; `@angular/cli` will create a folder named `my-app` in the current directory and automatically install the corresponding dependencies.

```
ng new my-app
```

### Initial Configuration

Enter the project folder and run the following command to automatically complete the initial configuration for ngx-tethys, including importing modules, adding style files, and adding the icon library.

```
ng add ngx-tethys
```

<img class="mb-2" src="./assets/images/ng-add.png" />

Developers can pass additional options to customize the initial configuration, such as how styles or icons are imported. For details, see the [Schematics](http://lib.worktile.live/ngx-tethys/docs/schematics) section.

### Development and Debugging

Start debugging with one command; once it runs successfully, the welcome page is displayed.

```bash
ng serve --port 0 --open
```

### Build and Deploy

Run `ng build --prod` to bundle the project into the `dist` directory.

## Manual Installation

### Install Components

<tabs mode="code-group">
<tab label="pnpm">
```bash
pnpm install ngx-tethys --save
```
</tab>
<tab label="pnpm">
```bash
pnpm add ngx-tethys --save
```
</tab>
<tab label="yarn">
```bash
yarn add ngx-tethys --save
```
</tab>
</tabs>

### Install Dependencies

```bash
pnpm i @tethys/icons @angular/cdk date-fns@4.1.0 --save
```

### Import Styles

- Add the styles to a project's `architect.build.options.styles` configuration in `angular.json`

  ```json
  {
      "styles": [
          ...
          "node_modules/ngx-tethys/styles/index.scss"
      ]
  }
  ```

- Or import the prebuilt style file in `style.scss`
  ```scss
  @use 'ngx-tethys/styles/index.scss';
  ```

### Import Icons

Add the `assets` configuration to `architect.build.options.assets` in `angular.json`

```json
  "assets": [
      ...
      {
          "glob": "**/*",
          "input": "./node_modules/@tethys/icons",
          "output": "/assets/icons/"
      }
  ]
```

### Import Component Modules

Finally, import the component modules you use into your `app.module.ts` file and your [feature modules](https://angular.cn/guide/feature-modules).

Taking the `ThyButtonModule` module as an example, first import the component module:

```ts
import { NgModule } from '@angular/core';
import { ThyButtonModule } from 'ngx-tethys/button';
import { AppComponent } from './app.component';

@NgModule({
  declarations: [AppComponent],
  imports: [ThyButtonModule]
})
export class AppModule {}
```

Then use it in the template:

```html
<button thyButton="primary">Primary Button</button>
```

<alert>In versions <=11.0.0, `ngx-tethys` provided a root entry `NgxTethysModule` that imported all modules. It will be removed in a future version, so please avoid using the root entry module.</alert>
