import type { TypedClientSchema } from "../system/main.system.generated.js";
import type { TaxonomyCodenames } from "../system/taxonomies.generated.js";

/*
 * Type representing codename of 'Taxonomy A' taxonomy
 */
export type TaxonomyTaxonomyACodename = keyof Pick<Record<TaxonomyCodenames, null>, "taxonomy_a">;

/*
 * Type representing all taxonomy term codenames
 */
export type TaxonomyTaxonomyATermCodenames = TypedClientSchema["taxonomies"]["taxonomy_a"][number];
