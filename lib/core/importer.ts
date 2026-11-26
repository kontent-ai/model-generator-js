import { parse } from "node:path";
import { coreConfig } from "../config.js";
import type { ModuleFileExtension } from "./core.models.js";
import { getFileNameWithoutExtension, sortAlphabetically } from "./core.utils.js";
import { ModelGeneratorError } from "./model-generator.error.js";

export type BarrelExportKind = "value" | "type";

export function getImporter(moduleFileExtension: ModuleFileExtension) {
	const importExtension = moduleFileExtension === "none" ? "" : `.${moduleFileExtension}`;

	const getFilenameAndExtension = (filename: string): { readonly filenameWithoutExtension: string; readonly extension: string } => {
		const extension = filename.split(".").pop();
		if (!extension) {
			throw new ModelGeneratorError({ message: `File ${filename} has no extension`, reason: "invalidInput", details: { filename } });
		}
		return { filenameWithoutExtension: filename.slice(0, -extension.length - 1), extension };
	};

	const getGeneratedFilename = (filename: string): string => {
		if (filename.toLowerCase() === coreConfig.barrelExportFilename.toLowerCase()) {
			// do not add .generated to barrel export filename
			return filename;
		}
		const { filenameWithoutExtension, extension } = getFilenameAndExtension(filename);
		return `${filenameWithoutExtension}.generated.${extension}`;
	};

	return {
		getGeneratedFilename,
		importType: (data: { readonly filePathOrPackage: string; readonly importValue: string | readonly string[] }): string => {
			if (!data.importValue.length) {
				return "";
			}

			const isExternalLib = !(data.filePathOrPackage.endsWith(".js") || data.filePathOrPackage.endsWith(".ts"));
			const resolvedFilePath = isExternalLib
				? data.filePathOrPackage
				: `${getFileNameWithoutExtension(getGeneratedFilename(data.filePathOrPackage))}${importExtension}`;
			const importValues = Array.isArray(data.importValue) ? data.importValue : [data.importValue];

			return `import type { ${importValues.join(", ")} } from '${resolvedFilePath}';`;
		},
		/**
		 * `type` re-exports with `export type *`, so a barrel of type-only files adds no runtime imports.
		 */
		getBarrelExportCode(filenames: readonly string[], exportKind: BarrelExportKind = "value"): string {
			if (!filenames.length) {
				return "export {}";
			}
			const exportKeyword = exportKind === "type" ? "export type *" : "export *";
			return sortAlphabetically(filenames, (filename) => filename).reduce<string>((barrelCode, filename) => {
				const path = parse(filename);
				return `${barrelCode} ${exportKeyword} from '${path.dir}/${path.name}${importExtension}';`;
			}, "");
		},
	};
}
