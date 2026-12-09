import type { TypedClientSchema } from "../system/main.system.generated.js";
import type { TaxonomyCodenames } from "../system/taxonomies.generated.js";

/*
 * Type representing codename of 'Article type' taxonomy
 */
export type ArticleTypeTaxonomyCodename = keyof Pick<Record<TaxonomyCodenames, null>, "article_type">;

/*
 * Type representing all taxonomy term codenames
 */
export type ArticleTypeTaxonomyTermCodenames = TypedClientSchema["taxonomies"]["article_type"][number];
