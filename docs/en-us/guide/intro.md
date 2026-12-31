---
title: Introduction
path: 'intro'
order: 0
---

`ngx-tethys` is the Angular UI component library of Tethys Design, mainly used for developing enterprise-level mid- and back-office products. It comes from the Worktile frontend team and is currently used in two large enterprise SaaS products, Worktile and PingCode.

## Features
- 📦 An out-of-the-box Angular component library, upgraded in sync with Angular
- 🚀 Powerful and rich components covering most enterprise application scenarios
- 💻 Built with TypeScript, providing complete type definitions
- 🏡 Distilled from the interaction language and visual style of enterprise-level products

## Background
`ngx-tethys` started in 2018. Initially, to respond quickly to business development, it provided only some simple basic components and relied on the `ngx-bootstrap` component library at its core. Years later, it now has 60+ components covering most PC Web scenarios, and the underlying dependency on ngx-bootstrap has been completely removed since version `9.0.0`.

## Current Version
[![npm (scoped)](https://img.shields.io/npm/v/ngx-tethys?style=flat-square)](https://www.npmjs.com/package/ngx-tethys)

## Versioning Rules
`ngx-tethys` shares the same major version number as `@angular/core` and currently supports Angular `^22.0.0`.

## Third-party Dependencies
- Components Dev Kit (CDK)
- date-fns

## Installation
We strongly recommend using the official `@angular/cli` toolchain to assist development. In actual project development, it handles a full range of engineering needs such as building, debugging, proxying, bundling, and deploying TypeScript code.

```bash
ng new PROJECT_NAME
cd PROJECT_NAME
ng add ngx-tethys
```
> If you want to learn more about the features and commands of the CLI toolchain, visit [Angular CLI](https://github.com/angular/angular-cli).
