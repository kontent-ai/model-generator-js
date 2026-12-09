import type {
	CollectionModels,
	ContentTypeModels,
	ContentTypeSnippetModels,
	EnvironmentModels,
	LanguageModels,
	TaxonomyModels,
	WorkflowModels,
} from "@kontent-ai/management-sdk";

/**
 * The environment's content model, as the Delivery, Migration and Sync generators read it.
 *
 * Read from a snapshot, it holds no ids: `id` is an empty string, external ids are missing, `lastModified` is the Unix
 * epoch, `environment.name` and `environment.environment` are empty (and `environment.id` too when the snapshot doesn't
 * record it), and every reference holds a codename instead of an id.
 */
export type ContentModel = {
	readonly environment: Readonly<EnvironmentModels.EnvironmentInformationModel>;
	readonly types: readonly Readonly<ContentTypeModels.ContentType>[];
	readonly snippets: readonly Readonly<ContentTypeSnippetModels.ContentTypeSnippet>[];
	readonly taxonomies: readonly Readonly<TaxonomyModels.Taxonomy>[];
	readonly languages: readonly Readonly<LanguageModels.LanguageModel>[];
	readonly collections: readonly Readonly<CollectionModels.Collection>[];
	readonly workflows: readonly Readonly<WorkflowModels.Workflow>[];
};

export const contentModelKinds = ["types", "snippets", "taxonomies", "languages", "collections", "workflows"] as const;

export type ContentModelKind = (typeof contentModelKinds)[number];

/**
 * Fetches the content model from the Management API.
 */
export type LiveContentModelSource = {
	readonly environmentId: string;
	readonly managementApiKey: string;
	readonly managementBaseUrl?: string;
	readonly snapshotPath?: undefined;
};

/**
 * Reads the content model from a snapshot folder. Needs no environment id or API key.
 */
export type SnapshotContentModelSource = {
	/**
	 * Path to a content model snapshot, such as one written by `data-ops sync snapshot`.
	 */
	readonly snapshotPath: string;
	readonly environmentId?: undefined;
	readonly managementApiKey?: undefined;
	readonly managementBaseUrl?: undefined;
};

export type ContentModelSource = LiveContentModelSource | SnapshotContentModelSource;
