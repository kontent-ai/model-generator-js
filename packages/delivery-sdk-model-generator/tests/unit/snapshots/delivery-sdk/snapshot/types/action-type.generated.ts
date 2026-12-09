import type { ContentItemOf, Elements } from "@kontent-ai/delivery-sdk";
import type { ReferenceSnippet } from "../snippets/reference-snippet.generated.js";
import type { TypedClientSchema } from "../system/main.system.generated.js";
import type { TypeCodenames } from "../system/types.generated.js";

/*
 * Type representing codename of 'Action' type
 */
export type ActionCodename = keyof Pick<Record<TypeCodenames, null>, "action">;

/*
 * Action
 *
 * Codename: action
 */
export type ActionItem = ContentItemOf<
	TypedClientSchema,
	ActionCodename,
	{
		/*
		 * Image
		 *
		 * Codename: image
		 * Type: asset
		 * Required: false
		 */
		readonly image: Elements.Asset;
	} & ReferenceSnippet["elements"]
>;

/*
 * Type representing all available element codenames for Action
 */
export type ActionElementCodenames = keyof TypedClientSchema["contentTypes"]["action"];
