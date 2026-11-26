import type { CollectionCodenames } from "../system/collections.generated.js";

export type LegacyCollectionCollectionCodename = keyof Pick<Record<CollectionCodenames, null>, "legacy_collection">;
