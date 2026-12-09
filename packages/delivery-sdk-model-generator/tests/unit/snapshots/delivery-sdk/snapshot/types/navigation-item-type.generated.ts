import type { ContentItemOf, Elements } from "@kontent-ai/delivery-sdk";
import type { ReferenceSnippet } from "../snippets/reference-snippet.generated.js";
import type { TypedClientSchema } from "../system/main.system.generated.js";
import type { TypeCodenames } from "../system/types.generated.js";

/*
 * Type representing codename of '🧭 Navigation item' type
 */
export type NavigationItemCodename = keyof Pick<Record<TypeCodenames, null>, "navigation_item">;

/*
 * 🧭 Navigation item
 *
 * Codename: navigation_item
 */
export type NavigationItemItem = ContentItemOf<
	TypedClientSchema,
	NavigationItemCodename,
	{
		/*
		 * Subitems
		 *
		 * Codename: subitems
		 * Type: modular_content
		 * Required: false
		 * Allowed content types: navigation_item
		 * Guidelines: Fill with further Navigation items to create a hierarchical menu.
		 */
		readonly subitems: Elements.LinkedItems<NavigationItemItem>;
	} & ReferenceSnippet["elements"]
>;

/*
 * Type representing all available element codenames for 🧭 Navigation item
 */
export type NavigationItemElementCodenames = keyof TypedClientSchema["contentTypes"]["navigation_item"];
