import type { ContentItemOf, Elements } from "@kontent-ai/delivery-sdk";
import type { MetadataSnippet } from "../snippets/metadata-snippet.generated.js";
import type { TypedClientSchema } from "../system/main.system.generated.js";
import type { TypeCodenames } from "../system/types.generated.js";
import type { ContentChunkItem } from "../types/content-chunk-type.generated.js";
import type { NavigationItemItem } from "../types/navigation-item-type.generated.js";
import type { PageItem } from "../types/page-type.generated.js";
import type { VisualContainerItem } from "../types/visual-container-type.generated.js";

/*
 * Type representing codename of '💡 Website root' type
 */
export type WebsiteRootCodename = keyof Pick<Record<TypeCodenames, null>, "website_root">;

/*
 * 💡 Website root
 *
 * Codename: website_root
 */
export type WebsiteRootItem = ContentItemOf<
	TypedClientSchema,
	WebsiteRootCodename,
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
		 * Subpages
		 *
		 * Codename: subpages
		 * Type: subpages
		 * Required: false
		 * Allowed content types: page, website_root
		 * Guidelines: Page of a website for the website tree in live preview.
		 */
		readonly subpages: Elements.LinkedItems<PageItem | WebsiteRootItem>;

		/*
		 * Navigation
		 *
		 * Codename: navigation
		 * Type: modular_content
		 * Required: true
		 * Allowed content types: navigation_item
		 * Guidelines: Provide a valid Navigation item to define main website menu. Recursive nature of Navigation item type allows you to create a hierarchical mega menu. Two levels of nesting are supported by default.
		 */
		readonly navigation: Elements.LinkedItems<NavigationItemItem>;

		/*
		 * Content
		 *
		 * Codename: content
		 * Type: modular_content
		 * Required: false
		 * Allowed content types: visual_container, content_chunk
		 * Guidelines: Populate with 🧱 type items to define the landing page structure and design.
		 */
		readonly content: Elements.LinkedItems<VisualContainerItem | ContentChunkItem>;
	} & MetadataSnippet["elements"]
>;

/*
 * Type representing all available element codenames for 💡 Website root
 */
export type WebsiteRootElementCodenames = keyof TypedClientSchema["contentTypes"]["website_root"];
