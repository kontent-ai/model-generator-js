import { afterAll, describe, expect, it } from "vitest";
import type { GeneratedFile } from "../core/core.models.js";
import type { ContentModelSource } from "../fetch/content-model.models.js";
import { createSnapshotWithScheduledSteps, snapshotFixturePath } from "./fixtures.js";
import { startManagementApiServerAsync } from "./management-api-server.js";

/**
 * Comment lines a snapshot can't give, as it has no ids. (The file header, which a snapshot also gives without the
 * project's and environment's names, is added only when files are written.)
 */
const linesMissingFromSnapshot = /^\s*\* (Id|External Id): .*\n/gm;

/**
 * Generates models of one environment from the Management API (its recorded responses, served over HTTP) and from its
 * snapshot, and checks that they differ only where a snapshot holds less:
 * - comments have no `Id` and `External Id` lines;
 * - a snapshot written by data-ops 2.8.2 has no scheduled workflow step, so it's missing from the models.
 */
export function runSnapshotParityTests(config: {
	readonly name: string;
	readonly generateAsync: (source: ContentModelSource) => Promise<readonly GeneratedFile[]>;
}): void {
	describe(`Snapshot parity - ${config.name}`, async () => {
		const server = await startManagementApiServerAsync();
		const snapshotWithScheduledSteps = createSnapshotWithScheduledSteps();

		afterAll(async () => {
			snapshotWithScheduledSteps.remove();
			await server.closeAsync();
		});

		const liveFiles = await config.generateAsync({
			environmentId: server.environmentId,
			managementApiKey: "api-key",
			managementBaseUrl: server.baseUrl,
		});
		const snapshotFiles = await config.generateAsync({ snapshotPath: snapshotWithScheduledSteps.path });
		const dataOpsSnapshotFiles = await config.generateAsync({ snapshotPath: snapshotFixturePath });

		const containsScheduledStep = (text: string): boolean =>
			snapshotWithScheduledSteps.scheduledStepCodenames.some((codename) => text.includes(`"${codename}"`));

		it("Should generate the same files from the Management API and from a snapshot", () => {
			expect(getFilenames(snapshotFiles)).toStrictEqual(getFilenames(liveFiles));
			expect(getFilenames(dataOpsSnapshotFiles)).toStrictEqual(getFilenames(liveFiles));
		});

		for (const liveFile of liveFiles) {
			it(`File '${liveFile.filename}' should match, apart from ids`, () => {
				const snapshotFile = getFile(snapshotFiles, liveFile.filename);

				expect(snapshotFile.text.replaceAll(linesMissingFromSnapshot, "")).toBe(
					liveFile.text.replaceAll(linesMissingFromSnapshot, ""),
				);
			});
		}

		it("Should leave ids and external ids out of comments from a snapshot", () => {
			for (const file of snapshotFiles) {
				expect(file.text).not.toMatch(/^\s*\* (Id|External Id): /m);
			}
		});

		it("Should leave the scheduled step out when the snapshot has none, as data-ops 2.8.2 writes it", () => {
			for (const file of dataOpsSnapshotFiles) {
				const fileWithScheduledStep = getFile(snapshotFiles, file.filename);

				if (containsScheduledStep(fileWithScheduledStep.text)) {
					expect(containsScheduledStep(file.text)).toBe(false);
				} else {
					expect(file.text).toBe(fileWithScheduledStep.text);
				}
			}
		});
	});
}

function getFilenames(files: readonly GeneratedFile[]): readonly string[] {
	return files.map((file) => file.filename).toSorted();
}

function getFile(files: readonly GeneratedFile[], filename: string): GeneratedFile {
	const file = files.find((m) => m.filename === filename);

	if (!file) {
		throw new Error(`Missing file '${filename}'`);
	}

	return file;
}
