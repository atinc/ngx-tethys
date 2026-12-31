---
title: 10.x Migration Guide
path: 'migration-v10'
order: 998
hidden: true
---

This document will help you upgrade from ngx-tethys 9.x to 10.x.

## Before You Start

- First, make sure Node.js >= 10.13
- Create a new branch for the upgrade, or back up your current branch
- Delete the package-lock.json file in the project

## Automatic Upgrade
 Run the `ng update ngx-tethys` command to upgrade automatically. This command mainly does the following:
- Upgrades `ngx-tethys` to version `10.x` and modifies package.json
- Automatically upgrades the dependent CDK and Angular libraries to version `10.x`
