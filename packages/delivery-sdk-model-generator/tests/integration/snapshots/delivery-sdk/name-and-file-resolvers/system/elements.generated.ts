import type { TypedClientSchema } from "./main.system.generated.js";

/*
 * Type representing all element codenames
 */
export type ElementCodenames =
	| {
			[TCodename in keyof TypedClientSchema["contentTypes"]]: keyof TypedClientSchema["contentTypes"][TCodename];
	  }[keyof TypedClientSchema["contentTypes"]]
	| {
			[TCodename in keyof TypedClientSchema["snippets"]]: keyof TypedClientSchema["snippets"][TCodename];
	  }[keyof TypedClientSchema["snippets"]];
