import type { TypedClientSchema } from "../system/main.system.generated.js";
import type { TaxonomyCodenames } from "../system/taxonomies.generated.js";

export type TaxonomyATaxonomyCodename = keyof Pick<Record<TaxonomyCodenames, null>, "taxonomy_a">;

export type TaxonomyATaxonomyTermCodenames = TypedClientSchema["taxonomies"]["taxonomy_a"][number];
