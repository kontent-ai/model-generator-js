import type { TypedClientSchema } from "../system/main.system.generated.js";
import type { WorkflowCodenames } from "../system/workflows.generated.js";

export type DefaultWorkflowCodename = keyof Pick<Record<WorkflowCodenames, null>, "default">;

export type DefaultWorkflowStepCodenames = TypedClientSchema["workflows"]["default"][number];
