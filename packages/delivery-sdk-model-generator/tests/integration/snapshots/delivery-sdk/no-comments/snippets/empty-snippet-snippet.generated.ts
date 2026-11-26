import type { SnippetOf } from "@kontent-ai/delivery-sdk";
import type { TypedClientSchema } from "../system/main.system.generated.js";
import type { TypeWithEmptySnippetCodename } from "../types/type-with-empty-snippet-type.generated.js";

export type EmptySnippetSnippet = SnippetOf<TypedClientSchema, TypeWithEmptySnippetCodename, Record<string, never>>;

export type EmptySnippetSnippetElementCodenames = keyof TypedClientSchema["snippets"]["empty_snippet"];
