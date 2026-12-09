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
import { sdkInfo } from "../sdk-info.js";
import { getMigrationGenerator } from "./migration.generator.js";

export type GenerateMigrationModelsConfig = {
	readonly addTimestamp: boolean;
	readonly moduleFileExtension: ModuleFileExtension;

	readonly formatOptions?: FormatOptions;
	readonly disableComments?: boolean;
} & ContentModelSource &
	CreateFilesConfig;

export async function generateMigrationModelsAsync(config: GenerateMigrationModelsConfig): Promise<readonly GeneratedFile[]> {
	console.log(colorize("green", "Model generator started \n"));
	console.log(`Generating '${colorize("yellow", "migration-toolkit")}' models\n`);

	const { migrationItemFiles, migrationTypeFiles, environmentInfo, environmentFiles } = await getFilesAsync(config);

	const fileManager = getFileManager({
		...config,
		packageInfo: sdkInfo,
		disableComments: config.disableComments ?? false,
		environmentInfo,
	});

	const setFiles = await fileManager.getSetFilesAsync([migrationItemFiles, migrationTypeFiles, environmentFiles]);

	if (config.createFiles) {
		fileManager.createFiles(setFiles);
	}

	console.log(colorize("green", "\nCompleted"));

	return setFiles;
}

async function getFilesAsync(config: GenerateMigrationModelsConfig): Promise<{
	readonly migrationTypeFiles: GeneratedSet;
	readonly migrationItemFiles: GeneratedSet;
	readonly environmentFiles: GeneratedSet;
	readonly environmentInfo: Readonly<EnvironmentModels.EnvironmentInformationModel>;
}> {
	const contentModel = await getContentModelAsync({ source: config, packageInfo: sdkInfo, requiredKinds: contentModelKinds });

	const migrationGenerator = getMigrationGenerator({
		disableComments: config.disableComments ?? false,
		moduleFileExtension: config.moduleFileExtension,
		environmentData: contentModel,
	});

	return {
		migrationTypeFiles: migrationGenerator.getMigrationTypeFiles(),
		migrationItemFiles: migrationGenerator.getMigrationItemFiles(),
		environmentFiles: migrationGenerator.getEnvironmentFiles(),
		environmentInfo: contentModel.environment,
	};
}
