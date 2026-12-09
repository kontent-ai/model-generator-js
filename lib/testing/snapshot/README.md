# Snapshot fixture

A content model snapshot of one environment (`560c9b85-565f-00d0-fcf6-ffd8b274b6a5`), as `data-ops sync snapshot` writes it. Tests generate models from it without credentials, and compare them with models generated from `../management-api`, the same environment's recorded Management API responses.

The reader ignores this README, as it ignores every file it doesn't need.

## How it was made

It wasn't taken from the environment directly. data-ops' own code turned the recorded responses in `../management-api` into this snapshot, so both fixtures hold the same content model:

- data-ops `main` at commit `7719935` (version 2.8.2)
- `transformSyncModel` and `saveSyncModel` from `src/modules/sync/generateSyncModel.ts`, run from a local data-ops checkout with `tsx`
- entities: `contentTypes`, `contentTypeSnippets`, `taxonomies`, `languages`, `collections` and `workflows`
- no assets, items, spaces or asset folders, and live preview disabled. Without assets, data-ops couldn't resolve the asset references in one guidelines element's rich text and kept their ids. Generators skip guidelines elements.

The script isn't in this repository, since it imports from a data-ops checkout.

## Refreshing the fixtures

1. Record the environment's Management API v2 responses into `../management-api`: one JSON file per entity in `types`, `snippets`, `taxonomies`, `languages`, `collections` and `workflows`, and the environment's information (`GET /projects/{id}`) in `environment.json`.
2. Turn them into a snapshot in this folder as described above, with the data-ops version you want to test against, and update this README.
3. Run `pnpm update:snapshots` from the repository root.
