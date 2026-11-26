import type { ContentTypeModels, TaxonomyModels } from "@kontent-ai/management-sdk";
import { getImporter, type ModuleFileExtension, resolveCase, sortAlphabetically, wrapComment } from "@kontent-ai/model-generator-shared";
import { match } from "ts-pattern";
import { deliveryConfig } from "../../config.js";
import type { DeliveryEntityType } from "../delivery-entity.generator.js";
import type { DeliveryEntityNames } from "../delivery-entity-name.generator.js";

export type TypeMappingItem = {
	readonly codename: string;
	readonly typeName: string;
};

export function deliveryEntityUtils() {
	return {
		getPluralName,
		getTypeMapping,
		getTypeMappingItem,
		getCodeOfDeliveryEntity,
		getSchemaPath,
		getTaxonomyTermCodenames,
		getTypedItemEntityImports,
		getTypedItemCode,
	};
}

function getTypedItemCode(types: readonly Readonly<ContentTypeModels.ContentType>[], entityNames: DeliveryEntityNames<"Type">): string {
	return `export type ${deliveryConfig.typedItemTypeName} = ${getTypedItemValue(types, entityNames)}`;
}

function getTypedItemEntityNames(
	types: Parameters<typeof getTypedItemCode>[0],
	entityNames: Parameters<typeof getTypedItemCode>[1],
): readonly string[] {
	return types.map((m) => entityNames.getEntityName(m));
}

function getTypedItemValue(
	types: Parameters<typeof getTypedItemEntityNames>[0],
	entityNames: Parameters<typeof getTypedItemEntityNames>[1],
): string {
	const typeNames = getTypedItemEntityNames(types, entityNames);

	if (!typeNames.length) {
		return "never";
	}

	return typeNames.join(" | ");
}

function getTypedItemEntityImports(
	types: Parameters<typeof getTypedItemEntityNames>[0],
	entityNames: Parameters<typeof getTypedItemEntityNames>[1],
	moduleFileExtension: ModuleFileExtension,
): readonly string[] {
	const importer = getImporter(moduleFileExtension);
	return types.map((m) =>
		importer.importType({
			filePathOrPackage: `../${entityNames.folderName}/${entityNames.getEntityFilename(m, true)}`,
			importValue: entityNames.getEntityName(m),
		}),
	);
}

function getTypeMappingTypeName(entityType: DeliveryEntityType): string {
	return `${resolveCase(entityType, "pascalCase")}CodenameToItemMap`;
}

function getTypeMapping(entityType: DeliveryEntityType, items: readonly TypeMappingItem[]): string {
	return `export type ${getTypeMappingTypeName(entityType)} = {
	${items.map((item) => `readonly ${item.codename}: ${item.typeName},`).join("\n")}
};`;
}

function getTypeMappingItem({
	codenamesTypeName,
	defaultTypeName,
	entityType,
}: {
	readonly entityType: DeliveryEntityType;
	readonly codenamesTypeName: string;
	readonly defaultTypeName: string;
}): string {
	const codenameGenericName = `T${resolveCase(entityType, "pascalCase")}Codename`;
	const typedItemTypeName = `${resolveCase(entityType, "pascalCase")}CodenameMapper`;
	return `export type ${typedItemTypeName}<${codenameGenericName} extends ${codenamesTypeName}> = ${codenameGenericName} extends keyof ${getTypeMappingTypeName(entityType)} ? ${getTypeMappingTypeName(entityType)}[${codenameGenericName}] : ${defaultTypeName};`;
}

function getTaxonomyTermCodenames(taxonomyTerms: readonly Readonly<TaxonomyModels.Taxonomy>[]): readonly string[] {
	const uniqueCodenames: readonly string[] = [...new Set(getNestedTaxonomyTermCodenames(taxonomyTerms))];
	return sortAlphabetically(uniqueCodenames, (m) => m);
}

function getNestedTaxonomyTermCodenames(taxonomyTerms: readonly Readonly<TaxonomyModels.Taxonomy>[]): readonly string[] {
	return taxonomyTerms.flatMap((term) => [term.codename, ...getNestedTaxonomyTermCodenames(term.terms)]);
}

function getPluralName(entityType: DeliveryEntityType): string {
	return match(entityType)
		.returnType<string>()
		.with("Taxonomy", () => "Taxonomies")
		.otherwise(() => `${entityType}s`);
}

function getCodeOfDeliveryEntity({
	extendedType,
	typeExpression,
	codenamesTypeName,
	disableComments,
}: {
	readonly codenamesTypeName: string;
	/**
	 * Type expression deriving the codenames from the schema type, so the schema value stays the only source of codenames.
	 */
	readonly typeExpression: string;
	readonly disableComments: boolean;
	readonly extendedType: DeliveryEntityType | "Workflow step" | "Taxonomy term" | "Multiple choice option";
}): string {
	return `
            ${wrapComment(`Type representing all ${extendedType.toLowerCase()} codenames`, { disableComments, lines: [] })}
            export type ${codenamesTypeName} = ${typeExpression};`;
}

/**
 * Indexed access into the schema type, e.g. `TypedClientSchema["workflows"]["default"]`.
 */
function getSchemaPath(...keys: readonly string[]): string {
	return `${deliveryConfig.typedClientSchemaTypeName}${keys.map((key) => `[${JSON.stringify(key)}]`).join("")}`;
}
