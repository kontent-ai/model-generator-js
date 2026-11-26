import type { CollectionCodenames } from "../system/collections.generated.js";

/*
 * Type representing codename of 'Legacy collection' collection
 */
export type LegacyCollectionCollectionCodename = keyof Pick<Record<CollectionCodenames, null>, "legacy_collection">;
