import type { ContentItemOf, Elements } from "@kontent-ai/delivery-sdk";
import type { TypedClientSchema } from "../system/main.system.generated.js";
import type { TypeCodenames } from "../system/types.generated.js";

/*
 * Type representing codename of 'Person' type
 */
export type PersonCodename = keyof Pick<Record<TypeCodenames, null>, "person">;

/*
 * Person
 *
 * Codename: person
 */
export type PersonItem = ContentItemOf<
	TypedClientSchema,
	PersonCodename,
	{
		/*
		 * Photograph
		 *
		 * Codename: photograph
		 * Type: asset
		 * Required: false
		 * Guidelines: Use a clear, professional, and high-quality headshot.
		 */
		readonly photograph: Elements.Asset;

		/*
		 * First name
		 *
		 * Codename: first_name
		 * Type: text
		 * Required: true
		 */
		readonly first_name: Elements.Text;

		/*
		 * Last name
		 *
		 * Codename: last_name
		 * Type: text
		 * Required: true
		 */
		readonly last_name: Elements.Text;

		/*
		 * Occupation
		 *
		 * Codename: occupation
		 * Type: text
		 * Required: false
		 * Guidelines: Include relevant details about their job title, position, or area of expertise.
		 */
		readonly occupation: Elements.Text;

		/*
		 * Bio
		 *
		 * Codename: bio
		 * Type: rich_text
		 * Required: false
		 * Guidelines: Write a biography that highlights the person's background and achievements. Don't forget to include relevant professional and educational information.
		 */
		readonly bio: Elements.RichText<never, TypeCodenames>;
	}
>;

/*
 * Type representing all available element codenames for Person
 */
export type PersonElementCodenames = keyof TypedClientSchema["contentTypes"]["person"];
