import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { describe, expect, it, onTestFinished } from "vitest";
import { getFlattenedElements } from "../../core/element.utils.js";
import { ModelGeneratorError } from "../../core/model-generator.error.js";
import { getWorkflowSteps } from "../../core/workflow.utils.js";
import { getContentModelAsync } from "../../fetch/content-model.js";
import { type ContentModelKind, contentModelKinds } from "../../fetch/content-model.models.js";

type SnapshotFileName =
	| "contentTypes.json"
	| "contentTypeSnippets.json"
	| "taxonomyGroups.json"
	| "languages.json"
	| "collections.json"
	| "workflows.json";

type SnapshotSpec = {
	readonly metadata?: unknown;
	readonly entities?: Partial<Readonly<Record<SnapshotFileName, readonly unknown[]>>>;
	/**
	 * Extra files, by name, holding raw text.
	 */
	readonly files?: Readonly<Record<string, string>>;
};

const packageInfo = { name: "test", version: "0.0.0" } as const;

const validMetadata = {
	generatedAt: "2026-12-09T11:52:08.993Z",
	generatedWithVersion: "2.8.2",
	generatedFromEnvironmentId: "560c9b85-565f-00d0-fcf6-ffd8b274b6a5",
} as const;

const type = (codename: string, elements: readonly unknown[] = []) => ({ name: codename, codename, content_groups: [], elements });
const snippet = (codename: string, elements: readonly unknown[] = []) => ({ name: codename, codename, elements });
const taxonomy = (codename: string, terms: readonly unknown[] = []) => ({ name: codename, codename, terms });
const language = (codename: string) => ({ name: codename, codename, is_active: true, is_default: true });
const collection = (codename: string) => ({ name: codename, codename });
const workflow = (codename: string) => ({
	name: codename,
	codename,
	scopes: [{ content_types: [{ codename: "article" }], collections: [] }],
	steps: [{ name: "Draft", codename: "draft", color: "red", transitions_to: [{ step: { codename: "published" } }], role_ids: [] }],
	published_step: { name: "Published", codename: "published", create_new_version_role_ids: [], unpublish_role_ids: [] },
	archived_step: { name: "Archived", codename: "archived", role_ids: [] },
});

const validEntities = {
	"contentTypes.json": [type("article")],
	"contentTypeSnippets.json": [snippet("metadata")],
	"taxonomyGroups.json": [taxonomy("category")],
	"languages.json": [language("default")],
	"collections.json": [collection("default")],
	"workflows.json": [workflow("default")],
} as const satisfies Readonly<Record<SnapshotFileName, readonly unknown[]>>;

function createSnapshot(spec: SnapshotSpec): string {
	const folderPath = mkdtempSync(join(tmpdir(), "snapshot-"));
	onTestFinished(() => rmSync(folderPath, { recursive: true, force: true }));

	const toJson = (value: unknown): string => JSON.stringify(value, undefined, 2);
	const files: readonly (readonly [string, string])[] = [
		...(spec.metadata === undefined ? [] : [["metadata.json", toJson(spec.metadata)] as const]),
		...Object.entries(spec.entities ?? {}).map(([fileName, entities]) => [fileName, toJson(entities)] as const),
		...Object.entries(spec.files ?? {}),
	];

	files.forEach(([fileName, text]) => {
		writeFileSync(join(folderPath, fileName), text);
	});

	return folderPath;
}

function createValidSnapshot(spec: Omit<SnapshotSpec, "metadata"> = {}): string {
	return createSnapshot({ metadata: validMetadata, ...spec, entities: { ...validEntities, ...spec.entities } });
}

async function readSnapshotAsync(snapshotPath: string, requiredKinds: readonly ContentModelKind[] = contentModelKinds) {
	return await getContentModelAsync({ source: { snapshotPath }, packageInfo, requiredKinds });
}

