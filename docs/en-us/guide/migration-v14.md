---
title: 14.x Migration Guide
path: 'migration-v14'
order: 993
hidden: true
---

<alert>This document will help you upgrade from ngx-tethys 13.x to 14.x.</alert>

## Before You Start

- First, make sure you are on `Node.js ^14.15.0 || >>=16.10.0`
- Create a new branch for the upgrade, or back up your current branch

## Automatic Upgrade
Run the `ng update ngx-tethys` command to upgrade automatically. This command primarily handles the following:
- Upgrades `ngx-tethys` to version `14.x` and updates dependency version numbers in package.json
- Automatically upgrades the dependent CDK and Angular libraries to version `14.x` and updates dependency version numbers in package.json
