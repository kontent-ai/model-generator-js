import type { ContentItemOf, Elements } from "@kontent-ai/delivery-sdk";
import type { TypedClientSchema } from "../system/main.system.generated.js";
import type { TypeCodenames, TypedItem } from "../system/types.generated.js";

export type PageCodename = keyof Pick<Record<TypeCodenames, null>, "page">;

export type PageItem = ContentItemOf<
	TypedClientSchema,
	PageCodename,
	{
		readonly title: Elements.Text;

		readonly url: Elements.UrlSlug;

		readonly show_in_navigation: Elements.MultipleChoice<PageShowInNavigationMultipleChoiceOptions>;

		readonly subpages: Elements.LinkedItems<TypedItem>;

		readonly content: Elements.LinkedItems<TypedItem>;
	}
>;

export type PageElementCodenames = keyof TypedClientSchema["contentTypes"]["page"];

export type PageShowInNavigationMultipleChoiceOptions = TypedClientSchema["contentTypes"]["page"]["show_in_navigation"]["options"][number];
