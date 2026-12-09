import type { TypedClientSchema } from "../system/main.system.generated.js";
import type { TaxonomyCodenames } from "../system/taxonomies.generated.js";

/*
 * Type representing codename of 'Product category' taxonomy
 */
export type ProductCategoryTaxonomyCodename = keyof Pick<Record<TaxonomyCodenames, null>, "product_category">;

/*
 * Type representing all taxonomy term codenames
 */
export type ProductCategoryTaxonomyTermCodenames = TypedClientSchema["taxonomies"]["product_category"][number];
