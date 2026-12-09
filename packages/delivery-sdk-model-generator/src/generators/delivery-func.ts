import { colorize } from "@kontent-ai/core-sdk/devkit";
import type { EnvironmentModels } from "@kontent-ai/management-sdk";
import {
	type ContentModelSource,
	type CreateFilesConfig,
	contentModelKinds,
	type FormatOptions,
	type GeneratedFile,
	type GeneratedSet,
	getContentModelAsync,
	getFileManager,
	type ModuleFileExtension,
} from "@kontent-ai/model-generator-shared";
import { deliveryConfig } from "../config.js";
import { sdkInfo } from "../sdk-info.js";
import { type DeliveryFileResolvers, type DeliveryNameResolvers, deliveryGenerator } from "./delivery.generator.js";

export type GenerateDeliveryModelsConfig = {
	readonly addTimestamp: boolean;
	readonly moduleFileExtension: ModuleFileExtension;

	readonly formatOptions?: FormatOptions;

	readonly fileResolvers?: DeliveryFileResolvers;
	readonly nameResolvers?: DeliveryNameResolvers;
	readonly disableComments?: boolean;
} & ContentModelSource &
	CreateFilesConfig;

export async function generateDeliveryModelsAsync(config: GenerateDeliveryModelsConfig): Promise<readonly GeneratedFile[]> {
	console.log(colorize("green", "Model generator started \n"));
	console.log(`Generating '${colorize("yellow", deliveryConfig.npmPackageName)}' models\n`);

	const { environmentInfo, files } = await getFilesAsync(config);

	const fileManager = getFileManager({
		...config,
		packageInfo: sdkInfo,
		disableComments: config.disableComments ?? false,
		environmentInfo,
		// generated delivery models are type-only, so re-export them without runtime imports
		barrelExportKind: "type",
	});

	const setFiles = await fileManager.getSetFilesAsync(files);

	if (config.createFiles) {
		fileManager.createFiles(setFiles);
	}

	console.log(colorize("green", "\nCompleted"));

	return setFiles;
}

async function getFilesAsync(config: GenerateDeliveryModelsConfig): Promise<{
	readonly files: readonly GeneratedSet[];
	readonly environmentInfo: Readonly<EnvironmentModels.EnvironmentInformationModel>;
}> {
	const contentModel = await getContentModelAsync({ source: config, packageInfo: sdkInfo, requiredKinds: contentModelKinds });

	const generator = deliveryGenerator({
		moduleFileExtension: config.moduleFileExtension,
		disableComments: config.disableComments ?? false,
		environmentData: contentModel,
		fileResolvers: config.fileResolvers,
		nameResolvers: config.nameResolvers,
	});

	return {
		files: [...generator.getTypeFiles(), generator.getSystemFiles()],
		environmentInfo: contentModel.environment,
	};
}
