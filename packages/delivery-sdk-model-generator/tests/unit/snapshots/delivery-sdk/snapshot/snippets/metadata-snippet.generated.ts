import type { Elements, SnippetOf } from "@kontent-ai/delivery-sdk";
import type { TypedClientSchema } from "../system/main.system.generated.js";
import type { ArticleCodename } from "../types/article-type.generated.js";
import type { PageCodename } from "../types/page-type.generated.js";
import type { ProductCodename } from "../types/product-type.generated.js";
import type { SolutionCodename } from "../types/solution-type.generated.js";
import type { WebsiteRootCodename } from "../types/website-root-type.generated.js";

/*
 * Snippet 'Metadata' as a partial content item across the content types that use it
 *
 * Codename: metadata
 */
export type MetadataSnippet = SnippetOf<
	TypedClientSchema,
	ArticleCodename | PageCodename | ProductCodename | SolutionCodename | WebsiteRootCodename,
	{
		/*
		 * Title
		 *
		 * Codename: metadata__title
		 * Type: text
		 * Required: false
		 */
		readonly metadata__title: Elements.Text;

		/*
		 * Description
		 *
		 * Codename: metadata__description
		 * Type: text
		 * Required: false
		 */
		readonly metadata__description: Elements.Text;

		/*
		 * Keywords
		 *
		 * Codename: metadata__keywords
		 * Type: text
		 * Required: false
		 * Guidelines: Keywords should be separated by delimiter ","
		 */
		readonly metadata__keywords: Elements.Text;
	}
>;

/*
 * Type representing all available element codenames for Metadata
 */
export type MetadataSnippetElementCodenames = keyof TypedClientSchema["snippets"]["metadata"];
