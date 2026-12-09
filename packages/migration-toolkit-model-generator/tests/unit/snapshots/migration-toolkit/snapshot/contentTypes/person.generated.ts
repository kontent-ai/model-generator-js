import type { MigrationElementModels } from "@kontent-ai/migration-toolkit";
import type { TypedMigrationItem } from "../migration.generated.js";

/*
 * Person
 *
 * Codename: person
 */
export type PersonItem = TypedMigrationItem<
	"person",
	{
		/*
		 * Photograph
		 *
		 * Codename: photograph
		 * Type: asset
		 * Required: false
		 * Guidelines: Use a clear, professional, and high-quality headshot.
		 */
		readonly photograph: MigrationElementModels.AssetElement;

		/*
		 * First name
		 *
		 * Codename: first_name
		 * Type: text
		 * Required: true
		 */
		readonly first_name: MigrationElementModels.TextElement;

		/*
		 * Last name
		 *
		 * Codename: last_name
		 * Type: text
		 * Required: true
		 */
		readonly last_name: MigrationElementModels.TextElement;

		/*
		 * Occupation
		 *
		 * Codename: occupation
		 * Type: text
		 * Required: false
		 * Guidelines: Include relevant details about their job title, position, or area of expertise.
		 */
		readonly occupation: MigrationElementModels.TextElement;

		/*
		 * Bio
		 *
		 * Codename: bio
		 * Type: rich_text
		 * Required: false
		 * Guidelines: Write a biography that highlights the person's background and achievements. Don't forget to include relevant professional and educational information.
		 */
		readonly bio: MigrationElementModels.RichTextElement;
	}
>;
