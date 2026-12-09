import type { MigrationElementModels } from "@kontent-ai/migration-toolkit";
import type { TypedMigrationItem } from "../migration.generated.js";

/*
 * Solution
 *
 * Codename: solution
 */
export type SolutionItem = TypedMigrationItem<
	"solution",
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
		 * Imaging technology
		 *
		 * Codename: imaging_technology
		 * Type: taxonomy
		 * Required: true
		 * Taxonomy: imaging_technology
		 * Guidelines: Select the type of imaging technology the solution employs.
		 */
		readonly imaging_technology: MigrationElementModels.TaxonomyElement;

		/*
		 * Showcase
		 *
		 * Codename: showcase
		 * Type: rich_text
		 * Required: false
		 * Allowed content types: callout, fact, action
		 * Guidelines: Detailed description of the solution and its benefits. Use Fact items to extend the showcase with captioned cards and a call-to-action.
		 */
		readonly showcase: MigrationElementModels.RichTextElement;

		/*
		 * Slug
		 *
		 * Codename: slug
		 * Type: url_slug
		 * Required: false
		 * Guidelines: ⚠ Make sure each solution has a unique slug.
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
