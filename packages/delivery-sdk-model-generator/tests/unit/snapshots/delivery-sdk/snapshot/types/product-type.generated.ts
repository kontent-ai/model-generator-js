import type { ContentItemOf, Elements } from "@kontent-ai/delivery-sdk";
import type { MetadataSnippet } from "../snippets/metadata-snippet.generated.js";
import type { ProductBaseSnippet } from "../snippets/product-base-snippet.generated.js";
import type { TypedClientSchema } from "../system/main.system.generated.js";
import type { TypeCodenames } from "../system/types.generated.js";
import type { ProductCategoryTaxonomyTermCodenames } from "../taxonomies/product-category-taxonomy.generated.js";

/*
 * Type representing codename of 'Product' type
 */
export type ProductCodename = keyof Pick<Record<TypeCodenames, null>, "product">;

/*
 * Product
 *
 * Codename: product
 */
export type ProductItem = ContentItemOf<
	TypedClientSchema,
	ProductCodename,
	{
		/*
		 * Product category
		 *
		 * Codename: category
		 * Type: taxonomy
		 * Required: true
		 * Taxonomy: product_category
		 * Guidelines: Categorize the product with a suitable taxonomy term for improved navigation, filtering, and searchability.
		 */
		readonly category: Elements.Taxonomy<ProductCategoryTaxonomyTermCodenames, "product_category">;

		/*
		 * Price
		 *
		 * Codename: price
		 * Type: number
		 * Required: true
		 * Guidelines: Price in Euros.
		 */
		readonly price: Elements.Number;

		/*
		 * Slug
		 *
		 * Codename: slug
		 * Type: url_slug
		 * Required: false
		 * Guidelines: ⚠️ Make sure each product has a unique slug.
		 */
		readonly slug: Elements.UrlSlug;
	} & MetadataSnippet["elements"] &
		ProductBaseSnippet["elements"]
>;

/*
 * Type representing all available element codenames for Product
 */
export type ProductElementCodenames = keyof TypedClientSchema["contentTypes"]["product"];
