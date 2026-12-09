import type { SnippetOf } from "@kontent-ai/delivery-sdk";
import type { TypedClientSchema } from "../system/main.system.generated.js";
import type { PageCodename } from "../types/page-type.generated.js";
import type { WebsiteRootCodename } from "../types/website-root-type.generated.js";

/*
 * Snippet '💡 Live preview guidelines' as a partial content item across the content types that use it
 *
 * Codename: live_preview_guidelines
 */
export type LivePreviewGuidelinesSnippet = SnippetOf<TypedClientSchema, PageCodename | WebsiteRootCodename, Record<string, never>>;

/*
 * Type representing all available element codenames for 💡 Live preview guidelines
 */
export type LivePreviewGuidelinesSnippetElementCodenames = keyof TypedClientSchema["snippets"]["live_preview_guidelines"];
