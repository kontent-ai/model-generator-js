import type { TaxonomyCodenameOf } from "@kontent-ai/delivery-sdk";
import type { TypedClientSchema } from "./main.system.generated.js";

/*
 * Type representing all taxonomy codenames
 */
export type TaxonomyCodenames = TaxonomyCodenameOf<TypedClientSchema>;
