import {
	type CollectionModels,
	ContentTypeModels,
	ContentTypeSnippetModels,
	type LanguageModels,
	TaxonomyModels,
	WorkflowModels,
} from "@kontent-ai/management-sdk";
import {
	type GeneratedFile,
	type GeneratedSet,
	type GeneratedTypeModel,
	getImporter,
	type ModuleFileExtension,
	wrapComment,
} from "@kontent-ai/model-generator-shared";
import { match, P } from "ts-pattern";
import { deliveryConfig } from "../config.js";
import type { DeliveryGeneratorConfig } from "./delivery.generator.js";
import { type DeliveryEntityNames, getDeliveryEntityNamesGenerator } from "./delivery-entity-name.generator.js";
import { getDeliveryTypeAndSnippetGenerator } from "./delivery-type-and-snippet.generator.js";
import { deliveryEntityUtils } from "./utils/delivery-entity.utils.js";

export type DeliveryElement = {
	readonly codename: string;
	readonly name: string;
	readonly externalId: string | undefined;
};

export type DeliveryEntity =
	| Readonly<LanguageModels.LanguageModel>
	| Readonly<CollectionModels.Collection>
	| Readonly<WorkflowModels.Workflow>
	| Readonly<TaxonomyModels.Taxonomy>
	| DeliveryElement
	| Readonly<ContentTypeModels.ContentType>
	| Readonly<ContentTypeSnippetModels.ContentTypeSnippet>;

export type DeliveryEntityType = "Language" | "Collection" | "Workflow" | "Taxonomy" | "Type" | "Element" | "Snippet";

export type DeliveryEntityGeneratorConfig<T extends DeliveryEntityType> = {
	readonly moduleFileExtension: ModuleFileExtension;
	readonly disableComments: boolean;
	readonly entityType: T;
	readonly entities: readonly Readonly<DeliveryEntity>[];
	readonly generateOnlyOverviewFile: boolean;
	readonly deliveryGeneratorConfig: DeliveryGeneratorConfig;
};

export type DeliveryEntityGenerator<T extends DeliveryEntityType> = {
	readonly entityType: T;
	readonly generateEntityTypes: () => GeneratedSet;
	readonly entityNames: DeliveryEntityNames<T>;
	readonly generateOverviewFile: () => GeneratedFile;
};

