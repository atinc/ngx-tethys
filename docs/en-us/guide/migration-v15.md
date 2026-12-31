---
title: 15.x Migration Guide
path: 'migration-v15'
order: 992
hidden: true
---

<alert>This document will help you upgrade from ngx-tethys 14.x to 15.x.</alert>

## Before You Start

- First, make sure `Node.js >= 16.10.0`
- Create a new branch for the upgrade, or back up your current branch

## Automatic Upgrade
Run the `ng update ngx-tethys` command to upgrade automatically. This command primarily handles the following:
- Upgrades `ngx-tethys` to version `15.x` and updates dependency version numbers in package.json
- Automatically upgrades the dependent CDK and Angular libraries to version `15.x` and updates dependency version numbers in package.json
