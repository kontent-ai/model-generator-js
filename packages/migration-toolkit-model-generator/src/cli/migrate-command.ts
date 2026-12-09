import {
	commandOptions,
	contentModelSourceOptions,
	defineCommand,
	type ExhaustiveConfig,
	parseContentModelSource,
} from "@kontent-ai/model-generator-shared";
import { migrationConfig } from "../config.js";
import { type GenerateMigrationModelsConfig, generateMigrationModelsAsync } from "../generators/migration-func.js";

export const migrateCommand = defineCommand({
	description: `Generates models for '${migrationConfig.npmPackageName}' library`,
	examples: [
		`kontent-generate-migration --${commandOptions.snapshotPath.name}=./snapshot`,
		`kontent-generate-migration --${commandOptions.environmentId.name}=x --${commandOptions.managementApiKey.name}=x`,
	],
	options: [
		...contentModelSourceOptions,
		commandOptions.addTimestamp,
		commandOptions.moduleFileExtension,
		commandOptions.outputDir,
		commandOptions.disableComments,
	],
	action: async (args) => {
		await generateMigrationModelsAsync({
			...parseContentModelSource(args),
			createFiles: true,
			addTimestamp: args.addTimestamp,
			moduleFileExtension: args.moduleFileExtension,
			outputDir: args.outputDir,
			disableComments: args.disableComments,
			formatOptions: undefined,
		} satisfies ExhaustiveConfig<GenerateMigrationModelsConfig>);
	},
});
