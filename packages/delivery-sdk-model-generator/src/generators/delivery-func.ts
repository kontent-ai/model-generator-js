import { colorize } from "@kontent-ai/core-sdk/devkit";
import type { EnvironmentModels } from "@kontent-ai/management-sdk";
import {
	type CreateFilesConfig,
	type FormatOptions,
	type GeneratedFile,
	type GeneratedSet,
	getFileManager,
	getManagementKontentFetcher,
	type ModuleFileExtension,
} from "@kontent-ai/model-generator-shared";
import { deliveryConfig } from "../config.js";
import { sdkInfo } from "../sdk-info.js";
import { type DeliveryFileResolvers, type DeliveryNameResolvers, deliveryGenerator } from "./delivery.generator.js";

export type GenerateDeliveryModelsConfig = {
	readonly environmentId: string;
	readonly addTimestamp: boolean;
	readonly managementApiKey: string;
	readonly moduleFileExtension: ModuleFileExtension;

	readonly managementBaseUrl?: string;
	readonly formatOptions?: FormatOptions;

	readonly fileResolvers?: DeliveryFileResolvers;
	readonly nameResolvers?: DeliveryNameResolvers;
	readonly disableComments?: boolean;
} & CreateFilesConfig;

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
	const kontentFetcher = getManagementKontentFetcher({
		packageInfo: sdkInfo,
		environmentId: config.environmentId,
		managementApiKey: config.managementApiKey,
		baseUrl: config.managementBaseUrl,
	});

	const environmentInfo = await kontentFetcher.getEnvironmentInfoAsync();

	const [taxonomies, types, snippets, languages, collections, workflows] = await Promise.all([
		kontentFetcher.getTaxonomiesAsync(),
		kontentFetcher.getTypesAsync(),
		kontentFetcher.getSnippetsAsync(),
		kontentFetcher.getLanguagesAsync(),
		kontentFetcher.getCollectionsAsync(),
		kontentFetcher.getWorkflowsAsync(),
	]);

	const generator = deliveryGenerator({
		moduleFileExtension: config.moduleFileExtension,
		disableComments: config.disableComments ?? false,
		environmentData: {
			environment: environmentInfo,
			types,
			snippets,
			taxonomies,
			languages,
			collections,
			workflows,
		},
		fileResolvers: config.fileResolvers,
		nameResolvers: config.nameResolvers,
	});

	return {
		files: [...generator.getTypeFiles(), generator.getSystemFiles()],
		environmentInfo,
	};
}
