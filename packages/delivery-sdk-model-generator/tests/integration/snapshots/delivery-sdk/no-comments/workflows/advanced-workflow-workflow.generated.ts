import type { TypedClientSchema } from "../system/main.system.generated.js";
import type { WorkflowCodenames } from "../system/workflows.generated.js";

export type AdvancedWorkflowWorkflowCodename = keyof Pick<Record<WorkflowCodenames, null>, "advanced_workflow">;

export type AdvancedWorkflowWorkflowStepCodenames = TypedClientSchema["workflows"]["advanced_workflow"][number];
