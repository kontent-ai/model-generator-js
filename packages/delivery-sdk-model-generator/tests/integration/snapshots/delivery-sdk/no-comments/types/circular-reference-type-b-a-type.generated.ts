import type { ContentItemOf, Elements } from "@kontent-ai/delivery-sdk";
import type { TypedClientSchema } from "../system/main.system.generated.js";
import type { TypeCodenames } from "../system/types.generated.js";
import type { CircularReferenceTypeABItem } from "../types/circular-reference-type-a-b-type.generated.js";

export type CircularReferenceTypeBACodename = keyof Pick<Record<TypeCodenames, null>, "circular_reference_type_b____a">;

export type CircularReferenceTypeBAItem = ContentItemOf<
	TypedClientSchema,
	CircularReferenceTypeBACodename,
	{
		readonly items: Elements.LinkedItems<CircularReferenceTypeABItem>;
	}
>;

export type CircularReferenceTypeBAElementCodenames = keyof TypedClientSchema["contentTypes"]["circular_reference_type_b____a"];
