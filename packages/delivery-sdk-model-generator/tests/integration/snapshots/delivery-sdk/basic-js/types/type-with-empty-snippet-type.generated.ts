import type { ContentItemOf } from "@kontent-ai/delivery-sdk";
import type { TypedClientSchema } from "../system/main.system.generated.js";
import type { TypeCodenames } from "../system/types.generated.js";

/*
 * Type representing codename of 'Type with empty snippet' type
 */
export type TypeWithEmptySnippetCodename = keyof Pick<Record<TypeCodenames, null>, "type_with_empty_snippet">;

/*
 * Type with empty snippet
 *
 * Id: 11039462-1d7d-4673-9aa8-af07fb53985c
 * Codename: type_with_empty_snippet
 */
export type TypeWithEmptySnippetItem = ContentItemOf<TypedClientSchema, TypeWithEmptySnippetCodename, Record<string, never>>;

/*
 * Type representing all available element codenames for Type with empty snippet
 */
export type TypeWithEmptySnippetElementCodenames = keyof TypedClientSchema["contentTypes"]["type_with_empty_snippet"];
