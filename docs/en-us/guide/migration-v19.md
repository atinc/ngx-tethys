---
title: 19.x Migration Guide
path: 'migration-v19'
order: 988
hidden: true
---

<alert>This document will help you upgrade from ngx-tethys 18.x to 19.x.</alert>

## Before You Start

- First, make sure `Node.js >=18.19.0`
- Create a new branch for the upgrade, or back up your current branch

## Automatic Upgrade
Run the `ng update ngx-tethys` command to upgrade automatically. This command primarily handles the following:
- Upgrades `ngx-tethys` to version `19.x` and updates dependency version numbers in package.json
- Automatically upgrades the dependent CDK and Angular libraries to version `19.x` and updates dependency version numbers in package.json
