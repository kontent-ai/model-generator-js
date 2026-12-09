import type { MigrationElementModels } from "@kontent-ai/migration-toolkit";
import type { TypedMigrationItem } from "../migration.generated.js";

/*
 * Fact
 *
 * Codename: fact
 */
export type FactItem = TypedMigrationItem<
	"fact",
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
		 * Message
		 *
		 * Codename: message
		 * Type: text
		 * Required: true
		 */
		readonly message: MigrationElementModels.TextElement;

		/*
		 * Image
		 *
		 * Codename: image
		 * Type: asset
		 * Required: false
		 * Guidelines: Images have different representation based on context where they are used, such as hero units or cards.
		 */
		readonly image: MigrationElementModels.AssetElement;

		/*
		 * Author
		 *
		 * Codename: author
		 * Type: modular_content
		 * Required: false
		 * Allowed content types: person
		 * Guidelines: Images have different representation based on context where they are used, such as hero units or cards.
		 */
		readonly author: MigrationElementModels.LinkedItemsElement;

		/*
		 * Fact type
		 *
		 * Codename: fact_type
		 * Type: taxonomy
		 * Required: false
		 * Taxonomy: fact_type
		 * Guidelines: Fact type serves only the purpose of inventory sorting. It does not affect visual representation in any way.
		 */
		readonly fact_type: MigrationElementModels.TaxonomyElement;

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
	}
>;
