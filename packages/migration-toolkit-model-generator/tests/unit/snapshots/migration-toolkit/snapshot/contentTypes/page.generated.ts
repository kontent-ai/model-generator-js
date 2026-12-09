import type { MigrationElementModels } from "@kontent-ai/migration-toolkit";
import type { TypedMigrationItem } from "../migration.generated.js";

/*
 * 💡 Page
 *
 * Codename: page
 */
export type PageItem = TypedMigrationItem<
	"page",
	{
		/*
		 * Title
		 *
		 * Codename: title
		 * Type: text
		 * Required: false
		 */
		readonly title: MigrationElementModels.TextElement;

		/*
		 * Slug
		 *
		 * Codename: slug
		 * Type: url_slug
		 * Required: false
		 * Guidelines: Make sure each page has a unique slug.
		 */
		readonly slug: MigrationElementModels.UrlSlugElement;

		/*
		 * Subpages
		 *
		 * Codename: subpages
		 * Type: subpages
		 * Required: false
		 * Allowed content types: page, website_root, article, product, solution
		 * Guidelines: Page of a website for the website tree in live preview.
		 */
		readonly subpages: MigrationElementModels.SubpagesElement;

		/*
		 * Content
		 *
		 * Codename: content
		 * Type: modular_content
		 * Required: false
		 * Allowed content types: content_chunk, visual_container
		 * Guidelines: Populate with 🧱 type items to define the landing page structure and design.
		 */
		readonly content: MigrationElementModels.LinkedItemsElement;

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
