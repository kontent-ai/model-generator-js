import type { SyncClient, SyncClientTypes } from "@kontent-ai/sync-sdk";

/*
 * Use as generic type when creating a sync client for increased type safety
 */
export type TypedSyncClientTypes = SyncClientTypes & {
	readonly languageCodenames: "default";
	readonly typeCodenames:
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
	readonly workflowCodenames: "default";
	readonly workflowStepCodenames: "archived" | "draft" | "published";
	readonly collectionCodenames: "default" | "ficto_healthtech" | "ficto_imaging" | "ficto_surgical";
	readonly taxonomyCodenames: "article_type" | "fact_type" | "imaging_technology" | "product_category";
};

/*
 * Type safe sync client
 */
export type TypedSyncClient = SyncClient<TypedSyncClientTypes>;
