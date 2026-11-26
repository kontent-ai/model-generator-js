import type { TypedClientSchema } from "../system/main.system.generated.js";
import type { TaxonomyCodenames } from "../system/taxonomies.generated.js";

export type TaxonomyWithoutTermsTaxonomyCodename = keyof Pick<Record<TaxonomyCodenames, null>, "taxonomy_without_terms">;

export type TaxonomyWithoutTermsTaxonomyTermCodenames = TypedClientSchema["taxonomies"]["taxonomy_without_terms"][number];
