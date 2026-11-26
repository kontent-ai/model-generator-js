import type { CollectionCodenames } from "../system/collections.generated.js";

export type DefaultCollectionCodename = keyof Pick<Record<CollectionCodenames, null>, "default">;
