import type { TypedClientSchema } from "../system/main.system.generated.js";
import type { WorkflowCodenames } from "../system/workflows.generated.js";

/*
 * Type representing codename of 'Default' workflow
 */
export type DefaultWorkflowCodename = keyof Pick<Record<WorkflowCodenames, null>, "default">;

/*
 * Type representing all workflow step codenames
 */
export type DefaultWorkflowStepCodenames = TypedClientSchema["workflows"]["default"][number];
