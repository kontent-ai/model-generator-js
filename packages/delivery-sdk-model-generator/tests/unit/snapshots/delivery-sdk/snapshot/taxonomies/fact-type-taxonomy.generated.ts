import type { TypedClientSchema } from "../system/main.system.generated.js";
import type { TaxonomyCodenames } from "../system/taxonomies.generated.js";

/*
 * Type representing codename of 'Fact type' taxonomy
 */
export type FactTypeTaxonomyCodename = keyof Pick<Record<TaxonomyCodenames, null>, "fact_type">;

/*
 * Type representing all taxonomy term codenames
 */
export type FactTypeTaxonomyTermCodenames = TypedClientSchema["taxonomies"]["fact_type"][number];
