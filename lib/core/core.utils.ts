import { ModelGeneratorError, type ModelGeneratorErrorData } from "./model-generator.error.js";

export function uniqueFilter<T extends string>(value: T, index: number, self: readonly T[]): boolean {
	return self.indexOf(value) === index;
}

export const isNotUndefined = <T>(item: T | undefined): item is T => item !== undefined;

export function getFileNameWithoutExtension(filePath: string): string {
	if (!filePath.includes(".")) {
		return filePath;
	}
	return filePath.substring(0, filePath.lastIndexOf("."));
}

export function sortAlphabetically<T>(arrayToSort: readonly T[], propertySelector: (item: T) => string): readonly T[] {
	return arrayToSort.toSorted((a, b) => propertySelector(a).toLowerCase().localeCompare(propertySelector(b).toLowerCase()));
}

/**
 * Sorts entities by codename with an ordinal comparison (by UTF-16 code unit), independent of locale.
 * Both content model sources sort this way, so a live fetch and a snapshot give the same order.
 */
export function sortByCodename<T extends { readonly codename: string }>(entities: readonly T[]): readonly T[] {
	return entities.toSorted((a, b) => compareOrdinal(a.codename, b.codename));
}

function compareOrdinal(a: string, b: string): number {
	if (a === b) {
		return 0;
	}
	return a < b ? -1 : 1;
}

export function getStringOrUndefinedAsPropertyValue(text: string | undefined): string {
	return text ? `'${text}'` : "undefined";
}

export function toSafePropertyValue(value: string): string {
	return value.replace(/'/g, "");
}

export function toOutputDirPath(outputDir: string | undefined): string {
	return outputDir ? `${outputDir}/`.replaceAll("//", "/") : "./";
}

export function singleItemToArray<T>(item: T | undefined): readonly T[] {
	return item ? [item] : [];
}

export function findRequired<T>(
	array: readonly T[],
	predicate: (item: T, index: number) => boolean,
	notFoundError: Omit<ModelGeneratorErrorData, "reason"> & { readonly reason?: ModelGeneratorErrorData["reason"] },
): T {
	const item = array.find(predicate);

	if (item) {
		return item;
	}

	throw new ModelGeneratorError({ reason: "entityNotFound", ...notFoundError });
}