export function getDeliveryEntityGenerator<T extends DeliveryEntityType>(
	config: DeliveryEntityGeneratorConfig<T>,
): DeliveryEntityGenerator<T> {
	const importer = getImporter(config.moduleFileExtension);
	const deliveryUtils = deliveryEntityUtils();
	const entityNames = getDeliveryEntityNamesGenerator({
		nameResolvers: config.deliveryGeneratorConfig.nameResolvers,
		fileResolvers: config.deliveryGeneratorConfig.fileResolvers,
		entityType: config.entityType,
	}).getEntityNames();

	const getEntityComment: (title: string) => string = (title) => {
		return wrapComment(title, {
			disableComments: config.disableComments,
			lines: [],
		});
	};

	const getEntityTypeNameForComment = (): string => {
		return config.entityType.toLowerCase();
	};

	const getOverviewFileCode = (): string => {
		const { imports, code } = getOverviewFileExtraCode() ?? {};
		const extraCode = code ? `\n${code}` : "";

		return `
            ${[...getOverviewSchemaImports(), ...(imports ?? [])].join("\n")}
            ${deliveryUtils.getCodeOfDeliveryEntity({
				typeExpression: getOverviewTypeExpression(),
				disableComments: config.disableComments,
				codenamesTypeName: entityNames.codenamesTypeName,
				extendedType: config.entityType,
			})}${extraCode}`;
	};

	/**
	 * SDK helper used to derive the codenames of each entity type from the schema type.
	 */
	const getOverviewSdkHelpers = (): readonly string[] =>
		match<DeliveryEntityType>(config.entityType)
			.returnType<readonly string[]>()
			.with("Language", () => ["LanguageCodenameOf"])
			.with("Collection", () => ["CollectionCodenameOf"])
			.with("Workflow", () => ["WorkflowCodenameOf", "WorkflowStepCodenameOf"])
			.with("Taxonomy", () => ["TaxonomyCodenameOf"])
			.with("Type", () => ["ContentTypeCodenameOf"])
			.with("Snippet", () => ["SnippetCodenameOf"])
			.with("Element", () => [])
			.exhaustive();

	const getOverviewTypeExpression = (): string => {
		const schema = deliveryConfig.typedClientSchemaTypeName;

		return (
			match<DeliveryEntityType>(config.entityType)
				.returnType<string>()
				.with("Language", () => `LanguageCodenameOf<${schema}>`)
				.with("Collection", () => `CollectionCodenameOf<${schema}>`)
				.with("Workflow", () => `WorkflowCodenameOf<${schema}>`)
				.with("Taxonomy", () => `TaxonomyCodenameOf<${schema}>`)
				.with("Type", () => `ContentTypeCodenameOf<${schema}>`)
				.with("Snippet", () => `SnippetCodenameOf<${schema}>`)
				// element codenames of all content types and snippets (exact, also for content types without elements)
				.with("Element", () =>
					(["contentTypes", "snippets"] as const)
						.map(
							(group) =>
								`{ [TCodename in keyof ${schema}["${group}"]]: keyof ${schema}["${group}"][TCodename] }[keyof ${schema}["${group}"]]`,
						)
						.join(" | "),
				)
				.exhaustive()
		);
	};

	const getOverviewSchemaImports = (): readonly string[] => [
		...(getOverviewSdkHelpers().length
			? [
					importer.importType({
						filePathOrPackage: deliveryConfig.npmPackageName,
						importValue: [...getOverviewSdkHelpers()],
					}),
				]
			: []),
		importer.importType({
			filePathOrPackage: `./${deliveryConfig.mainSystemFilename}.ts`,
			importValue: deliveryConfig.typedClientSchemaTypeName,
		}),
	];

	const getEntitySchemaImport = (): string =>
		importer.importType({
			filePathOrPackage: `../${deliveryConfig.systemTypesFolderName}/${deliveryConfig.mainSystemFilename}.ts`,
			importValue: deliveryConfig.typedClientSchemaTypeName,
		});

	const getEntityCode = (entity: Readonly<DeliveryEntity>): string => {
		const extraCode = getEntityExtraCode(entity);

		// Snippets don't need a codename type: they aren't queried by their own codename, and their model
		// (the 'SnippetOf' type and element codenames) is self-contained.
		if (config.entityType === "Snippet") {
			return `
            ${extraCode?.imports.length ? `${extraCode.imports.join("\n")}\n` : ""}${extraCode?.code ?? ""}
            `;
		}

		const getEntityTypeCode = (): string => {
			return `export type ${entityNames.getCodenameTypeName(entity)} = keyof Pick<Record<${entityNames.codenamesTypeName}, null>, "${entity.codename}">;`;
		};

		return `
            ${importer.importType({
				filePathOrPackage: `../${deliveryConfig.systemTypesFolderName}/${entityNames.overviewFilename}`,
				importValue: `${entityNames.codenamesTypeName}`,
			})}${extraCode?.imports.length ? `\n${extraCode.imports.join("\n")}` : ""}

            ${getEntityComment(`Type representing codename of '${entity.name}' ${getEntityTypeNameForComment()}`)}
            ${getEntityTypeCode()}
${extraCode ? `\n${extraCode.code}` : ""}
            `;
	};

	const getEntityFile = (entity: Readonly<DeliveryEntity>): GeneratedFile => {
		return {
			filename: entityNames.getEntityFilename(entity, true),
			text: getEntityCode(entity),
		};
	};

	const getOverviewEntityFile = (): GeneratedFile => {
		return {
			filename: entityNames.overviewFilename,
			text: getOverviewFileCode(),
		};
	};

	const getOverviewFileExtraCode = ():
		| {
				readonly imports: readonly string[];
				readonly code: string;
		  }
		| undefined => {
		return match<DeliveryEntityType>(config.entityType)
			.returnType<
				| {
						readonly imports: readonly string[];
						readonly code: string;
				  }
				| undefined
			>()
			.with("Workflow", (workflowDeliveryType) => {
				const workflowStepNames = getDeliveryEntityNamesGenerator({
					...{
						nameResolvers: config.deliveryGeneratorConfig.nameResolvers ?? undefined,
						fileResolvers: config.deliveryGeneratorConfig.fileResolvers ?? undefined,
					},
					entityType: workflowDeliveryType,
				}).getEntityNames();

				return {
					imports: [],
					code: deliveryUtils.getCodeOfDeliveryEntity({
						typeExpression: `WorkflowStepCodenameOf<${deliveryConfig.typedClientSchemaTypeName}>`,
						disableComments: config.disableComments,
						codenamesTypeName: workflowStepNames.allStepsNames.codenamesTypeName,
						extendedType: "Workflow step",
					}),
				};
			})
			.with("Type", (contentTypeDeliveryType) => {
				return {
					imports: [
						...config.entities
							.filter((m) => m instanceof ContentTypeModels.ContentType)
							.map((type) => {
								return importer.importType({
									filePathOrPackage: `../${entityNames.folderName}/${entityNames.getEntityFilename(type, true)}`,
									importValue: `${entityNames.getEntityName(type)}`,
								});
							}),
					],
					code: `
					 ${wrapComment(`Union of all content items with narrowed types. Use this instead of '${deliveryConfig.sdkTypes.contentItemPayload}' for increased type safety.`, { disableComments: config.disableComments })}
					 ${deliveryUtils.getTypedItemCode(
							config.entities.filter((m) => m instanceof ContentTypeModels.ContentType),
							entityNames,
						)}

					${getEntityComment("Type mapping for codename & type. Can be used for type safe access to type based on the codename of type.")}
					${deliveryUtils.getTypeMapping(
						contentTypeDeliveryType,
						config.entities.map((m) => ({
							codename: m.codename,
							typeName: entityNames.getEntityName(m),
						})),
					)}

					${getEntityComment("Helper type that returns type based on the codename of type.")}
					${deliveryUtils.getTypeMappingItem({
						codenamesTypeName: entityNames.codenamesTypeName,
						defaultTypeName: deliveryConfig.typedItemTypeName,
						entityType: contentTypeDeliveryType,
					})}
					`,
				};
			})
			.otherwise(() => undefined);
	};

	const getEntityExtraCode = (entity: DeliveryEntity): GeneratedTypeModel | undefined => {
		return match(entity)
			.returnType<GeneratedTypeModel | undefined>()
			.with(P.instanceOf(WorkflowModels.Workflow), (workflow) => {
				const workflowStepNames = getDeliveryEntityNamesGenerator({
					...{
						nameResolvers: config.deliveryGeneratorConfig.nameResolvers ?? undefined,
						fileResolvers: config.deliveryGeneratorConfig.fileResolvers ?? undefined,
					},
					entityType: "Workflow",
				}).getEntityNames();

				return {
					imports: [getEntitySchemaImport()],
					code: deliveryUtils.getCodeOfDeliveryEntity({
						disableComments: config.disableComments,
						typeExpression: `${deliveryUtils.getSchemaPath("workflows", workflow.codename)}[number]`,
						codenamesTypeName: workflowStepNames.stepsNames.codenamesTypeName(workflow),
						extendedType: "Workflow step",
					}),
				};
			})
			.with(P.instanceOf(TaxonomyModels.Taxonomy), (taxonomy) => {
				const termEntityNames = getDeliveryEntityNamesGenerator({
					...{
						nameResolvers: config.deliveryGeneratorConfig.nameResolvers ?? undefined,
						fileResolvers: config.deliveryGeneratorConfig.fileResolvers ?? undefined,
					},
					entityType: "Taxonomy",
				}).getEntityNames();

				return {
					imports: [getEntitySchemaImport()],
					code: deliveryUtils.getCodeOfDeliveryEntity({
						typeExpression: `${deliveryUtils.getSchemaPath("taxonomies", taxonomy.codename)}[number]`,
						disableComments: config.disableComments,
						codenamesTypeName: termEntityNames.termsNames.codenamesTypeName(taxonomy),
						extendedType: "Taxonomy term",
					}),
				};
			})
			.with(P.instanceOf(ContentTypeModels.ContentType), (contentType) =>
				getDeliveryTypeAndSnippetGenerator(config.deliveryGeneratorConfig).generateTypeModel(contentType),
			)
			.with(P.instanceOf(ContentTypeSnippetModels.ContentTypeSnippet), (contentTypeSnippet) =>
				getDeliveryTypeAndSnippetGenerator(config.deliveryGeneratorConfig).generateSnippetModel(contentTypeSnippet),
			)
			.otherwise(() => undefined);
	};

	return {
		entityNames,
		entityType: config.entityType,
		generateOverviewFile: (): GeneratedFile => {
			return getOverviewEntityFile();
		},
		generateEntityTypes: (): GeneratedSet => {
			return {
				folderName: entityNames.folderName,
				files: [
					...(config.generateOnlyOverviewFile
						? []
						: config.entities.map<GeneratedFile>((entity) => {
								return getEntityFile(entity);
							})),
				],
			};
		},
	};
}