describe("Snapshot - reading", () => {
	it("Should read every kind into Management SDK models without ids", async () => {
		const contentModel = await readSnapshotAsync(createValidSnapshot());

		expect(contentModel.environment).toStrictEqual(
			expect.objectContaining({ id: validMetadata.generatedFromEnvironmentId, name: "", environment: "" }),
		);
		expect(contentModel.types.map((m) => [m.codename, m.id, m.externalId])).toStrictEqual([["article", "", undefined]]);
		expect(contentModel.types[0]?.lastModified).toStrictEqual(new Date(0));
		expect(contentModel.snippets.map((m) => [m.codename, m.id])).toStrictEqual([["metadata", ""]]);
		expect(contentModel.taxonomies.map((m) => [m.codename, m.id])).toStrictEqual([["category", ""]]);
		expect(contentModel.languages.map((m) => [m.codename, m.id, m.isDefault])).toStrictEqual([["default", "", true]]);
		expect(contentModel.collections.map((m) => [m.codename, m.id])).toStrictEqual([["default", ""]]);
		expect(contentModel.workflows.map((m) => [m.codename, m.publishedStep.codename, m.archivedStep.codename])).toStrictEqual([
			["default", "published", "archived"],
		]);
	});

	it("Should keep references by codename", async () => {
		const elements = [
			{ type: "snippet", codename: "metadata", snippet: { codename: "metadata" } },
			{ type: "taxonomy", codename: "category", name: "Category", taxonomy_group: { codename: "category" } },
			{ type: "modular_content", codename: "related", name: "Related", allowed_content_types: [{ codename: "article" }] },
		];
		const contentModel = await readSnapshotAsync(
			createValidSnapshot({ entities: { "contentTypes.json": [type("article", elements)] } }),
		);

		expect(contentModel.types[0]?.elements).toStrictEqual([
			expect.objectContaining({ codename: "metadata", snippet: { codename: "metadata" } }),
			expect.objectContaining({ codename: "category", taxonomy_group: { codename: "category" } }),
			expect.objectContaining({ codename: "related", allowed_content_types: [{ codename: "article" }] }),
		]);
	});

	it("Should read nested taxonomy terms", async () => {
		const contentModel = await readSnapshotAsync(
			createValidSnapshot({ entities: { "taxonomyGroups.json": [taxonomy("category", [taxonomy("news", [taxonomy("local")])])] } }),
		);

		expect(contentModel.taxonomies[0]?.terms[0]?.terms.map((m) => [m.codename, m.id])).toStrictEqual([["local", ""]]);
	});

	it("Should sort entities by codename with an ordinal comparison", async () => {
		const contentModel = await readSnapshotAsync(
			createValidSnapshot({
				entities: {
					"contentTypes.json": ["b", "ab", "a_b", "a1"].map((codename) => type(codename)),
					"languages.json": ["fr-CH", "de", "French_–_Switzerland"].map(language),
				},
			}),
		);

		expect(contentModel.types.map((m) => m.codename)).toStrictEqual(["a1", "a_b", "ab", "b"]);
		expect(contentModel.languages.map((m) => m.codename)).toStrictEqual(["French_–_Switzerland", "de", "fr-CH"]);
	});

	it("Should read the scheduled step when the snapshot has one, and leave it out otherwise", async () => {
		const contentModel = await readSnapshotAsync(
			createValidSnapshot({
				entities: {
					"workflows.json": [
						workflow("without_step"),
						{ ...workflow("with_step"), scheduled_step: { name: "Scheduled", codename: "scheduled" } },
					],
				},
			}),
		);

		expect(contentModel.workflows.map((m) => [m.codename, getWorkflowSteps(m).map((step) => step.codename)])).toStrictEqual([
			["with_step", ["draft", "scheduled", "published", "archived"]],
			["without_step", ["draft", "published", "archived"]],
		]);
	});

	it("Should read a custom element with 'json_parameters'", async () => {
		const customElement = {
			type: "custom",
			codename: "color",
			name: "Color",
			source_url: "https://example.com",
			json_parameters: '{"palette":"warm"}',
		};
		const contentModel = await readSnapshotAsync(
			createValidSnapshot({ entities: { "contentTypes.json": [type("article", [customElement])] } }),
		);

		expect(contentModel.types[0]?.elements).toStrictEqual([expect.objectContaining({ codename: "color", type: "custom" })]);
	});

	it("Should pass fields it doesn't know on to the SDK models", async () => {
		const contentModel = await readSnapshotAsync(
			createValidSnapshot({ entities: { "contentTypes.json": [{ ...type("article"), new_field: 1 }] } }),
		);

		expect(contentModel.types[0]?._raw).toStrictEqual(expect.objectContaining({ new_field: 1 }));
	});

	it("Should ignore metadata fields and files it doesn't need", async () => {
		const snapshotPath = createSnapshot({
			metadata: { ...validMetadata, formatVersion: "1.7", producer: "unknown" },
			entities: validEntities,
			files: { "spaces.json": "not json", "assetFolders.json": "not json", "livePreview.json": "not json", "notes.md": "not json" },
		});

		const contentModel = await readSnapshotAsync(snapshotPath);

		expect(contentModel.types.map((m) => m.codename)).toStrictEqual(["article"]);
	});

	it("Should treat a kind it doesn't include as empty when the generator doesn't need it", async () => {
		const { "contentTypeSnippets.json": _, ...entities } = validEntities;
		const snapshotPath = createSnapshot({ metadata: validMetadata, entities });

		const contentModel = await readSnapshotAsync(
			snapshotPath,
			contentModelKinds.filter((kind) => kind !== "snippets"),
		);

		expect(contentModel.snippets).toStrictEqual([]);
	});

	it("Should take the included kinds from the metadata when it lists them", async () => {
		const snapshotPath = createSnapshot({
			metadata: { ...validMetadata, entities: ["contentTypes", "taxonomies", "languages", "collections", "workflows", "spaces"] },
			entities: validEntities,
		});

		const contentModel = await readSnapshotAsync(
			snapshotPath,
			contentModelKinds.filter((kind) => kind !== "snippets"),
		);

		expect(contentModel.snippets).toStrictEqual([]);
		expect(contentModel.types.map((m) => m.codename)).toStrictEqual(["article"]);
	});

	it("Should read only 'formatVersion', 'entities' and 'generatedFromEnvironmentId' from the metadata", async () => {
		const withoutMetadataFields = await readSnapshotAsync(createSnapshot({ metadata: {}, entities: validEntities }));
		const withNewGeneratedAt = await readSnapshotAsync(
			createSnapshot({ metadata: { ...validMetadata, generatedAt: "2030-01-01T00:00:00.000Z" }, entities: validEntities }),
		);
		const withValidMetadata = await readSnapshotAsync(createSnapshot({ metadata: validMetadata, entities: validEntities }));

		expect(withoutMetadataFields.environment.id).toBe("");
		expect(withNewGeneratedAt).toStrictEqual(withValidMetadata);
	});

	it("Should accept '\\r\\n' line endings", async () => {
		const toCrlfJson = (value: unknown): string => `${JSON.stringify(value, undefined, 2).replaceAll("\n", "\r\n")}\r\n`;
		const snapshotPath = createSnapshot({
			files: {
				"metadata.json": toCrlfJson(validMetadata),
				...Object.fromEntries(Object.entries(validEntities).map(([fileName, entities]) => [fileName, toCrlfJson(entities)])),
			},
		});

		const contentModel = await readSnapshotAsync(snapshotPath);

		expect(contentModel.types.map((m) => m.codename)).toStrictEqual(["article"]);
	});
});

