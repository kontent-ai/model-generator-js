import type { TypedClientSchema } from "../system/main.system.generated.js";
import type { TaxonomyCodenames } from "../system/taxonomies.generated.js";

/*
 * Type representing codename of 'Taxonomy without terms' taxonomy
 */
export type TaxonomyTaxonomyWithoutTermsCodename = keyof Pick<Record<TaxonomyCodenames, null>, "taxonomy_without_terms">;

/*
 * Type representing all taxonomy term codenames
 */
export type TaxonomyTaxonomyWithoutTermsTermCodenames = TypedClientSchema["taxonomies"]["taxonomy_without_terms"][number];
