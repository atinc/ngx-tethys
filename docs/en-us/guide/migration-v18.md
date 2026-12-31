---
title: 18.x Migration Guide
path: 'migration-v18'
order: 989
hidden: true
---

<alert>This document will help you upgrade from ngx-tethys 17.x to 18.x.</alert>

## Before You Start

- First, make sure `Node.js >=18.19.0`
- Create a new branch for the upgrade, or back up your current branch

## Automatic Upgrade
Run the `ng update ngx-tethys` command to upgrade automatically. This command primarily handles the following:
- Upgrades `ngx-tethys` to version `18.x` and updates dependency version numbers in package.json
- Automatically upgrades the dependent CDK and Angular libraries to version `18.x` and updates dependency version numbers in package.json
