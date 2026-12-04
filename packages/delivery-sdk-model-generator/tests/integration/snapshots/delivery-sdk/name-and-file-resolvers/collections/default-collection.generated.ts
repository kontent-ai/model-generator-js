import type { CollectionCodenames } from "../system/collections.generated.js";

/*
 * Type representing codename of 'Default' collection
 */
export type DefaultCollectionCodename = keyof Pick<Record<CollectionCodenames, null>, "default">;
