import type { SnippetOf } from "@kontent-ai/delivery-sdk";
import type { TypedClientSchema } from "../system/main.system.generated.js";
import type { ContentChunkCodename } from "../types/content-chunk-type.generated.js";
import type { VisualContainerCodename } from "../types/visual-container-type.generated.js";

/*
 * Snippet '🧱 Block guidelines' as a partial content item across the content types that use it
 *
 * Codename: block_guidelines
 */
export type BlockGuidelinesSnippet = SnippetOf<TypedClientSchema, ContentChunkCodename | VisualContainerCodename, Record<string, never>>;

/*
 * Type representing all available element codenames for 🧱 Block guidelines
 */
export type BlockGuidelinesSnippetElementCodenames = keyof TypedClientSchema["snippets"]["block_guidelines"];