async function getReadErrorAsync(
	snapshotPath: string,
	requiredKinds: readonly ContentModelKind[] = contentModelKinds,
): Promise<ModelGeneratorError> {
	const error = await readSnapshotAsync(snapshotPath, requiredKinds).then(
		() => undefined,
		(error: unknown) => error,
	);

	if (!(error instanceof ModelGeneratorError)) {
		throw new Error(`Expected a ModelGeneratorError, got '${String(error)}'`);
	}

	expect(error.reason).toBe("invalidSnapshot");
	return error;
}

describe("Snapshot - errors", () => {
	it("Should fail when the folder has no 'metadata.json'", async () => {
		const error = await getReadErrorAsync(createSnapshot({ entities: validEntities }));

		expect(error.message).toContain("has no 'metadata.json'");
		expect(error.message).toContain("data-ops sync snapshot");
	});

	it("Should fail when the folder doesn't exist", async () => {
		const error = await getReadErrorAsync(join(tmpdir(), "missing-snapshot-folder"));

		expect(error.message).toContain("isn't a snapshot");
	});

	it("Should fail on metadata with a 'formatVersion' that isn't a string", async () => {
		const error = await getReadErrorAsync(
			createSnapshot({ metadata: { ...validMetadata, formatVersion: 1 }, entities: validEntities }),
		);

		expect(error.message).toContain("metadata.json' isn't valid");
	});

	it.each(["environment-id", "*/ export const injected = true; /*"])(
		"Should fail on a 'generatedFromEnvironmentId' that isn't a GUID: '%s'",
		async (generatedFromEnvironmentId) => {
			const error = await getReadErrorAsync(
				createSnapshot({ metadata: { ...validMetadata, generatedFromEnvironmentId }, entities: validEntities }),
			);

			expect(error.message).toContain("metadata.json' isn't valid");
			expect(error.message).toContain("generatedFromEnvironmentId");
		},
	);

	it.each([
		["2.0", "Update the generator"],
		["0.9", "reads format 1.x"],
	])("Should fail on unsupported format version '%s'", async (formatVersion, expectedMessage) => {
		const error = await getReadErrorAsync(createSnapshot({ metadata: { ...validMetadata, formatVersion }, entities: validEntities }));

		expect(error.message).toContain(expectedMessage);
		expect(error.details.formatVersion).toBe(formatVersion);
	});

	it.each(["1", "1.0.0", "v1.0", ""])("Should fail on invalid format version '%s'", async (formatVersion) => {
		const error = await getReadErrorAsync(createSnapshot({ metadata: { ...validMetadata, formatVersion }, entities: validEntities }));

		expect(error.message).toContain("invalid 'formatVersion'");
	});

	it("Should fail when the snapshot doesn't include kinds the generator needs, naming their files and '--entities'", async () => {
		const { "taxonomyGroups.json": _taxonomies, "workflows.json": _workflows, ...entities } = validEntities;

		const error = await getReadErrorAsync(createSnapshot({ metadata: validMetadata, entities }));

		expect(error.message).toContain("doesn't include 'taxonomyGroups.json', 'workflows.json'");
		expect(error.message).toContain("--entities contentTypes contentTypeSnippets taxonomies languages collections workflows");
		expect(error.details.missingFiles).toStrictEqual(["taxonomyGroups.json", "workflows.json"]);
		expect(error.details.missingEntities).toStrictEqual(["taxonomies", "workflows"]);
	});

	it("Should fail when the metadata doesn't list a kind the generator needs, even if its file exists", async () => {
		const error = await getReadErrorAsync(
			createSnapshot({
				metadata: { ...validMetadata, entities: ["contentTypes", "contentTypeSnippets", "taxonomies", "languages", "collections"] },
				entities: validEntities,
			}),
		);

		expect(error.details.missingFiles).toStrictEqual(["workflows.json"]);
	});

	it("Should fail when the metadata lists a kind whose file is missing", async () => {
		const { "workflows.json": _, ...entities } = validEntities;

		const error = await getReadErrorAsync(
			createSnapshot({
				metadata: {
					...validMetadata,
					entities: ["contentTypes", "contentTypeSnippets", "taxonomies", "languages", "collections", "workflows"],
				},
				entities,
			}),
		);

		expect(error.message).toContain("lists 'workflows', but the snapshot has no 'workflows.json'");
	});

	it("Should fail on a file that isn't valid JSON", async () => {
		const snapshotPath = createSnapshot({ metadata: validMetadata, entities: validEntities, files: { "contentTypes.json": "[" } });

		const error = await getReadErrorAsync(snapshotPath);

		expect(error.message).toContain("isn't valid JSON");
		expect(error.details).toStrictEqual({ filePath: join(snapshotPath, "contentTypes.json") });
	});

	it("Should fail on a snippet element without a snippet codename", async () => {
		const error = await getReadErrorAsync(
			createValidSnapshot({
				entities: { "contentTypes.json": [type("article", [{ type: "snippet", codename: "metadata", snippet: {} }])] },
			}),
		);

		expect(error.message).toContain("'snippet.codename'");
	});

	it("Should make generation fail when a type uses a snippet the snapshot doesn't hold", async () => {
		const contentModel = await readSnapshotAsync(
			createValidSnapshot({
				entities: {
					"contentTypes.json": [type("article", [{ type: "snippet", codename: "seo", snippet: { codename: "seo" } }])],
				},
			}),
		);
		const article = contentModel.types[0];

		expect(() =>
			getFlattenedElements({
				elements: article?.elements ?? [],
				snippets: contentModel.snippets,
				taxonomies: contentModel.taxonomies,
				types: contentModel.types,
			}),
		).toThrow(expect.objectContaining({ reason: "entityNotFound", message: "Could not find snippet with codename 'seo'" }));
	});

	it("Should fail on an element without a codename", async () => {
		const error = await getReadErrorAsync(
			createValidSnapshot({ entities: { "contentTypes.json": [type("article", [{ type: "text", name: "Title" }])] } }),
		);

		expect(error.message).toContain("'type' and 'codename'");
	});
});
