[![npm version](https://badge.fury.io/js/%40kontent-ai%2Fmigration-toolkit-model-generator.svg)](https://www.npmjs.com/package/@kontent-ai/migration-toolkit-model-generator)
[![Build](https://github.com/kontent-ai/model-generator-js/actions/workflows/build.yml/badge.svg)](https://github.com/kontent-ai/model-generator-js/actions/workflows/build.yml)
[![Integration Tests](https://github.com/kontent-ai/model-generator-js/actions/workflows/integration-tests.yml/badge.svg)](https://github.com/kontent-ai/model-generator-js/actions/workflows/integration-tests.yml)
[![GitHub license](https://img.shields.io/github/license/kontent-ai/model-generator-js.svg)](https://github.com/kontent-ai/model-generator-js)

# Kontent.ai Migration Toolkit Model Generator

Creates TypeScript models for the [Migration Toolkit](https://www.npmjs.com/package/@kontent-ai/migration-toolkit). These models help simplify and standardize the process of writing migration scripts.

## Installation

You can install the generator globally, add it as a development dependency, or simply run it using npx for convenience.

```bash
# Install globally (exposes the `kontent-generate-migration` command)
npm i @kontent-ai/migration-toolkit-model-generator@latest -g

# Install as dev dependency and use in your code
npm i @kontent-ai/migration-toolkit-model-generator@latest --save-dev

# Run with npx
npx @kontent-ai/migration-toolkit-model-generator@latest --help
```

## Compatibility

The major version of this generator matches the major version of the Migration Toolkit it targets:

| Model generator                                         | Migration Toolkit ([`@kontent-ai/migration-toolkit`](https://www.npmjs.com/package/@kontent-ai/migration-toolkit)) |
| ------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| `@kontent-ai/migration-toolkit-model-generator` `3.x.y` | `3.x.y`                                                                                                            |

Upgrading from `@kontent-ai/model-generator@10`? See the [upgrade guide](https://github.com/kontent-ai/model-generator-js/blob/master/upgrade.md).

## Usage

### From a snapshot

A snapshot is an environment's content model in a folder, one JSON file per kind, as [`data-ops sync snapshot`](https://www.npmjs.com/package/@kontent-ai/data-ops) writes it. The generator can read a snapshot instead of calling the Management API, so it needs no environment id or API key.

```bash
npx @kontent-ai/data-ops@latest sync snapshot --environmentId=<id> --apiKey=<Management API key> --entities contentTypes contentTypeSnippets taxonomies languages collections workflows --folderName=./snapshot
npx @kontent-ai/migration-toolkit-model-generator@latest --snapshotPath=./snapshot
```

The snapshot has to include every kind the generator reads, so pass these entities (add others, such as `spaces`, if you also use the snapshot with `data-ops sync run`). data-ops can also read its parameters from a file passed with `--configFile`. Commit the snapshot next to the generated models: content model changes then show up in review, and CI can regenerate the models without credentials.

A snapshot holds no ids. Models generated from one leave the `Id` and `External Id` lines out of comments, and their header shows the environment id without the project's and environment's names. Snapshots written by data-ops 2.8.2 or older also leave out each workflow's scheduled step, so it's missing from the generated workflow steps.

### From the Management API

Basic usage

```bash
npx @kontent-ai/migration-toolkit-model-generator@latest
    --environmentId=<id>
    --managementApiKey=<key>
```

Usage with options

```bash
npx @kontent-ai/migration-toolkit-model-generator@latest
    --environmentId=<id>
    --managementApiKey=<key>
    --outputDir=<path>
    --moduleFileExtension=<js | ts | none | mts | mjs>
    --addTimestamp=<true, false>
    --disableComments=<true, false>
    --managementBaseUrl=<proxyUrl>
```

```typescript
import { generateMigrationModelsAsync } from "@kontent-ai/migration-toolkit-model-generator";

await generateMigrationModelsAsync({
	// required: snapshotPath, or environmentId and managementApiKey
	environmentId: "x",
	managementApiKey: "y",
	moduleFileExtension: "js",
	addTimestamp: false,
	createFiles: true,
	outputDir: "/", // only required when createFiles is true

	// optional
	managementBaseUrl: undefined, // only with environmentId and managementApiKey
	formatOptions: { indentSize: 4, quote: "single" },
	disableComments: false,
});
```

Reading a snapshot instead of the Management API:

```typescript
await generateMigrationModelsAsync({
	snapshotPath: "./snapshot",
	moduleFileExtension: "js",
	addTimestamp: false,
	createFiles: true,
	outputDir: "/",
});
```

Configuration

| Option                | Description                                                                                                                    |
| --------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| `snapshotPath`        | Path to a snapshot written by `data-ops sync snapshot`. Can't be combined with the Management API options                      |
| `environmentId`       | Id of Kontent.ai environment. Required without `snapshotPath`                                                                  |
| `managementApiKey`    | Management API key. Required without `snapshotPath`                                                                            |
| `moduleFileExtension` | Extension used for imports in generated models.                                                                                |
| `addTimestamp`        | Indicates if models contain timestamp                                                                                          |
| `disableComments`     | If enabled, no comments will be included in the generated files                                                                |
| `createFiles`         | If enabled, files will be created on FileSystem. When disabled you may iterate over the result and process the files yourself. |
| `outputDir`           | Output directory path for files. Only available when `createFiles` is set to `true`                                            |
| `formatOptions`       | Configuration for formatting generated code                                                                                    |
| `managementBaseUrl`   | Can be used to override the default Management API URL                                                                         |

## Sample models

See the [sample generated models](https://github.com/kontent-ai/model-generator-js/tree/master/packages/migration-toolkit-model-generator/sample).

## Contribution & Feedback

Contributions are welcomed. This package is part of the [model-generator-js monorepo](https://github.com/kontent-ai/model-generator-js), simply make a pull request there.
