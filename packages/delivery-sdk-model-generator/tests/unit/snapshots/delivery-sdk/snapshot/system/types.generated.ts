import type { ContentTypeCodenameOf } from "@kontent-ai/delivery-sdk";
import type { ActionItem } from "../types/action-type.generated.js";
import type { ArticleItem } from "../types/article-type.generated.js";
import type { CalloutItem } from "../types/callout-type.generated.js";
import type { ContentChunkItem } from "../types/content-chunk-type.generated.js";
import type { FactItem } from "../types/fact-type.generated.js";
import type { NavigationItemItem } from "../types/navigation-item-type.generated.js";
import type { PageItem } from "../types/page-type.generated.js";
import type { PersonItem } from "../types/person-type.generated.js";
import type { ProductItem } from "../types/product-type.generated.js";
import type { SolutionItem } from "../types/solution-type.generated.js";
import type { VisualContainerItem } from "../types/visual-container-type.generated.js";
import type { WebsiteRootItem } from "../types/website-root-type.generated.js";
import type { TypedClientSchema } from "./main.system.generated.js";

/*
 * Type representing all type codenames
 */
export type TypeCodenames = ContentTypeCodenameOf<TypedClientSchema>;

/*
 * Union of all content items with narrowed types. Use this instead of 'ContentItemPayload' for increased type safety.
 */
export type TypedItem =
	| ActionItem
	| ArticleItem
	| CalloutItem
	| ContentChunkItem
	| FactItem
	| NavigationItemItem
	| PageItem
	| PersonItem
	| ProductItem
	| SolutionItem
	| VisualContainerItem
	| WebsiteRootItem;

/*
 * Type mapping for codename & type. Can be used for type safe access to type based on the codename of type.
 */
export type TypeCodenameToItemMap = {
	readonly action: ActionItem;
	readonly article: ArticleItem;
	readonly callout: CalloutItem;
	readonly content_chunk: ContentChunkItem;
	readonly fact: FactItem;
	readonly navigation_item: NavigationItemItem;
	readonly page: PageItem;
	readonly person: PersonItem;
	readonly product: ProductItem;
	readonly solution: SolutionItem;
	readonly visual_container: VisualContainerItem;
	readonly website_root: WebsiteRootItem;
};

/*
 * Helper type that returns type based on the codename of type.
 */
export type TypeCodenameMapper<TTypeCodename extends TypeCodenames> = TTypeCodename extends keyof TypeCodenameToItemMap
	? TypeCodenameToItemMap[TTypeCodename]
	: TypedItem;
