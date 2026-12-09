import type { TypedClientSchema } from "../system/main.system.generated.js";
import type { TaxonomyCodenames } from "../system/taxonomies.generated.js";

/*
 * Type representing codename of 'Imaging technology' taxonomy
 */
export type ImagingTechnologyTaxonomyCodename = keyof Pick<Record<TaxonomyCodenames, null>, "imaging_technology">;

/*
 * Type representing all taxonomy term codenames
 */
export type ImagingTechnologyTaxonomyTermCodenames = TypedClientSchema["taxonomies"]["imaging_technology"][number];
