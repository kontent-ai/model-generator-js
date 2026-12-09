import type { MigrationElementModels } from "@kontent-ai/migration-toolkit";
import type { TypedMigrationItem } from "../migration.generated.js";

/*
 * Product
 *
 * Codename: product
 */
export type ProductItem = TypedMigrationItem<
	"product",
	{
		/*
		 * Name
		 *
		 * Codename: product_base__name
		 * Type: text
		 * Required: true
		 * From snippet: product_base
		 * Guidelines: Include key product attributes, such as brand name or model.
		 */
		readonly product_base__name: MigrationElementModels.TextElement;

		/*
		 * Description
		 *
		 * Codename: product_base__description
		 * Type: text
		 * Required: false
		 * From snippet: product_base
		 */
		readonly product_base__description: MigrationElementModels.TextElement;

		/*
		 * Main image
		 *
		 * Codename: product_base__main_image
		 * Type: asset
		 * Required: false
		 * From snippet: product_base
		 */
		readonly product_base__main_image: MigrationElementModels.AssetElement;

		/*
		 * Product category
		 *
		 * Codename: category
		 * Type: taxonomy
		 * Required: true
		 * Taxonomy: product_category
		 * Guidelines: Categorize the product with a suitable taxonomy term for improved navigation, filtering, and searchability.
		 */
		readonly category: MigrationElementModels.TaxonomyElement;

		/*
		 * Price
		 *
		 * Codename: price
		 * Type: number
		 * Required: true
		 * Guidelines: Price in Euros.
		 */
		readonly price: MigrationElementModels.NumberElement;

		/*
		 * Slug
		 *
		 * Codename: slug
		 * Type: url_slug
		 * Required: false
		 * Guidelines: ⚠️ Make sure each product has a unique slug.
		 */
		readonly slug: MigrationElementModels.UrlSlugElement;

		/*
		 * Title
		 *
		 * Codename: metadata__title
		 * Type: text
		 * Required: false
		 * From snippet: metadata
		 */
		readonly metadata__title: MigrationElementModels.TextElement;

		/*
		 * Description
		 *
		 * Codename: metadata__description
		 * Type: text
		 * Required: false
		 * From snippet: metadata
		 */
		readonly metadata__description: MigrationElementModels.TextElement;

		/*
		 * Keywords
		 *
		 * Codename: metadata__keywords
		 * Type: text
		 * Required: false
		 * From snippet: metadata
		 * Guidelines: Keywords should be separated by delimiter ","
		 */
		readonly metadata__keywords: MigrationElementModels.TextElement;
	}
>;
