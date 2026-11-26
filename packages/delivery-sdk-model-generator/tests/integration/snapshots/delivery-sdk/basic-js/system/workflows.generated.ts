import type { WorkflowCodenameOf, WorkflowStepCodenameOf } from "@kontent-ai/delivery-sdk";
import type { TypedClientSchema } from "./main.system.generated.js";

/*
 * Type representing all workflow codenames
 */
export type WorkflowCodenames = WorkflowCodenameOf<TypedClientSchema>;

/*
 * Type representing all workflow step codenames
 */
export type WorkflowStepCodenames = WorkflowStepCodenameOf<TypedClientSchema>;
