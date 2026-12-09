import {
	commandOptions,
	contentModelSourceOptions,
	defineCommand,
	type ExhaustiveConfig,
	parseContentModelSource,
} from "@kontent-ai/model-generator-shared";
import { syncConfig } from "../config.js";
import { type GenerateSyncModelsConfig, generateSyncModelsAsync } from "../generators/sync-func.js";

export const syncCommand = defineCommand({
	description: `Generates models for '${syncConfig.npmPackageName}' library`,
	examples: [
		`kontent-generate-sync --${commandOptions.snapshotPath.name}=./snapshot`,
		`kontent-generate-sync --${commandOptions.environmentId.name}=x --${commandOptions.managementApiKey.name}=x`,
	],
	options: [
		...contentModelSourceOptions,
		commandOptions.addTimestamp,
		commandOptions.moduleFileExtension,
		commandOptions.outputDir,
		commandOptions.disableComments,
	],
	action: async (args) => {
		await generateSyncModelsAsync({
			...parseContentModelSource(args),
			createFiles: true,
			addTimestamp: args.addTimestamp,
			moduleFileExtension: args.moduleFileExtension,
			outputDir: args.outputDir,
			disableComments: args.disableComments,
			formatOptions: undefined,
		} satisfies ExhaustiveConfig<GenerateSyncModelsConfig>);
	},
});
