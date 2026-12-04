[![Build](https://github.com/kontent-ai/model-generator-js/actions/workflows/build.yml/badge.svg)](https://github.com/kontent-ai/model-generator-js/actions/workflows/build.yml)
[![Integration Tests](https://github.com/kontent-ai/model-generator-js/actions/workflows/integration-tests.yml/badge.svg)](https://github.com/kontent-ai/model-generator-js/actions/workflows/integration-tests.yml)
[![GitHub license](https://img.shields.io/github/license/kontent-ai/model-generator-js.svg)](https://github.com/kontent-ai/model-generator-js)

# Kontent.ai Model Generators

Developer tools that streamline working with Kontent.ai by generating strongly typed objects and TypeScript models. Each generator is published as its own npm package and is versioned independently.

| Package                                                                                         | CLI                            | Description                                                                                                   |
| ----------------------------------------------------------------------------------------------- | ------------------------------ | ------------------------------------------------------------------------------------------------------------- |
| [`@kontent-ai/delivery-sdk-model-generator`](./packages/delivery-sdk-model-generator)           | `kontent-generate-delivery`    | Models for the [JS Delivery SDK](https://www.npmjs.com/package/@kontent-ai/delivery-sdk)                      |
| [`@kontent-ai/migration-toolkit-model-generator`](./packages/migration-toolkit-model-generator) | `kontent-generate-migration`   | Models for the [Migration Toolkit](https://www.npmjs.com/package/@kontent-ai/migration-toolkit)               |
| [`@kontent-ai/sync-sdk-model-generator`](./packages/sync-sdk-model-generator)                   | `kontent-generate-sync`        | Models for the [Sync SDK](https://www.npmjs.com/package/@kontent-ai/sync-sdk)                                 |
| [`@kontent-ai/environment-model-generator`](./packages/environment-model-generator)             | `kontent-generate-environment` | SDK independent models: `environment` (structure of the environment) and `items` (content item codenames/ids) |

SDK specific generators share the major version of the SDK they target (e.g. `@kontent-ai/delivery-sdk-model-generator@17` generates models for `@kontent-ai/delivery-sdk@17`). See the README of each package for installation, compatibility and usage.

> [!TIP]
> Upgrading from `@kontent-ai/model-generator@10`? See the [upgrade guide](./upgrade.md) for why the generator was split, how to migrate, and what changed in the generated models.

## Repository structure

```
lib/        @kontent-ai/model-generator-shared: private code shared by all packages (fetching, formatting, file output, CLI helpers)
packages/   one folder per published package
```

The shared package is never published. Each package bundles the shared code into its own `dist` with [tsdown](https://tsdown.dev), so consumers install a single package.

## Development

Requires Node.js (see `.nvmrc`) and pnpm. Tasks run through [Turborepo](https://turborepo.com), which orders and caches them across packages.

```bash
pnpm install

pnpm build              # build all packages
pnpm typecheck          # type check all workspaces
pnpm test:unit          # unit tests (shared code)
pnpm test:integration   # snapshot tests against a live environment (requires .env, see .env.template)
pnpm lint               # oxlint
pnpm biome:fix          # format & fix lint issues
pnpm ci:check           # everything CI runs on pull requests

# work with a single package
pnpm --filter @kontent-ai/delivery-sdk-model-generator build
pnpm --filter @kontent-ai/delivery-sdk-model-generator sample
```

## Releasing

Versioning and publishing is handled by [Changesets](https://github.com/changesets/changesets) and the [release workflow](./.github/workflows/release.yml). `master` is protected, so every change, including releases, goes through a pull request.

1. Add a changeset to your pull request: run `pnpm changeset`, select the affected packages and the bump type, and commit the generated `.changeset/*.md` file. You can also write the file by hand:

    ```md
    ---
    "@kontent-ai/delivery-sdk-model-generator": patch
    ---

    Fixed X when Y.
    ```

2. After merging to `master`, the release workflow opens (or updates) a `changeset: update versions` pull request that bumps package versions and updates changelogs. Changes merged in the meantime accumulate in this pull request.
3. Merging that pull request publishes every package whose new version is not on npm yet and creates git tags.

Publishing runs only in the workflow (npm trusted publishing, no npm token). Do not run `pnpm publish` locally for regular releases.

### When to add a changeset

- Add one for every user facing change: bug fixes, new features or options, changes to generated output or the CLI, dependency updates users notice (e.g. a new SDK version).
- A change to the shared `lib` code must list every package it affects, because the shared package is bundled and not published.
- Skip it for refactors without behaviour change, tests, CI, tooling and repository only docs.
- One changeset per change (usually per pull request), not per commit. A change without a changeset is not released until a later changeset bumps the same package.
- Pending changesets can be edited or removed on `master` until the `changeset: update versions` pull request is merged.
- The major version of an SDK specific generator must match the major version of the SDK it targets. Use a `major` bump only together with a new SDK major.

### Releasing a single package without the version pull request

When there are no pending changesets, every merge to `master` publishes packages whose version is not on npm yet. To release a specific package:

1. Run `pnpm changeset` and select only the package you want to release.
2. Run `pnpm changeset:version` to bump its version and update its changelog.
3. Open a pull request with the result and merge it to `master`. The release workflow publishes the package.

`changeset version` consumes all pending changesets, so any other pending changes are released as well. Use this only when no other changesets are pending.

### Adding a new package

npm allows configuring a trusted publisher only for a package that already exists, so the first version of a new package is published manually:

1. Log in with an account that can publish to the `@kontent-ai` npm organization: `npm login`.
2. In the package folder, check the contents with `pnpm publish --dry-run --no-git-checks`, then publish with `pnpm publish --no-git-checks`. Add `--tag preview` for a prerelease version so it does not become `latest`. Always use `pnpm publish`, never `npm publish`, because only pnpm replaces `catalog:` dependency versions.
3. On npmjs.com, open the package settings and add a trusted publisher: GitHub Actions, organization `kontent-ai`, repository `model-generator-js`, workflow `release.yml`.
4. Make sure no pending changeset still bumps the version you published manually.

### Verifying a release

Run `npm view @kontent-ai/<package> dist-tags` to see the published versions.

## Contribution & Feedback

Contributions are welcomed. Simply make a pull request.
