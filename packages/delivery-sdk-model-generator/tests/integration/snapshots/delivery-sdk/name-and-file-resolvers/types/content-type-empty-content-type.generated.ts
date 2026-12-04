import type { ContentItemOf } from "@kontent-ai/delivery-sdk";
import type { TypedClientSchema } from "../system/main.system.generated.js";
import type { TypeCodenames } from "../system/types.generated.js";

/*
 * Type representing codename of 'Empty content type' type
 */
export type ContentTypeEmptyContentTypeCodename = keyof Pick<Record<TypeCodenames, null>, "empty_content_type">;

/*
 * Empty content type
 *
 * Id: 4e41e105-6ec5-4a08-9680-b85e9cd8b14e
 * Codename: empty_content_type
 */
export type ContentTypeEmptyContentTypeItem = ContentItemOf<TypedClientSchema, ContentTypeEmptyContentTypeCodename, Record<string, never>>;

/*
 * Type representing all available element codenames for Empty content type
 */
export type ContentTypeEmptyContentTypeElementCodenames = keyof TypedClientSchema["contentTypes"]["empty_content_type"];
