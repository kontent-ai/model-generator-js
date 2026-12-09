import { colorize } from "@kontent-ai/core-sdk/devkit";
import { ModelGeneratorError } from "../core/model-generator.error.js";
import type { ContentModelSource } from "../fetch/content-model.models.js";
import type { CommandOptionNames, ExhaustiveConfig } from "./cli.models.js";

export type ContentModelSourceArgs = {
	readonly snapshotPath: string | undefined;
	readonly environmentId: string | undefined;
	readonly managementApiKey: string | undefined;
	readonly managementBaseUrl: string | undefined;
};

type LiveSourceArgs = Omit<ContentModelSourceArgs, "snapshotPath">;

/**
 * Turns the values of `contentModelSourceOptions` into a content model source: a snapshot when `snapshotPath` is set, the
 * Management API otherwise. Mixing the two is an error, so the source a run uses is never ambiguous.
 */
export function parseContentModelSource(args: ContentModelSourceArgs): ExhaustiveConfig<ContentModelSource> {
	const snapshotPath = toValue(args.snapshotPath);
	const liveSourceArgs: LiveSourceArgs = {
		environmentId: toValue(args.environmentId),
		managementApiKey: toValue(args.managementApiKey),
		managementBaseUrl: toValue(args.managementBaseUrl),
	};

	return snapshotPath === undefined ? getLiveSource(liveSourceArgs) : getSnapshotSource(snapshotPath, liveSourceArgs);
}

function getSnapshotSource(snapshotPath: string, liveSourceArgs: LiveSourceArgs): ExhaustiveConfig<ContentModelSource> {
	const conflictingArguments = getArgumentNames(
		[
			["environmentId", liveSourceArgs.environmentId],
			["managementApiKey", liveSourceArgs.managementApiKey],
			["managementBaseUrl", liveSourceArgs.managementBaseUrl],
		],
		{ isSet: true },
	);

	if (conflictingArguments.length) {
		throw new ModelGeneratorError({
			message: `'${colorize("yellow", "snapshotPath")}' can't be combined with ${conflictingArguments.map((name) => `'${colorize("yellow", name)}'`).join(", ")}. The content model comes either from a snapshot or from the Management API.`,
			reason: "invalidConfig",
			details: { conflictingArguments },
		});
	}

	return { snapshotPath, environmentId: undefined, managementApiKey: undefined, managementBaseUrl: undefined };
}

function getLiveSource({ environmentId, managementApiKey, managementBaseUrl }: LiveSourceArgs): ExhaustiveConfig<ContentModelSource> {
	if (environmentId === undefined || managementApiKey === undefined) {
		const missingArguments = getArgumentNames(
			[
				["environmentId", environmentId],
				["managementApiKey", managementApiKey],
			],
			{ isSet: false },
		);

		throw new ModelGeneratorError({
			message: `Missing ${missingArguments.map((name) => `'${colorize("yellow", name)}'`).join(" and ")}. Pass '${colorize("yellow", "environmentId")}' and '${colorize("yellow", "managementApiKey")}' to fetch the content model from the Management API, or '${colorize("yellow", "snapshotPath")}' to read it from a snapshot.`,
			reason: "missingArgument",
			details: { missingArguments },
		});
	}

	return { snapshotPath: undefined, environmentId, managementApiKey, managementBaseUrl };
}

function getArgumentNames(
	args: readonly (readonly [CommandOptionNames, string | undefined])[],
	{ isSet }: { readonly isSet: boolean },
): readonly CommandOptionNames[] {
	return args.filter(([, value]) => (value !== undefined) === isSet).map(([name]) => name);
}

function toValue(rawValue: string | undefined): string | undefined {
	return rawValue === undefined || rawValue === "" ? undefined : rawValue;
}
