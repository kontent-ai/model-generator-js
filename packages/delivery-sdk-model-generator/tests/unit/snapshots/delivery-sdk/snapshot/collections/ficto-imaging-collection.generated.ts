import type { CollectionCodenames } from "../system/collections.generated.js";

/*
 * Type representing codename of 'Ficto Imaging' collection
 */
export type FictoImagingCollectionCodename = keyof Pick<Record<CollectionCodenames, null>, "ficto_imaging">;
