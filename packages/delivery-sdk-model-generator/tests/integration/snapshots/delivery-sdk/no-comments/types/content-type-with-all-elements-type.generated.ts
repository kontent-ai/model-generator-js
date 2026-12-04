import type { ContentItemOf, Elements } from "@kontent-ai/delivery-sdk";
import type { SnippetASnippet } from "../snippets/snippet-a-snippet.generated.js";
import type { TypedClientSchema } from "../system/main.system.generated.js";
import type { TypeCodenames, TypedItem } from "../system/types.generated.js";
import type { TaxonomyATaxonomyTermCodenames } from "../taxonomies/taxonomy-a-taxonomy.generated.js";

export type ContentTypeWithAllElementsCodename = keyof Pick<Record<TypeCodenames, null>, "content_type_with_all_elements">;

export type ContentTypeWithAllElementsItem = ContentItemOf<
	TypedClientSchema,
	ContentTypeWithAllElementsCodename,
	{
		readonly text_element: Elements.Text;

		readonly url_slug_element: Elements.UrlSlug;

		readonly rich_text_element: Elements.RichText<TypedItem, TypeCodenames>;

		readonly date___time_element: Elements.DateTime;

		readonly custom_element: Elements.Custom;

		readonly linked_items_element: Elements.LinkedItems<ContentTypeWithAllElementsItem>;

		readonly asset_element: Elements.Asset;

		readonly multiple_choice_element: Elements.MultipleChoice<ContentTypeWithAllElementsMultipleChoiceElementMultipleChoiceOptions>;

		readonly number_element: Elements.Number;

		readonly taxonomy_element: Elements.Taxonomy<TaxonomyATaxonomyTermCodenames, "taxonomy_a">;
	} & SnippetASnippet["elements"]
>;

export type ContentTypeWithAllElementsElementCodenames = keyof TypedClientSchema["contentTypes"]["content_type_with_all_elements"];

export type ContentTypeWithAllElementsMultipleChoiceElementMultipleChoiceOptions =
	TypedClientSchema["contentTypes"]["content_type_with_all_elements"]["multiple_choice_element"]["options"][number];
