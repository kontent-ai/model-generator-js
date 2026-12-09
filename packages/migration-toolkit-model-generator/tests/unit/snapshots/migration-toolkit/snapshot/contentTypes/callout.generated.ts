import type { MigrationElementModels } from "@kontent-ai/migration-toolkit";
import type { TypedMigrationItem } from "../migration.generated.js";

/*
 * 🧩 Callout
 *
 * Codename: callout
 */
export type CalloutItem = TypedMigrationItem<
	"callout",
	{
		/*
		 * Type
		 *
		 * Codename: type
		 * Type: multiple_choice
		 * Required: true
		 * Guidelines: Selecting a type affects the visual style of the callout to make its purpose instantly clear to the reader.
		 */
		readonly type: MigrationElementModels.MultipleChoiceElement;

		/*
		 * Content
		 *
		 * Codename: content
		 * Type: rich_text
		 * Required: true
		 */
		readonly content: MigrationElementModels.RichTextElement;
	}
>;
