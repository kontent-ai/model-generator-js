import type { MigrationElementModels } from "@kontent-ai/migration-toolkit";
import type { TypedMigrationItem } from "../migration.generated.js";

/*
 * 💡 Website root
 *
 * Codename: website_root
 */
export type WebsiteRootItem = TypedMigrationItem<
	"website_root",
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
		 * Subpages
		 *
		 * Codename: subpages
		 * Type: subpages
		 * Required: false
		 * Allowed content types: page, website_root
		 * Guidelines: Page of a website for the website tree in live preview.
		 */
		readonly subpages: MigrationElementModels.SubpagesElement;

		/*
		 * Navigation
		 *
		 * Codename: navigation
		 * Type: modular_content
		 * Required: true
		 * Allowed content types: navigation_item
		 * Guidelines: Provide a valid Navigation item to define main website menu. Recursive nature of Navigation item type allows you to create a hierarchical mega menu. Two levels of nesting are supported by default.
		 */
		readonly navigation: MigrationElementModels.LinkedItemsElement;

		/*
		 * Content
		 *
		 * Codename: content
		 * Type: modular_content
		 * Required: false
		 * Allowed content types: visual_container, content_chunk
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
