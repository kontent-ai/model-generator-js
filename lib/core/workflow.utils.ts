import type { WorkflowModels } from "@kontent-ai/management-sdk";

type Workflow = Readonly<WorkflowModels.Workflow>;

/**
 * A workflow read from a snapshot written by data-ops 2.8.2 or older has no scheduled step, though the SDK's type says it
 * always has one.
 */
type WorkflowWithOptionalScheduledStep = Omit<Workflow, "scheduledStep"> & {
	readonly scheduledStep?: Workflow["scheduledStep"];
};

export type WorkflowStep = Workflow["steps"][number] | Workflow["scheduledStep"] | Workflow["publishedStep"] | Workflow["archivedStep"];

/**
 * Returns all steps of a workflow, including the scheduled, published and archived steps.
 * The order reflects the order in which the steps appear in the Kontent.ai UI.
 */
export function getWorkflowSteps(workflow: WorkflowWithOptionalScheduledStep): readonly WorkflowStep[] {
	return [...workflow.steps, ...(workflow.scheduledStep ? [workflow.scheduledStep] : []), workflow.publishedStep, workflow.archivedStep];
}

export function getAllWorkflowSteps(workflows: readonly Workflow[]): readonly WorkflowStep[] {
	return workflows.flatMap(getWorkflowSteps);
}
