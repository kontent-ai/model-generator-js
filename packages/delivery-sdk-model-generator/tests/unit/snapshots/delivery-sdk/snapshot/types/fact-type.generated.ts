import type { ContentItemOf, Elements } from "@kontent-ai/delivery-sdk";
import type { ReferenceSnippet } from "../snippets/reference-snippet.generated.js";
import type { TypedClientSchema } from "../system/main.system.generated.js";
import type { TypeCodenames } from "../system/types.generated.js";
import type { FactTypeTaxonomyTermCodenames } from "../taxonomies/fact-type-taxonomy.generated.js";
import type { PersonItem } from "../types/person-type.generated.js";

/*
 * Type representing codename of 'Fact' type
 */
export type FactCodename = keyof Pick<Record<TypeCodenames, null>, "fact">;

/*
 * Fact
 *
 * Codename: fact
 */
export type FactItem = ContentItemOf<
	TypedClientSchema,
	FactCodename,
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
		 * Message
		 *
		 * Codename: message
		 * Type: text
		 * Required: true
		 */
		readonly message: Elements.Text;

		/*
		 * Image
		 *
		 * Codename: image
		 * Type: asset
		 * Required: false
		 * Guidelines: Images have different representation based on context where they are used, such as hero units or cards.
		 */
		readonly image: Elements.Asset;

		/*
		 * Author
		 *
		 * Codename: author
		 * Type: modular_content
		 * Required: false
		 * Allowed content types: person
		 * Guidelines: Images have different representation based on context where they are used, such as hero units or cards.
		 */
		readonly author: Elements.LinkedItems<PersonItem>;

		/*
		 * Fact type
		 *
		 * Codename: fact_type
		 * Type: taxonomy
		 * Required: false
		 * Taxonomy: fact_type
		 * Guidelines: Fact type serves only the purpose of inventory sorting. It does not affect visual representation in any way.
		 */
		readonly fact_type: Elements.Taxonomy<FactTypeTaxonomyTermCodenames, "fact_type">;
	} & ReferenceSnippet["elements"]
>;

/*
 * Type representing all available element codenames for Fact
 */
export type FactElementCodenames = keyof TypedClientSchema["contentTypes"]["fact"];
