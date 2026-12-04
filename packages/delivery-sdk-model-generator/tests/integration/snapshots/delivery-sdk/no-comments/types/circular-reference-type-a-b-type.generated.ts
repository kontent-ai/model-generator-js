import type { ContentItemOf, Elements } from "@kontent-ai/delivery-sdk";
import type { TypedClientSchema } from "../system/main.system.generated.js";
import type { TypeCodenames } from "../system/types.generated.js";
import type { CircularReferenceTypeBAItem } from "../types/circular-reference-type-b-a-type.generated.js";

export type CircularReferenceTypeABCodename = keyof Pick<Record<TypeCodenames, null>, "circular_reference_type_a_b">;

export type CircularReferenceTypeABItem = ContentItemOf<
	TypedClientSchema,
	CircularReferenceTypeABCodename,
	{
		readonly items: Elements.LinkedItems<CircularReferenceTypeBAItem>;
	}
>;

export type CircularReferenceTypeABElementCodenames = keyof TypedClientSchema["contentTypes"]["circular_reference_type_a_b"];
