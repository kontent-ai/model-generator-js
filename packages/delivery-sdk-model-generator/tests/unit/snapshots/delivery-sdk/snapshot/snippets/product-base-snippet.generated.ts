import type { Elements, SnippetOf } from "@kontent-ai/delivery-sdk";
import type { TypedClientSchema } from "../system/main.system.generated.js";
import type { ProductCodename } from "../types/product-type.generated.js";
import type { SolutionCodename } from "../types/solution-type.generated.js";

/*
 * Snippet 'Product base' as a partial content item across the content types that use it
 *
 * Codename: product_base
 */
export type ProductBaseSnippet = SnippetOf<
	TypedClientSchema,
	ProductCodename | SolutionCodename,
	{
		/*
		 * Name
		 *
		 * Codename: product_base__name
		 * Type: text
		 * Required: true
		 * Guidelines: Include key product attributes, such as brand name or model.
		 */
		readonly product_base__name: Elements.Text;

		/*
		 * Description
		 *
		 * Codename: product_base__description
		 * Type: text
		 * Required: false
		 */
		readonly product_base__description: Elements.Text;

		/*
		 * Main image
		 *
		 * Codename: product_base__main_image
		 * Type: asset
		 * Required: false
		 */
		readonly product_base__main_image: Elements.Asset;
	}
>;

/*
 * Type representing all available element codenames for Product base
 */
export type ProductBaseSnippetElementCodenames = keyof TypedClientSchema["snippets"]["product_base"];
