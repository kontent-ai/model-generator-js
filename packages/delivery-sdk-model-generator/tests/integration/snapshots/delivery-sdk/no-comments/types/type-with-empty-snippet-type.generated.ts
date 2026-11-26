import type { ContentItemOf } from "@kontent-ai/delivery-sdk";
import type { TypedClientSchema } from "../system/main.system.generated.js";
import type { TypeCodenames } from "../system/types.generated.js";

export type TypeWithEmptySnippetCodename = keyof Pick<Record<TypeCodenames, null>, "type_with_empty_snippet">;

export type TypeWithEmptySnippetItem = ContentItemOf<TypedClientSchema, TypeWithEmptySnippetCodename, Record<string, never>>;

export type TypeWithEmptySnippetElementCodenames = keyof TypedClientSchema["contentTypes"]["type_with_empty_snippet"];
