import { colorize } from "@kontent-ai/core-sdk/devkit";
import type { EnvironmentModels } from "@kontent-ai/management-sdk";
import {
	type ContentModelSource,
	type CreateFilesConfig,
	type FormatOptions,
	type GeneratedFile,
	type GeneratedSet,
	getContentModelAsync,
	getFileManager,
	type ModuleFileExtension,
} from "@kontent-ai/model-generator-shared";
import { sdkInfo } from "../sdk-info.js";
import { getSyncGenerator } from "./sync.generator.js";

export type GenerateSyncModelsConfig = {
	readonly addTimestamp: boolean;
	readonly moduleFileExtension: ModuleFileExtension;

	readonly formatOptions?: FormatOptions;
	readonly disableComments?: boolean;
} & ContentModelSource &
	CreateFilesConfig;

export async function generateSyncModelsAsync(config: GenerateSyncModelsConfig): Promise<readonly GeneratedFile[]> {
	console.log(colorize("green", "Model generator started \n"));
	console.log(`Generating '${colorize("yellow", "sync-sdk")}' models\n`);

	const { syncFiles, environmentInfo } = await getFilesAsync(config);

	const fileManager = getFileManager({
		...config,
		packageInfo: sdkInfo,
		disableComments: config.disableComments ?? false,
		environmentInfo,
	});

	const setFiles = await fileManager.getSetFilesAsync([syncFiles]);

	if (config.createFiles) {
		fileManager.createFiles(setFiles);
	}

	console.log(colorize("green", "\nCompleted"));

	return setFiles;
}

async function getFilesAsync(config: GenerateSyncModelsConfig): Promise<{
	readonly syncFiles: GeneratedSet;
	readonly environmentInfo: Readonly<EnvironmentModels.EnvironmentInformationModel>;
}> {
	const contentModel = await getContentModelAsync({
		source: config,
		packageInfo: sdkInfo,
		// sync models don't use snippets
		requiredKinds: ["types", "taxonomies", "languages", "collections", "workflows"],
	});

	const syncGenerator = getSyncGenerator({
		moduleFileExtension: config.moduleFileExtension,
		disableComments: config.disableComments ?? false,
		environmentData: contentModel,
	});

	return {
		syncFiles: syncGenerator.getSyncFiles(),
		environmentInfo: contentModel.environment,
	};
}
