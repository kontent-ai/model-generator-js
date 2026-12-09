import type { MigrationElementModels } from "@kontent-ai/migration-toolkit";
import type { TypedMigrationItem } from "../migration.generated.js";

/*
 * 🧱 Content chunk
 *
 * Codename: content_chunk
 */
export type ContentChunkItem = TypedMigrationItem<
	"content_chunk",
	{
		/*
		 * Content
		 *
		 * Codename: content
		 * Type: rich_text
		 * Required: false
		 * Allowed content types: callout, action
		 */
		readonly content: MigrationElementModels.RichTextElement;
	}
>;
