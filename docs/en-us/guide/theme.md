---
title: Theme Styles
path: 'theme'
order: 40
---

After adding the component library via `ng add ngx-tethys`, styles are automatically added to `angular.json`:
```json
{
    "styles": [
        "node_modules/ngx-tethys/styles/index.scss"
    ]
}
```

If you need to customize some styles or modify variables, you can import them separately in `styles.scss`:

```sass
@use "ngx-tethys/styles/index.scss";
```

<alert>Since v12, ngx-tethys uses the latest SASS module system, and using @use instead of @import is recommended</alert>

To modify variables, use the following approach:

```sass
@use "ngx-tethys/styles/variables.scss" with (
    $primary: #348fe4,
    ...
);
```

Since v13, ngx-tethys only exports style files in the `styles/*` folder. All internal styles files of components cannot be imported directly. The publicly available styles are as follows:

```sass
// Includes all styles
@use "ngx-tethys/styles/index.scss"; 
@use "ngx-tethys/styles/index"; 
@use "ngx-tethys"; 

// Includes all variables and mixins
@use "ngx-tethys/styles/basic.scss";
@use "ngx-tethys/styles/basic";

// Includes all variables
@use "ngx-tethys/styles/variables.scss";
@use "ngx-tethys/styles/variables";
```

Importing the styles of a single component on its own is not supported by default. Of course, you can enable importing all style files by setting the `...build.options. stylePreprocessorOptions` option in `angular.json`, but this is risky because internal scss file names and paths may change.
 
```json
    "stylePreprocessorOptions": {
        "includePaths": ["node_modules/"]
    }
```
