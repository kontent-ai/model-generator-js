import type { TypedClientSchema } from "../system/main.system.generated.js";
import type { TaxonomyCodenames } from "../system/taxonomies.generated.js";

/*
 * Type representing codename of 'Taxonomy A' taxonomy
 */
export type TaxonomyATaxonomyCodename = keyof Pick<Record<TaxonomyCodenames, null>, "taxonomy_a">;

/*
 * Type representing all taxonomy term codenames
 */
export type TaxonomyATaxonomyTermCodenames = TypedClientSchema["taxonomies"]["taxonomy_a"][number];
