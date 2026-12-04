import type { ContentItemOf } from "@kontent-ai/delivery-sdk";
import type { SnippetASnippet } from "../snippets/snippet-a-snippet.generated.js";
import type { TypedClientSchema } from "../system/main.system.generated.js";
import type { TypeCodenames } from "../system/types.generated.js";

export type ContentTypeWithSnippetOnlyCodename = keyof Pick<Record<TypeCodenames, null>, "content_type_with_snippet_only">;

export type ContentTypeWithSnippetOnlyItem = ContentItemOf<
	TypedClientSchema,
	ContentTypeWithSnippetOnlyCodename,
	SnippetASnippet["elements"]
>;

export type ContentTypeWithSnippetOnlyElementCodenames = keyof TypedClientSchema["contentTypes"]["content_type_with_snippet_only"];
