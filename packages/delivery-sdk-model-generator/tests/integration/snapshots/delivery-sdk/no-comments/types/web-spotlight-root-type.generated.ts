import type { ContentItemOf, Elements } from "@kontent-ai/delivery-sdk";
import type { TypedClientSchema } from "../system/main.system.generated.js";
import type { TypeCodenames, TypedItem } from "../system/types.generated.js";
import type { PageItem } from "../types/page-type.generated.js";

export type WebSpotlightRootCodename = keyof Pick<Record<TypeCodenames, null>, "web_spotlight_root">;

export type WebSpotlightRootItem = ContentItemOf<
	TypedClientSchema,
	WebSpotlightRootCodename,
	{
		readonly title: Elements.Text;

		readonly subpages: Elements.LinkedItems<PageItem>;

		readonly content: Elements.LinkedItems<TypedItem>;
	}
>;

export type WebSpotlightRootElementCodenames = keyof TypedClientSchema["contentTypes"]["web_spotlight_root"];
