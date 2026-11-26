import type { ContentItemOf } from "@kontent-ai/delivery-sdk";
import type { SnippetASnippet } from "../snippets/snippet-a-snippet.generated.js";
import type { TypedClientSchema } from "../system/main.system.generated.js";
import type { TypeCodenames } from "../system/types.generated.js";

/*
 * Type representing codename of 'Content type with snippet only' type
 */
export type ContentTypeWithSnippetOnlyCodename = keyof Pick<Record<TypeCodenames, null>, "content_type_with_snippet_only">;

/*
 * Content type with snippet only
 *
 * Id: 7fd86bef-8f30-4a02-a1c3-fb130f65e9b4
 * Codename: content_type_with_snippet_only
 */
export type ContentTypeWithSnippetOnlyItem = ContentItemOf<
	TypedClientSchema,
	ContentTypeWithSnippetOnlyCodename,
	SnippetASnippet["elements"]
>;

/*
 * Type representing all available element codenames for Content type with snippet only
 */
export type ContentTypeWithSnippetOnlyElementCodenames = keyof TypedClientSchema["contentTypes"]["content_type_with_snippet_only"];
