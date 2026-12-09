import {
	commandOptions,
	contentModelSourceOptions,
	defineCommand,
	type ExhaustiveConfig,
	parseContentModelSource,
} from "@kontent-ai/model-generator-shared";
import { deliveryConfig } from "../config.js";
import { type GenerateDeliveryModelsConfig, generateDeliveryModelsAsync } from "../generators/delivery-func.js";

export const deliveryCommand = defineCommand({
	description: `Generates models for '${deliveryConfig.npmPackageName}' library`,
	examples: [
		`kontent-generate-delivery --${commandOptions.snapshotPath.name}=./snapshot`,
		`kontent-generate-delivery --${commandOptions.environmentId.name}=x --${commandOptions.managementApiKey.name}=x`,
	],
	options: [
		...contentModelSourceOptions,
		commandOptions.addTimestamp,
		commandOptions.moduleFileExtension,
		commandOptions.outputDir,
		commandOptions.disableComments,
	],
	action: async (args) => {
		await generateDeliveryModelsAsync({
			...parseContentModelSource(args),
			createFiles: true,
			addTimestamp: args.addTimestamp,
			moduleFileExtension: args.moduleFileExtension,
			outputDir: args.outputDir,
			disableComments: args.disableComments,
			formatOptions: undefined,
			fileResolvers: undefined,
			nameResolvers: undefined,
		} satisfies ExhaustiveConfig<GenerateDeliveryModelsConfig>);
	},
});
