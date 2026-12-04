import * as fs from "node:fs";
import path, { dirname } from "node:path";
import { colorize } from "@kontent-ai/core-sdk/devkit";
import type { EnvironmentModels } from "@kontent-ai/management-sdk";
import { coreConfig } from "../config.js";
import { getEnvironmentInfoComment } from "../core/comment.utils.js";
import type { GeneratedFile, GeneratedSet, ModuleFileExtension, PackageInfo } from "../core/core.models.js";
import { toOutputDirPath } from "../core/core.utils.js";
import { type BarrelExportKind, getImporter } from "../core/importer.js";
import { type FormatOptions, formatCodeAsync } from "../format/formatter.js";

export function getFileManager(config: {
	readonly moduleFileExtension: ModuleFileExtension;
	readonly disableComments: boolean;
	readonly outputDir?: string;
	readonly formatOptions?: FormatOptions;
	readonly environmentInfo: Readonly<EnvironmentModels.EnvironmentInformationModel>;
	readonly addTimestamp: boolean;
	readonly packageInfo: PackageInfo;
	/**
	 * Use `type` when every generated file is type-only, so the barrel export adds no runtime imports. Defaults to `value`.
	 */
	readonly barrelExportKind?: BarrelExportKind;
}) {
	const fixedOutputDir = toOutputDirPath(config.outputDir);
	const importer = getImporter(config.moduleFileExtension);

	const createFileOnFs = (text: string, filePath: string): void => {
		const fullFilePath = path.resolve(fixedOutputDir, filePath);
		const fileContent = removeFirstEmptyLine(
			`${getEnvironmentInfoComment({
				environmentInfo: config.environmentInfo,
				timestampDate: config.addTimestamp ? new Date() : undefined,
				disableComments: config.disableComments,
				packageInfo: config.packageInfo,
			})}\n\n${text}`,
		);

		ensureDirectoryExistence(fullFilePath);
		fs.writeFileSync(fullFilePath, fileContent, {});
		console.log(`Created '${colorize("yellow", fullFilePath)}'`);
	};

	const getFormattedCodeAsync = async (code: string, filePath: string): Promise<string> => {
		try {
			if (filePath.endsWith(".ts")) {
				return await formatCodeAsync(code, "typescript", config.formatOptions);
			}
			if (filePath.endsWith(".json")) {
				return await formatCodeAsync(code, "json", config.formatOptions);
			}
			return code;
		} catch {
			console.log(`Failed to format file '${colorize("red", filePath)}'. Skipping code formatting.`);
			return code;
		}
	};

	const removeFirstEmptyLine = (code: string): string => {
		if (code.startsWith("\n")) {
			return code.substring(1);
		}
		return code;
	};

	const ensureDirectoryExistence = (filePath: string): void => {
		const resolvedDirname = dirname(filePath);
		if (fs.existsSync(resolvedDirname)) {
			return;
		}
		ensureDirectoryExistence(resolvedDirname);
		fs.mkdirSync(resolvedDirname);
	};

	const createFiles = (files: readonly GeneratedFile[]): void => {
		for (const file of files) {
			createFileOnFs(file.text, file.filename);
		}
	};

	const getSetFolder = (set: GeneratedSet): string => {
		return set.folderName ? `${set.folderName}/` : "";
	};

	const getSetFiles = (set: GeneratedSet): readonly GeneratedFile[] => {
		const setFolder = getSetFolder(set);
		const setFiles: readonly GeneratedFile[] = set.files.map<GeneratedFile>((file) => {
			return {
				filename: `${setFolder}${file.filename}`,
				text: file.text,
			};
		});

		return setFiles;
	};

	const getSetsBarrelExportFiles = (sets: readonly GeneratedSet[]): GeneratedFile => {
		return {
			filename: coreConfig.barrelExportFilename,
			text: importer.getBarrelExportCode(
				sets.flatMap((set) => {
					return set.files.map((file) => importer.getGeneratedFilename(`./${getSetFolder(set)}${file.filename}`));
				}),
				config.barrelExportKind,
			),
		};
	};

	return {
		getSetFilesAsync: async (sets: readonly GeneratedSet[]): Promise<readonly GeneratedFile[]> => {
			return await Promise.all(
				[...sets.flatMap((set) => getSetFiles(set)), getSetsBarrelExportFiles(sets)].map<Promise<GeneratedFile>>(async (file) => {
					const generatedFilename = importer.getGeneratedFilename(file.filename);
					return {
						filename: generatedFilename,
						text: await getFormattedCodeAsync(file.text, generatedFilename),
					};
				}),
			);
		},
		createFiles,
	};
}
