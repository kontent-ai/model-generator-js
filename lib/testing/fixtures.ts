import { cpSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import * as z from "@zod/mini";

/**
 * Recorded Management API responses of one environment: one file per entity, as the API returns it, and the environment's
 * information in `environment.json`. `startManagementApiServerAsync` serves them, so the live source runs without the API.
 */
export const managementApiFixturePath: string = fileURLToPath(new URL("./management-api", import.meta.url));

/**
 * A snapshot of the same environment, made from the recorded responses with data-ops' own code. Its README says how to
 * refresh both.
 */
export const snapshotFixturePath: string = fileURLToPath(new URL("./snapshot", import.meta.url));

const recordedWorkflowSchema = z.looseObject({
	codename: z.string(),
	scheduled_step: z.looseObject({ name: z.string(), codename: z.string() }),
});

const snapshotWorkflowsSchema = z.array(z.looseObject({ codename: z.string() }));

export type SnapshotWithScheduledSteps = {
	readonly path: string;
	readonly scheduledStepCodenames: readonly string[];
	readonly remove: () => void;
};

/**
 * Copies the snapshot fixture to a temporary folder and adds each workflow's scheduled step from the recorded responses,
 * as a snapshot holds it once data-ops keeps it. data-ops 2.8.2 leaves it out.
 */
export function createSnapshotWithScheduledSteps(): SnapshotWithScheduledSteps {
	const path = mkdtempSync(join(tmpdir(), "snapshot-"));
	cpSync(snapshotFixturePath, path, { recursive: true });

	const workflowsFolderPath = join(managementApiFixturePath, "workflows");
	const recordedWorkflows = readdirSync(workflowsFolderPath)
		.filter((fileName) => fileName.endsWith(".json"))
		.map((fileName) => recordedWorkflowSchema.parse(readJson(join(workflowsFolderPath, fileName))));

	const workflowsFilePath = join(path, "workflows.json");
	const workflows = snapshotWorkflowsSchema.parse(readJson(workflowsFilePath)).map((workflow) => {
		const scheduledStep = recordedWorkflows.find((recorded) => recorded.codename === workflow.codename)?.scheduled_step;
		return scheduledStep ? { ...workflow, scheduled_step: { name: scheduledStep.name, codename: scheduledStep.codename } } : workflow;
	});

	writeFileSync(workflowsFilePath, JSON.stringify(workflows, undefined, 2));

	return {
		path,
		scheduledStepCodenames: recordedWorkflows.map((workflow) => workflow.scheduled_step.codename),
		remove: () => rmSync(path, { recursive: true, force: true }),
	};
}

function readJson(filePath: string): unknown {
	return JSON.parse(readFileSync(filePath, "utf8"));
}
