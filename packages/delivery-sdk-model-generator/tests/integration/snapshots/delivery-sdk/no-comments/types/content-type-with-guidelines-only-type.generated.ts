import type { ContentItemOf } from "@kontent-ai/delivery-sdk";
import type { TypedClientSchema } from "../system/main.system.generated.js";
import type { TypeCodenames } from "../system/types.generated.js";

export type ContentTypeWithGuidelinesOnlyCodename = keyof Pick<Record<TypeCodenames, null>, "content_type_with_guidelines_only">;

export type ContentTypeWithGuidelinesOnlyItem = ContentItemOf<
	TypedClientSchema,
	ContentTypeWithGuidelinesOnlyCodename,
	Record<string, never>
>;

export type ContentTypeWithGuidelinesOnlyElementCodenames = keyof TypedClientSchema["contentTypes"]["content_type_with_guidelines_only"];
