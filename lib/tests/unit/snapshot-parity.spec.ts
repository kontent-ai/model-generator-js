import type { ContentTypeElements, TaxonomyModels } from "@kontent-ai/management-sdk";
import { match, P } from "ts-pattern";
import { afterAll, describe, expect, it } from "vitest";
import { findByReference } from "../../core/reference.utils.js";
import { getWorkflowSteps } from "../../core/workflow.utils.js";
import { getContentModelAsync } from "../../fetch/content-model.js";
import { type ContentModel, contentModelKinds } from "../../fetch/content-model.models.js";
import { createSnapshotWithScheduledSteps, snapshotFixturePath } from "../../testing/fixtures.js";
import { startManagementApiServerAsync } from "../../testing/management-api-server.js";

const packageInfo = { name: "test", version: "0.0.0" } as const;

type TaxonomyProjection = {
	readonly codename: string;
	readonly name: string;
	readonly terms: readonly TaxonomyProjection[];
};

/**
 * What a content model holds apart from ids, with every reference resolved to the referenced entity's codename.
 */
function project(contentModel: ContentModel) {
	const projectElement = (element: Readonly<ContentTypeElements.ContentTypeElementModel>) => ({
		codename: element.codename,
		type: element.type,
		references: match(element)
			.returnType<readonly (string | undefined)[]>()
			.with({ type: "snippet" }, (m) => [findByReference(contentModel.snippets, m.snippet)?.codename])
			.with({ type: "taxonomy" }, (m) => [findByReference(contentModel.taxonomies, m.taxonomy_group)?.codename])
			.with({ type: P.union("modular_content", "subpages", "rich_text") }, (m) =>
				(m.allowed_content_types ?? []).map((reference) => findByReference(contentModel.types, reference)?.codename),
			)
			.otherwise(() => []),
	});
	const projectTaxonomy = (taxonomy: Readonly<TaxonomyModels.Taxonomy>): TaxonomyProjection => ({
		codename: taxonomy.codename,
		name: taxonomy.name,
		terms: taxonomy.terms.map(projectTaxonomy),
	});

	return {
		environmentId: contentModel.environment.id,
		types: contentModel.types.map((m) => ({ codename: m.codename, name: m.name, elements: m.elements.map(projectElement) })),
		snippets: contentModel.snippets.map((m) => ({ codename: m.codename, name: m.name, elements: m.elements.map(projectElement) })),
		taxonomies: contentModel.taxonomies.map(projectTaxonomy),
		languages: contentModel.languages.map((m) => ({
			codename: m.codename,
			name: m.name,
			isActive: m.isActive,
			isDefault: m.isDefault,
		})),
		collections: contentModel.collections.map((m) => ({ codename: m.codename, name: m.name })),
		workflows: contentModel.workflows.map((m) => ({
			codename: m.codename,
			name: m.name,
			steps: getWorkflowSteps(m).map((step) => step.codename),
		})),
	};
}

describe("Snapshot - parity with the Management API", async () => {
	const server = await startManagementApiServerAsync();
	const snapshotWithScheduledSteps = createSnapshotWithScheduledSteps();

	afterAll(async () => {
		snapshotWithScheduledSteps.remove();
		await server.closeAsync();
	});

	const fromApi = await getContentModelAsync({
		source: { environmentId: server.environmentId, managementApiKey: "api-key", managementBaseUrl: server.baseUrl },
		packageInfo,
		requiredKinds: contentModelKinds,
	});
	const fromSnapshot = await getContentModelAsync({
		source: { snapshotPath: snapshotWithScheduledSteps.path },
		packageInfo,
		requiredKinds: contentModelKinds,
	});
	const fromDataOpsSnapshot = await getContentModelAsync({
		source: { snapshotPath: snapshotFixturePath },
		packageInfo,
		requiredKinds: contentModelKinds,
	});

	it("Should read the same entities, elements and references from a snapshot as from the Management API", () => {
		const projected = project(fromApi);

		expect(projected.types.length).toBeGreaterThan(0);
		expect(JSON.stringify(projected)).not.toContain("null");
		expect(project(fromSnapshot)).toStrictEqual(projected);
	});

	it("Should resolve every reference of the Management API model", () => {
		const references = [...project(fromApi).types, ...project(fromApi).snippets].flatMap((m) =>
			m.elements.flatMap((element) => element.references),
		);

		expect(references.length).toBeGreaterThan(0);
		expect(references).not.toContain(undefined);
	});

	it("Should have no ids in a model read from a snapshot", () => {
		expect([...fromSnapshot.types, ...fromSnapshot.snippets, ...fromSnapshot.taxonomies].map((m) => m.id)).toStrictEqual(
			[...fromSnapshot.types, ...fromSnapshot.snippets, ...fromSnapshot.taxonomies].map(() => ""),
		);
		expect([...fromSnapshot.types, ...fromSnapshot.snippets].flatMap((m) => m.elements.map((element) => element.id))).not.toContain(
			expect.any(String),
		);
		expect([fromSnapshot.environment.name, fromSnapshot.environment.environment]).toStrictEqual(["", ""]);
	});

	it("Should have no scheduled step in a snapshot written by data-ops 2.8.2", () => {
		expect(project(fromDataOpsSnapshot).workflows).toStrictEqual(
			project(fromApi).workflows.map((workflow) => ({
				...workflow,
				steps: workflow.steps.filter((step) => !snapshotWithScheduledSteps.scheduledStepCodenames.includes(step)),
			})),
		);
	});
});
