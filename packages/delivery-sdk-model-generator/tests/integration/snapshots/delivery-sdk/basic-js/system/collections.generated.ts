import type { CollectionCodenameOf } from "@kontent-ai/delivery-sdk";
import type { TypedClientSchema } from "./main.system.generated.js";

/*
 * Type representing all collection codenames
 */
export type CollectionCodenames = CollectionCodenameOf<TypedClientSchema>;
