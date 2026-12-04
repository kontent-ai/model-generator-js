import type { TypedClientSchema } from "../system/main.system.generated.js";
import type { WorkflowCodenames } from "../system/workflows.generated.js";

/*
 * Type representing codename of 'Advanced workflow' workflow
 */
export type AdvancedWorkflowWorkflowCodename = keyof Pick<Record<WorkflowCodenames, null>, "advanced_workflow">;

/*
 * Type representing all workflow step codenames
 */
export type AdvancedWorkflowWorkflowStepCodenames = TypedClientSchema["workflows"]["advanced_workflow"][number];
