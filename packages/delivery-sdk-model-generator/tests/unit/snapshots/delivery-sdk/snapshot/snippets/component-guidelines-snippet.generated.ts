import type { SnippetOf } from "@kontent-ai/delivery-sdk";
import type { TypedClientSchema } from "../system/main.system.generated.js";
import type { CalloutCodename } from "../types/callout-type.generated.js";

/*
 * Snippet '🧩 Component guidelines' as a partial content item across the content types that use it
 *
 * Codename: component_guidelines
 */
export type ComponentGuidelinesSnippet = SnippetOf<TypedClientSchema, CalloutCodename, Record<string, never>>;

/*
 * Type representing all available element codenames for 🧩 Component guidelines
 */
export type ComponentGuidelinesSnippetElementCodenames = keyof TypedClientSchema["snippets"]["component_guidelines"];
