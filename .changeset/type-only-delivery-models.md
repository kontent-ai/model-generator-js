---
"@kontent-ai/delivery-sdk-model-generator": major
---

Generated delivery models are type-only and add no code to the bundle. Codename arrays (e.g. `workflowStepCodenames`) and codename type guards (e.g. `isDefaultWorkflowStepCodename`, `isMovieCodename`) are no longer generated, and the barrel `index.ts` uses `export type *`. Codename types are still generated, derived from `TypedClientSchema`, so the schema is the single source of codenames. The schema also lists content type snippets (`snippets`). Requires a delivery SDK version with `snippets` and `allowedContentTypes` in `DeliveryClientSchema`.
