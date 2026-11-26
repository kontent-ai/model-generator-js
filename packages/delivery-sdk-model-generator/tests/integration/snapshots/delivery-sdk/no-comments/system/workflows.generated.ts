import type { WorkflowCodenameOf, WorkflowStepCodenameOf } from "@kontent-ai/delivery-sdk";
import type { TypedClientSchema } from "./main.system.generated.js";

export type WorkflowCodenames = WorkflowCodenameOf<TypedClientSchema>;

export type WorkflowStepCodenames = WorkflowStepCodenameOf<TypedClientSchema>;
