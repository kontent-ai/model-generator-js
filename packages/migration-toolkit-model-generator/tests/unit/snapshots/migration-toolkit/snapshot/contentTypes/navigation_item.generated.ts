import type { MigrationElementModels } from "@kontent-ai/migration-toolkit";
import type { TypedMigrationItem } from "../migration.generated.js";

/*
 * 🧭 Navigation item
 *
 * Codename: navigation_item
 */
export type NavigationItemItem = TypedMigrationItem<
	"navigation_item",
	{
		/*
		 * Label
		 *
		 * Codename: reference__label
		 * Type: text
		 * Required: false
		 * From snippet: reference
		 */
		readonly reference__label: MigrationElementModels.TextElement;

		/*
		 * Caption
		 *
		 * Codename: reference__caption
		 * Type: text
		 * Required: false
		 * From snippet: reference
		 */
		readonly reference__caption: MigrationElementModels.TextElement;

		/*
		 * External URI
		 *
		 * Codename: reference__external_uri
		 * Type: text
		 * Required: false
		 * From snippet: reference
		 * Guidelines: Link to an external resource, has higher resolution priority than item link.
		 */
		readonly reference__external_uri: MigrationElementModels.TextElement;

		/*
		 * Content item link
		 *
		 * Codename: reference__content__item_link
		 * Type: modular_content
		 * Required: false
		 * From snippet: reference
		 * Allowed content types: website_root, page, article, product, solution
		 * Guidelines: Link to a supported content item, resolution can vary based on presentation layer.
		 */
		readonly reference__content__item_link: MigrationElementModels.LinkedItemsElement;

		/*
		 * Subitems
		 *
		 * Codename: subitems
		 * Type: modular_content
		 * Required: false
		 * Allowed content types: navigation_item
		 * Guidelines: Fill with further Navigation items to create a hierarchical menu.
		 */
		readonly subitems: MigrationElementModels.LinkedItemsElement;
	}
>;
