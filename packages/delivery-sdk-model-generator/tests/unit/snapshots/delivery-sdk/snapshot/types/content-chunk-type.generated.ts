import type { ContentItemOf, Elements } from "@kontent-ai/delivery-sdk";
import type { TypedClientSchema } from "../system/main.system.generated.js";
import type { TypeCodenames } from "../system/types.generated.js";
import type { ActionItem } from "../types/action-type.generated.js";
import type { CalloutItem } from "../types/callout-type.generated.js";

/*
 * Type representing codename of '🧱 Content chunk' type
 */
export type ContentChunkCodename = keyof Pick<Record<TypeCodenames, null>, "content_chunk">;

/*
 * 🧱 Content chunk
 *
 * Codename: content_chunk
 */
export type ContentChunkItem = ContentItemOf<
	TypedClientSchema,
	ContentChunkCodename,
	{
		/*
		 * Content
		 *
		 * Codename: content
		 * Type: rich_text
		 * Required: false
		 * Allowed content types: callout, action
		 */
		readonly content: Elements.RichText<CalloutItem | ActionItem, TypeCodenames>;
	}
>;

/*
 * Type representing all available element codenames for 🧱 Content chunk
 */
export type ContentChunkElementCodenames = keyof TypedClientSchema["contentTypes"]["content_chunk"];
