import type { ContentItemOf, Elements } from "@kontent-ai/delivery-sdk";
import type { MetadataSnippet } from "../snippets/metadata-snippet.generated.js";
import type { TypedClientSchema } from "../system/main.system.generated.js";
import type { TypeCodenames } from "../system/types.generated.js";
import type { ArticleItem } from "../types/article-type.generated.js";
import type { ContentChunkItem } from "../types/content-chunk-type.generated.js";
import type { ProductItem } from "../types/product-type.generated.js";
import type { SolutionItem } from "../types/solution-type.generated.js";
import type { VisualContainerItem } from "../types/visual-container-type.generated.js";
import type { WebsiteRootItem } from "../types/website-root-type.generated.js";

/*
 * Type representing codename of '💡 Page' type
 */
export type PageCodename = keyof Pick<Record<TypeCodenames, null>, "page">;

/*
 * 💡 Page
 *
 * Codename: page
 */
export type PageItem = ContentItemOf<
	TypedClientSchema,
	PageCodename,
	{
		/*
		 * Title
		 *
		 * Codename: title
		 * Type: text
		 * Required: false
		 */
		readonly title: Elements.Text;

		/*
		 * Slug
		 *
		 * Codename: slug
		 * Type: url_slug
		 * Required: false
		 * Guidelines: Make sure each page has a unique slug.
		 */
		readonly slug: Elements.UrlSlug;

		/*
		 * Subpages
		 *
		 * Codename: subpages
		 * Type: subpages
		 * Required: false
		 * Allowed content types: page, website_root, article, product, solution
		 * Guidelines: Page of a website for the website tree in live preview.
		 */
		readonly subpages: Elements.LinkedItems<PageItem | WebsiteRootItem | ArticleItem | ProductItem | SolutionItem>;

		/*
		 * Content
		 *
		 * Codename: content
		 * Type: modular_content
		 * Required: false
		 * Allowed content types: content_chunk, visual_container
		 * Guidelines: Populate with 🧱 type items to define the landing page structure and design.
		 */
		readonly content: Elements.LinkedItems<ContentChunkItem | VisualContainerItem>;
	} & MetadataSnippet["elements"]
>;

/*
 * Type representing all available element codenames for 💡 Page
 */
export type PageElementCodenames = keyof TypedClientSchema["contentTypes"]["page"];
