import type { ContentItemOf, Elements } from "@kontent-ai/delivery-sdk";
import type { TypedClientSchema } from "../system/main.system.generated.js";
import type { TypeCodenames } from "../system/types.generated.js";
import type { FactItem } from "../types/fact-type.generated.js";

/*
 * Type representing codename of '🧱 Visual container' type
 */
export type VisualContainerCodename = keyof Pick<Record<TypeCodenames, null>, "visual_container">;

/*
 * 🧱 Visual container
 *
 * Codename: visual_container
 */
export type VisualContainerItem = ContentItemOf<
	TypedClientSchema,
	VisualContainerCodename,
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
		 * Subtitle
		 *
		 * Codename: subtitle
		 * Type: text
		 * Required: false
		 */
		readonly subtitle: Elements.Text;

		/*
		 * Items
		 *
		 * Codename: items
		 * Type: modular_content
		 * Required: true
		 * Allowed content types: fact
		 */
		readonly items: Elements.LinkedItems<FactItem>;

		/*
		 * Visual representation
		 *
		 * Codename: visual_representation
		 * Type: multiple_choice
		 * Required: true
		 * Guidelines:  ⚠ You should try to avoid including visual information in the content. This is one of the edge cases that might be viable since this content type is used for website representation only.
		 */
		readonly visual_representation: Elements.MultipleChoice<VisualContainerVisualRepresentationMultipleChoiceOptions>;
	}
>;

/*
 * Type representing all available element codenames for 🧱 Visual container
 */
export type VisualContainerElementCodenames = keyof TypedClientSchema["contentTypes"]["visual_container"];

/*
 * Type representing all multiple choice option codenames
 */
export type VisualContainerVisualRepresentationMultipleChoiceOptions =
	TypedClientSchema["contentTypes"]["visual_container"]["visual_representation"]["options"][number];
