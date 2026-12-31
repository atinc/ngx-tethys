---
title: Contributing Guide
path: 'contributing'
order: 50
---

This guide will show you how to contribute to `ngx-tethys`. Please take a few minutes to read through it before submitting an issue or pull request.

## Code of Conduct

We have a [Code of Conduct](https://github.com/atinc/ngx-tethys/blob/master/CODE_OF_CONDUCT.md) that we expect all contributors to follow. Please take the time to read it in full to make sure you understand what is and isn't acceptable.

## Transparent Development

All our work lives on the [ngx-tethys board under the T01 Infrastructure project](https://at.pingcode.com/agile/projects/5e75e55dc9ecce3484ed21f0/kanban/5e75ee11c93dc84d996a0c92). Whether you are a core team member or an external contributor, pull requests go through the same review process.

## Bugs

We use the PingCode board to track bugs.
Before reporting a bug, please make sure you have searched existing work items and read our FAQ.

## New Features

If you have an idea to improve our API or add a new feature, simply add a work item to the board and describe your requirements and use cases in detail.

## First Contribution

To help you get started with your first contribution, we have labeled some relatively easy-to-fix bugs and small features with Good First Issue. These issues make great first contributions.

If you plan to start working on an issue, first check the comments under the issue to make sure no one else is already working on it. If no one is working on it, you can assign it to yourself and leave a comment letting others know you will handle the issue, to avoid duplicate work.

If someone previously assigned the issue to themselves and commented that they would handle it, but there has been no activity for a week or two, you can also take over the issue, though you should still leave a comment to let others know.

## Contributing Code

The ngx-tethys team follows all Pull Requests. We will review and merge your code, and may also ask you to make some changes or explain why we cannot accept them.

Before submitting a Pull Request, please make sure you have followed these steps:

1. Run `pnpm install` in the project root.
1. If you fix a bug or add a feature, make sure to write the corresponding unit tests — this is important.
1. Confirm all tests pass with `pnpm run test`.
1. Make sure your code passes lint checks with `pnpm run lint`.
1. Make sure your code has been properly [rebased](https://www.digitalocean.com/community/tutorials/how-to-rebase-and-update-a-pull-request) before submitting.
1. Make sure your commit messages follow our [Commit Guidelines](https://at.pingcode.com/wiki/spaces/5e6b391d48453503714bea3e/pages/5e7088fa0909b20a485572e8).

## How to Submit a Pull Request

1. Clone the repository: `git clone https://github.com/atinc/ngx-tethys`
1. Pull the latest code: `git pull`
1. Create a feature branch (for example, a branch named `feat-add-button`): `git checkout -b feat-add-button`
1. On the `feat-add-button` branch, run: `git rebase origin/master` (optional)
1. Make your changes on the `feat-add-button` branch and commit: `git commit -a`, following the Commit Guidelines
1. Switch to the feature branch you will work on (for example, a branch named `feat-add-button`): `git checkout feat-add-button`
1. Switch to the feature branch you will work on and push your code: `git push origin` (you may need -f)
1. Open a Pull Request on Github
