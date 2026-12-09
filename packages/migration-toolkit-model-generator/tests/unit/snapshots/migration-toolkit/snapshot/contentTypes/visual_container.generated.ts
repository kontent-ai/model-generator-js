import type { MigrationElementModels } from "@kontent-ai/migration-toolkit";
import type { TypedMigrationItem } from "../migration.generated.js";

/*
 * 🧱 Visual container
 *
 * Codename: visual_container
 */
export type VisualContainerItem = TypedMigrationItem<
	"visual_container",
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
		 * Subtitle
		 *
		 * Codename: subtitle
		 * Type: text
		 * Required: false
		 */
		readonly subtitle: MigrationElementModels.TextElement;

		/*
		 * Items
		 *
		 * Codename: items
		 * Type: modular_content
		 * Required: true
		 * Allowed content types: fact
		 */
		readonly items: MigrationElementModels.LinkedItemsElement;

		/*
		 * Visual representation
		 *
		 * Codename: visual_representation
		 * Type: multiple_choice
		 * Required: true
		 * Guidelines:  ⚠ You should try to avoid including visual information in the content. This is one of the edge cases that might be viable since this content type is used for website representation only.
		 */
		readonly visual_representation: MigrationElementModels.MultipleChoiceElement;
	}
>;
