import type { CollectionCodenames } from "../system/collections.generated.js";

/*
 * Type representing codename of 'Common' collection
 */
export type CommonCollectionCodename = keyof Pick<Record<CollectionCodenames, null>, "default">;
