import type { SnippetOf } from "@kontent-ai/delivery-sdk";
import type { TypedClientSchema } from "../system/main.system.generated.js";
import type { ContentTypeTypeWithEmptySnippetCodename } from "../types/content-type-type-with-empty-snippet.generated.js";

/*
 * Snippet 'Empty snippet' as a partial content item across the content types that use it
 *
 * Id: 1d7e3745-3320-4107-996b-2c6b240df7ae
 * Codename: empty_snippet
 */
export type SnippetEmptySnippet = SnippetOf<TypedClientSchema, ContentTypeTypeWithEmptySnippetCodename, Record<string, never>>;

/*
 * Type representing all available element codenames for Empty snippet
 */
export type SnippetEmptySnippetElementCodenames = keyof TypedClientSchema["snippets"]["empty_snippet"];
