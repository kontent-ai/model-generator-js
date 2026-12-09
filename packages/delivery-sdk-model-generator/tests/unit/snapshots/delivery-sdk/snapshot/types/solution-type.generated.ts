import type { ContentItemOf, Elements } from "@kontent-ai/delivery-sdk";
import type { MetadataSnippet } from "../snippets/metadata-snippet.generated.js";
import type { ProductBaseSnippet } from "../snippets/product-base-snippet.generated.js";
import type { TypedClientSchema } from "../system/main.system.generated.js";
import type { TypeCodenames } from "../system/types.generated.js";
import type { ImagingTechnologyTaxonomyTermCodenames } from "../taxonomies/imaging-technology-taxonomy.generated.js";
import type { ActionItem } from "../types/action-type.generated.js";
import type { CalloutItem } from "../types/callout-type.generated.js";
import type { FactItem } from "../types/fact-type.generated.js";

/*
 * Type representing codename of 'Solution' type
 */
export type SolutionCodename = keyof Pick<Record<TypeCodenames, null>, "solution">;

/*
 * Solution
 *
 * Codename: solution
 */
export type SolutionItem = ContentItemOf<
	TypedClientSchema,
	SolutionCodename,
	{
		/*
		 * Imaging technology
		 *
		 * Codename: imaging_technology
		 * Type: taxonomy
		 * Required: true
		 * Taxonomy: imaging_technology
		 * Guidelines: Select the type of imaging technology the solution employs.
		 */
		readonly imaging_technology: Elements.Taxonomy<ImagingTechnologyTaxonomyTermCodenames, "imaging_technology">;

		/*
		 * Showcase
		 *
		 * Codename: showcase
		 * Type: rich_text
		 * Required: false
		 * Allowed content types: callout, fact, action
		 * Guidelines: Detailed description of the solution and its benefits. Use Fact items to extend the showcase with captioned cards and a call-to-action.
		 */
		readonly showcase: Elements.RichText<CalloutItem | FactItem | ActionItem, TypeCodenames>;

		/*
		 * Slug
		 *
		 * Codename: slug
		 * Type: url_slug
		 * Required: false
		 * Guidelines: ⚠ Make sure each solution has a unique slug.
		 */
		readonly slug: Elements.UrlSlug;
	} & MetadataSnippet["elements"] &
		ProductBaseSnippet["elements"]
>;

/*
 * Type representing all available element codenames for Solution
 */
export type SolutionElementCodenames = keyof TypedClientSchema["contentTypes"]["solution"];
