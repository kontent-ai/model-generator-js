import type { ContentItemOf, Elements } from "@kontent-ai/delivery-sdk";
import type { TypedClientSchema } from "../system/main.system.generated.js";
import type { TypeCodenames } from "../system/types.generated.js";

/*
 * Type representing codename of '🧩 Callout' type
 */
export type CalloutCodename = keyof Pick<Record<TypeCodenames, null>, "callout">;

/*
 * 🧩 Callout
 *
 * Codename: callout
 */
export type CalloutItem = ContentItemOf<
	TypedClientSchema,
	CalloutCodename,
	{
		/*
		 * Type
		 *
		 * Codename: type
		 * Type: multiple_choice
		 * Required: true
		 * Guidelines: Selecting a type affects the visual style of the callout to make its purpose instantly clear to the reader.
		 */
		readonly type: Elements.MultipleChoice<CalloutTypeMultipleChoiceOptions>;

		/*
		 * Content
		 *
		 * Codename: content
		 * Type: rich_text
		 * Required: true
		 */
		readonly content: Elements.RichText<never, TypeCodenames>;
	}
>;

/*
 * Type representing all available element codenames for 🧩 Callout
 */
export type CalloutElementCodenames = keyof TypedClientSchema["contentTypes"]["callout"];

/*
 * Type representing all multiple choice option codenames
 */
export type CalloutTypeMultipleChoiceOptions = TypedClientSchema["contentTypes"]["callout"]["type"]["options"][number];
