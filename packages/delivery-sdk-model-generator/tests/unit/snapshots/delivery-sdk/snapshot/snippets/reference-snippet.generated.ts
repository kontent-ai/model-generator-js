import type { Elements, SnippetOf } from "@kontent-ai/delivery-sdk";
import type { TypedClientSchema } from "../system/main.system.generated.js";
import type { ActionCodename } from "../types/action-type.generated.js";
import type { ArticleItem } from "../types/article-type.generated.js";
import type { FactCodename } from "../types/fact-type.generated.js";
import type { NavigationItemCodename } from "../types/navigation-item-type.generated.js";
import type { PageItem } from "../types/page-type.generated.js";
import type { ProductItem } from "../types/product-type.generated.js";
import type { SolutionItem } from "../types/solution-type.generated.js";
import type { WebsiteRootItem } from "../types/website-root-type.generated.js";

/*
 * Snippet 'Reference' as a partial content item across the content types that use it
 *
 * Codename: reference
 */
export type ReferenceSnippet = SnippetOf<
	TypedClientSchema,
	ActionCodename | FactCodename | NavigationItemCodename,
	{
		/*
		 * Label
		 *
		 * Codename: reference__label
		 * Type: text
		 * Required: false
		 */
		readonly reference__label: Elements.Text;

		/*
		 * Caption
		 *
		 * Codename: reference__caption
		 * Type: text
		 * Required: false
		 */
		readonly reference__caption: Elements.Text;

		/*
		 * External URI
		 *
		 * Codename: reference__external_uri
		 * Type: text
		 * Required: false
		 * Guidelines: Link to an external resource, has higher resolution priority than item link.
		 */
		readonly reference__external_uri: Elements.Text;

		/*
		 * Content item link
		 *
		 * Codename: reference__content__item_link
		 * Type: modular_content
		 * Required: false
		 * Allowed content types: website_root, page, article, product, solution
		 * Guidelines: Link to a supported content item, resolution can vary based on presentation layer.
		 */
		readonly reference__content__item_link: Elements.LinkedItems<WebsiteRootItem | PageItem | ArticleItem | ProductItem | SolutionItem>;
	}
>;

/*
 * Type representing all available element codenames for Reference
 */
export type ReferenceSnippetElementCodenames = keyof TypedClientSchema["snippets"]["reference"];
