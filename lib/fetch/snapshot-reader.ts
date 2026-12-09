import { existsSync, readFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { colorize } from "@kontent-ai/core-sdk/devkit";
import {
	type CollectionContracts,
	type ContentTypeContracts,
	type ContentTypeSnippetContracts,
	collectionsMappers,
	contentTypeMapper,
	contentTypeSnippetMapper,
	type ElementContracts,
	EnvironmentModels,
	type LanguageContracts,
	languageMapper,
	type TaxonomyContracts,
	taxonomyMappper,
	type WorkflowContracts,
	workflowMapper,
} from "@kontent-ai/management-sdk";
import * as z from "@zod/mini";
import { ModelGeneratorError, type ModelGeneratorErrorDetails } from "../core/model-generator.error.js";
import { type ContentModel, type ContentModelKind, contentModelKinds } from "./content-model.models.js";

/*
 * Reads a content model snapshot: the folder `data-ops sync snapshot` writes, with one JSON file per kind and a
 * `metadata.json`. Each file holds the Management API's contracts without ids, external ids and last-modified dates,
 * and with every reference rewritten to a codename. The reader turns them back into contracts, with empty ids, so the
 * Management SDK's mappers give the same models a live fetch does.
 */

const metadataFileName = "metadata.json";
const supportedFormatMajorVersion = 1;

/**
 * A snapshot has no ids. Models read from one get this as their id, and generators leave empty ids out of their comments.
 */
const missingId = "";

/**
 * A snapshot has no last-modified dates, so models read from one get the Unix epoch. The metadata's `generatedAt` isn't
 * used instead: generation doesn't need it, and this way the same content model always gives the same models, whenever
 * the snapshot was taken.
 */
const missingLastModified = new Date(0).toISOString();

type SnapshotFile = {
	readonly fileName: string;
	/**
	 * The kind's name in `data-ops sync snapshot --entities` and in the `entities` of `metadata.json`.
	 */
	readonly entityName: string;
};

const snapshotFiles: Readonly<Record<ContentModelKind, SnapshotFile>> = {
	types: { fileName: "contentTypes.json", entityName: "contentTypes" },
	snippets: { fileName: "contentTypeSnippets.json", entityName: "contentTypeSnippets" },
	taxonomies: { fileName: "taxonomyGroups.json", entityName: "taxonomies" },
	languages: { fileName: "languages.json", entityName: "languages" },
	collections: { fileName: "collections.json", entityName: "collections" },
	workflows: { fileName: "workflows.json", entityName: "workflows" },
};

// Unknown fields are ignored everywhere: a minor format version only adds things.
const metadataSchema = z.object({
	// data-ops 2.8.2 writes neither. Once it does, the format version becomes required.
	formatVersion: z.optional(z.string()),
	entities: z.optional(z.array(z.string())),
	// Shown in the header of generated files. It changes only with the environment.
	// Only a GUID: the id goes into a comment in every generated file
	generatedFromEnvironmentId: z.optional(z.guid()),
});

const codenameReferenceSchema = z.looseObject({ codename: z.string() });

const elementShapeSchema = z.looseObject({ type: z.string(), codename: z.string() });
const snippetElementShapeSchema = z.looseObject({ snippet: codenameReferenceSchema });

// Elements are passed on whole: with codename references and without ids, they still fit the SDK's element contracts.
// Only what the generators rely on is checked.
const elementSchema = z.custom<ElementContracts.IContentTypeElementContract>(isValidElement, {
	message: "Expected an element with a string 'type' and 'codename', and a snippet element with a string 'snippet.codename'",
});

const contentTypeSchema = z.looseObject({
	name: z.string(),
	codename: z.string(),
	elements: z.array(elementSchema),
	content_groups: z.optional(z.array(z.looseObject({ name: z.string(), codename: z.string() }))),
});

const snippetSchema = z.looseObject({
	name: z.string(),
	codename: z.string(),
	elements: z.array(elementSchema),
});

const taxonomySchema = z.looseObject({
	name: z.string(),
	codename: z.string(),
	get terms() {
		return z.array(taxonomySchema);
	},
});

const languageSchema = z.looseObject({
	name: z.string(),
	codename: z.string(),
	is_active: z.boolean(),
	is_default: z.boolean(),
	fallback_language: z.optional(codenameReferenceSchema),
});

const collectionSchema = z.looseObject({
	name: z.string(),
	codename: z.string(),
});

const workflowSchema = z.looseObject({
	name: z.string(),
	codename: z.string(),
	scopes: z.array(
		z.looseObject({
			content_types: z.array(codenameReferenceSchema),
			collections: z.array(codenameReferenceSchema),
		}),
	),
	steps: z.array(
		z.looseObject({
			name: z.string(),
			codename: z.string(),
			color: z.custom<WorkflowContracts.WorkflowColor>((value) => typeof value === "string"),
			transitions_to: z.array(z.looseObject({ step: codenameReferenceSchema })),
			role_ids: z.array(z.string()),
		}),
	),
	published_step: z.looseObject({
		name: z.string(),
		codename: z.string(),
		create_new_version_role_ids: z.array(z.string()),
		unpublish_role_ids: z.array(z.string()),
	}),
	// data-ops 2.8.2 leaves the scheduled step out
	scheduled_step: z.optional(z.looseObject({ name: z.string(), codename: z.string() })),
	archived_step: z.looseObject({
		name: z.string(),
		codename: z.string(),
		role_ids: z.array(z.string()),
	}),
});

type SnapshotMetadata = z.infer<typeof metadataSchema>;
type SnapshotContentType = z.infer<typeof contentTypeSchema>;
type SnapshotSnippet = z.infer<typeof snippetSchema>;
type SnapshotTaxonomy = z.infer<typeof taxonomySchema>;
type SnapshotLanguage = z.infer<typeof languageSchema>;
type SnapshotCollection = z.infer<typeof collectionSchema>;
type SnapshotWorkflow = z.infer<typeof workflowSchema>;

/**
 * Reads the content model from a snapshot. Entities come in no particular order. A kind the snapshot doesn't include is
 * empty, unless it's one of the required kinds, which makes reading fail.
 */
export function readSnapshot(snapshotPath: string, requiredKinds: readonly ContentModelKind[]): ContentModel {
	const folderPath = resolve(snapshotPath);
	console.log(`Reading snapshot from '${colorize("cyan", folderPath)}'`);

	const metadata = readMetadata(folderPath);
	const includedKinds = getIncludedKinds(folderPath, metadata);
	assertRequiredKindsAreIncluded({ folderPath, requiredKinds, includedKinds });

	console.log(`Environment '${colorize("cyan", metadata.generatedFromEnvironmentId ?? "unknown")}'\n`);

	const readKind = <TEntity, TModel>(
		kind: ContentModelKind,
		schema: z.ZodMiniType<TEntity>,
		map: (entity: TEntity) => TModel,
	): readonly TModel[] => (includedKinds.includes(kind) ? readEntities({ folderPath, kind, schema, map }) : []);

	return {
		environment: new EnvironmentModels.EnvironmentInformationModel(metadata.generatedFromEnvironmentId ?? "", "", ""),
		types: readKind("types", contentTypeSchema, (type) => contentTypeMapper.mapContentType(toContentTypeContract(type))),
		snippets: readKind("snippets", snippetSchema, (snippet) =>
			contentTypeSnippetMapper.mapContentTypeSnippet(toSnippetContract(snippet)),
		),
		taxonomies: readKind("taxonomies", taxonomySchema, (taxonomy) => taxonomyMappper.mapTaxonomy(toTaxonomyContract(taxonomy))),
		languages: readKind("languages", languageSchema, (language) => languageMapper.mapLanguage(toLanguageContract(language))),
		collections: readKind("collections", collectionSchema, (collection) =>
			collectionsMappers.mapCollection(toCollectionContract(collection)),
		),
		workflows: readKind("workflows", workflowSchema, (workflow) => workflowMapper.mapWorkflow(toWorkflowContract(workflow))),
	};
}

function readMetadata(folderPath: string): SnapshotMetadata {
	const metadataPath = join(folderPath, metadataFileName);

	if (!existsSync(metadataPath)) {
		throw invalidSnapshotError(
			`'${folderPath}' isn't a snapshot: it has no '${metadataFileName}'. Take one with 'npx @kontent-ai/data-ops sync snapshot'.`,
			{ snapshotPath: folderPath },
		);
	}

	const metadata = readJsonFile(metadataPath, metadataSchema);
	assertFormatIsSupported(metadata.formatVersion, metadataPath);

	return metadata;
}

function assertFormatIsSupported(formatVersion: string | undefined, metadataPath: string): void {
	if (formatVersion === undefined) {
		return;
	}

	const majorVersion = parseMajorVersion(formatVersion);

	if (majorVersion === undefined) {
		throw invalidSnapshotError(
			`'${metadataPath}' has an invalid 'formatVersion' '${formatVersion}'. Expected 'MAJOR.MINOR', for example '1.0'.`,
			{ metadataPath, formatVersion },
		);
	}

	if (majorVersion !== supportedFormatMajorVersion) {
		throw invalidSnapshotError(
			`Snapshot format '${formatVersion}' in '${metadataPath}' isn't supported. This generator reads format ${supportedFormatMajorVersion}.x.${majorVersion > supportedFormatMajorVersion ? " Update the generator to read newer formats." : ""}`,
			{ metadataPath, formatVersion },
		);
	}
}

function parseMajorVersion(formatVersion: string): number | undefined {
	const majorVersion = /^(\d+)\.\d+$/.exec(formatVersion)?.[1];
	return majorVersion === undefined ? undefined : Number.parseInt(majorVersion, 10);
}

/**
 * The kinds the snapshot holds: those its metadata lists, or, when it lists none, those with a file. data-ops 2.8.2 writes
 * a file only for the kinds passed in `--entities` and doesn't record them, so a missing file means a kind wasn't included.
 */
function getIncludedKinds(folderPath: string, metadata: SnapshotMetadata): readonly ContentModelKind[] {
	const { entities } = metadata;

	return contentModelKinds.filter((kind) =>
		entities === undefined
			? existsSync(join(folderPath, snapshotFiles[kind].fileName))
			: entities.includes(snapshotFiles[kind].entityName),
	);
}

function assertRequiredKindsAreIncluded({
	folderPath,
	requiredKinds,
	includedKinds,
}: {
	readonly folderPath: string;
	readonly requiredKinds: readonly ContentModelKind[];
	readonly includedKinds: readonly ContentModelKind[];
}): void {
	const missingKinds = requiredKinds.filter((kind) => !includedKinds.includes(kind));

	if (!missingKinds.length) {
		return;
	}

	const missingFileNames = missingKinds.map((kind) => snapshotFiles[kind].fileName);
	const requiredEntityNames = requiredKinds.map((kind) => snapshotFiles[kind].entityName);

	throw invalidSnapshotError(
		`The snapshot in '${folderPath}' doesn't include ${missingFileNames.map((fileName) => `'${fileName}'`).join(", ")}, which the generator needs. Take the snapshot again with '--entities ${requiredEntityNames.join(" ")}'.`,
		{
			snapshotPath: folderPath,
			missingFiles: missingFileNames,
			missingEntities: missingKinds.map((kind) => snapshotFiles[kind].entityName),
		},
	);
}

function readEntities<TEntity, TModel>({
	folderPath,
	kind,
	schema,
	map,
}: {
	readonly folderPath: string;
	readonly kind: ContentModelKind;
	readonly schema: z.ZodMiniType<TEntity>;
	readonly map: (entity: TEntity) => TModel;
}): readonly TModel[] {
	const { fileName, entityName } = snapshotFiles[kind];
	const filePath = join(folderPath, fileName);

	if (!existsSync(filePath)) {
		throw invalidSnapshotError(
			`'${metadataFileName}' in '${folderPath}' lists '${entityName}', but the snapshot has no '${fileName}'.`,
			{
				snapshotPath: folderPath,
				filePath,
			},
		);
	}

	const models = readJsonFile(filePath, z.array(schema)).map(map);

	console.log(`Read '${colorize("yellow", models.length.toString())}' ${kind}`);
	return models;
}

function isValidElement(value: unknown): boolean {
	const element = elementShapeSchema.safeParse(value);
	return element.success && (element.data.type !== "snippet" || snippetElementShapeSchema.safeParse(value).success);
}

function toContentTypeContract(type: SnapshotContentType): ContentTypeContracts.IContentTypeContract {
	return { ...type, id: missingId, last_modified: missingLastModified };
}

function toSnippetContract(snippet: SnapshotSnippet): ContentTypeSnippetContracts.IContentTypeSnippetContract {
	return { ...snippet, id: missingId, last_modified: missingLastModified };
}

function toTaxonomyContract(taxonomy: SnapshotTaxonomy): TaxonomyContracts.ITaxonomyContract {
	return {
		...taxonomy,
		id: missingId,
		last_modified: missingLastModified,
		terms: taxonomy.terms.map(toTaxonomyContract),
	};
}

function toLanguageContract({ fallback_language, ...language }: SnapshotLanguage): LanguageContracts.ILanguageModelContract {
	return {
		...language,
		id: missingId,
		...(fallback_language ? { fallback_language: { ...fallback_language, id: missingId } } : {}),
	};
}

function toCollectionContract(collection: SnapshotCollection): CollectionContracts.ICollectionContract {
	return { ...collection, id: missingId };
}

function toWorkflowContract(workflow: SnapshotWorkflow): WorkflowContracts.IWorkflowContract {
	return {
		...workflow,
		id: missingId,
		steps: workflow.steps.map((step) => ({ ...step, id: missingId })),
		published_step: { ...workflow.published_step, id: missingId },
		archived_step: { ...workflow.archived_step, id: missingId },
		// Without a scheduled step in the snapshot, the workflow has none, though the SDK's types say it always has one.
		// getWorkflowSteps leaves a missing one out. The SDK also types the scheduled step as a published step.
		scheduled_step: (workflow.scheduled_step
			? { ...workflow.scheduled_step, id: missingId }
			: undefined) as unknown as WorkflowContracts.IWorkflowPublishedStepContract,
	};
}

function readJsonFile<T>(filePath: string, schema: z.ZodMiniType<T>): T {
	const text = withFileSystemError(filePath, () => readFileSync(filePath, "utf8"));
	const result = schema.safeParse(parseJson(text, filePath));

	if (!result.success) {
		throw invalidSnapshotError(`'${filePath}' isn't valid: ${z.prettifyError(result.error)}`, { filePath });
	}

	return result.data;
}

function parseJson(text: string, filePath: string): unknown {
	try {
		return JSON.parse(text);
	} catch (error) {
		throw invalidSnapshotError(`'${filePath}' isn't valid JSON`, { filePath }, error);
	}
}

function withFileSystemError<T>(path: string, read: () => T): T {
	try {
		return read();
	} catch (error) {
		throw invalidSnapshotError(`Can't read '${path}'`, { path }, error);
	}
}

function invalidSnapshotError(message: string, details: ModelGeneratorErrorDetails, cause?: unknown): ModelGeneratorError {
	return new ModelGeneratorError({ message, reason: "invalidSnapshot", details, cause });
}
