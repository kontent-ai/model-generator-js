/*
 * Type representing all languages
 */
export type LanguageCodenames = "default";

/*
 * Type representing all content types
 */
export type ContentTypeCodenames =
	| "action"
	| "article"
	| "callout"
	| "content_chunk"
	| "fact"
	| "navigation_item"
	| "page"
	| "person"
	| "product"
	| "solution"
	| "visual_container"
	| "website_root";

/*
 * Type representing all collections
 */
export type CollectionCodenames = "default" | "ficto_healthtech" | "ficto_imaging" | "ficto_surgical";

/*
 * Type representing all workflows
 */
export type WorkflowCodenames = "default";

/*
 * Type representing all worksflow steps across all workflows
 */
export type WorkflowStepCodenames = "archived" | "draft" | "published";
