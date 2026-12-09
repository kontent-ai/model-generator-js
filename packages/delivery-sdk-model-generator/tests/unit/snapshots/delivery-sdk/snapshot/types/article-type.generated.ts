import type { ContentItemOf, Elements } from "@kontent-ai/delivery-sdk";
import type { MetadataSnippet } from "../snippets/metadata-snippet.generated.js";
import type { TypedClientSchema } from "../system/main.system.generated.js";
import type { TypeCodenames } from "../system/types.generated.js";
import type { ArticleTypeTaxonomyTermCodenames } from "../taxonomies/article-type-taxonomy.generated.js";
import type { ActionItem } from "../types/action-type.generated.js";
import type { CalloutItem } from "../types/callout-type.generated.js";
import type { PersonItem } from "../types/person-type.generated.js";

/*
 * Type representing codename of 'Article' type
 */
export type ArticleCodename = keyof Pick<Record<TypeCodenames, null>, "article">;

/*
 * Article
 *
 * Codename: article
 */
export type ArticleItem = ContentItemOf<
	TypedClientSchema,
	ArticleCodename,
	{
		/*
		 * Title
		 *
		 * Codename: title
		 * Type: text
		 * Required: true
		 * Guidelines: You can use online tools get score on your titles and incrementally improve it.
		 */
		readonly title: Elements.Text;

		/*
		 * Hero Image
		 *
		 * Codename: hero_image
		 * Type: asset
		 * Required: true
		 */
		readonly hero_image: Elements.Asset;

		/*
		 * Abstract
		 *
		 * Codename: abstract
		 * Type: text
		 * Required: false
		 * Guidelines: Don't make it too long. At this point users decides, whether they want to continue reading!
		 */
		readonly abstract: Elements.Text;

		/*
		 * Article type
		 *
		 * Codename: type
		 * Type: taxonomy
		 * Required: false
		 * Taxonomy: article_type
		 * Guidelines: Pick a suitable category for your article.
		 */
		readonly type: Elements.Taxonomy<ArticleTypeTaxonomyTermCodenames, "article_type">;

		/*
		 * Publishing date
		 *
		 * Codename: publishing_date
		 * Type: date_time
		 * Required: true
		 */
		readonly publishing_date: Elements.DateTime;

		/*
		 * Content
		 *
		 * Codename: content
		 * Type: rich_text
		 * Required: true
		 * Allowed content types: action, callout
		 */
		readonly content: Elements.RichText<ActionItem | CalloutItem, TypeCodenames>;

		/*
		 * Author
		 *
		 * Codename: author
		 * Type: modular_content
		 * Required: true
		 * Allowed content types: person
		 */
		readonly author: Elements.LinkedItems<PersonItem>;

		/*
		 * Slug
		 *
		 * Codename: slug
		 * Type: url_slug
		 * Required: true
		 */
		readonly slug: Elements.UrlSlug;
	} & MetadataSnippet["elements"]
>;

/*
 * Type representing all available element codenames for Article
 */
export type ArticleElementCodenames = keyof TypedClientSchema["contentTypes"]["article"];
