import type { MigrationElementModels } from "@kontent-ai/migration-toolkit";
import type { TypedMigrationItem } from "../migration.generated.js";

/*
 * Article
 *
 * Codename: article
 */
export type ArticleItem = TypedMigrationItem<
	"article",
	{
		/*
		 * Title
		 *
		 * Codename: title
		 * Type: text
		 * Required: true
		 * Guidelines: You can use online tools get score on your titles and incrementally improve it.
		 */
		readonly title: MigrationElementModels.TextElement;

		/*
		 * Hero Image
		 *
		 * Codename: hero_image
		 * Type: asset
		 * Required: true
		 */
		readonly hero_image: MigrationElementModels.AssetElement;

		/*
		 * Abstract
		 *
		 * Codename: abstract
		 * Type: text
		 * Required: false
		 * Guidelines: Don't make it too long. At this point users decides, whether they want to continue reading!
		 */
		readonly abstract: MigrationElementModels.TextElement;

		/*
		 * Article type
		 *
		 * Codename: type
		 * Type: taxonomy
		 * Required: false
		 * Taxonomy: article_type
		 * Guidelines: Pick a suitable category for your article.
		 */
		readonly type: MigrationElementModels.TaxonomyElement;

		/*
		 * Publishing date
		 *
		 * Codename: publishing_date
		 * Type: date_time
		 * Required: true
		 */
		readonly publishing_date: MigrationElementModels.DateTimeElement;

		/*
		 * Content
		 *
		 * Codename: content
		 * Type: rich_text
		 * Required: true
		 * Allowed content types: action, callout
		 */
		readonly content: MigrationElementModels.RichTextElement;

		/*
		 * Author
		 *
		 * Codename: author
		 * Type: modular_content
		 * Required: true
		 * Allowed content types: person
		 */
		readonly author: MigrationElementModels.LinkedItemsElement;

		/*
		 * Slug
		 *
		 * Codename: slug
		 * Type: url_slug
		 * Required: true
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
