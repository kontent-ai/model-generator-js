import type {
	ContentTypeElements,
	ContentTypeModels,
	ContentTypeSnippetModels,
	SharedContracts,
	TaxonomyModels,
} from "@kontent-ai/management-sdk";
import { match, P } from "ts-pattern";
import type { FlattenedElement, MultipleChoiceOption } from "./core.models.js";
import { isNotUndefined } from "./core.utils.js";
import { ModelGeneratorError } from "./model-generator.error.js";
import { describeReference, findByReference } from "./reference.utils.js";

interface ElementWrapper {
	readonly element: Readonly<ContentTypeElements.ContentTypeElementModel>;
	readonly fromSnippet: Readonly<ContentTypeSnippetModels.ContentTypeSnippet> | undefined;
}

export function getFlattenedElements(data: {
	readonly elements: readonly Readonly<ContentTypeElements.ContentTypeElementModel>[];
	readonly snippets: readonly Readonly<ContentTypeSnippetModels.ContentTypeSnippet>[];
	readonly taxonomies: readonly Readonly<TaxonomyModels.Taxonomy>[];
	readonly types: readonly Readonly<ContentTypeModels.ContentType>[];
}): readonly FlattenedElement[] {
	return data.elements
		.flatMap<ElementWrapper>((element) => {
			return match(element)
				.returnType<readonly ElementWrapper[] | ElementWrapper>()
				.with({ type: "snippet" }, (snippetElement) => {
					const snippet = findByReference(data.snippets, snippetElement.snippet);

					if (!snippet) {
						throw new ModelGeneratorError({
							message: `Could not find snippet with ${describeReference(snippetElement.snippet)}`,
							reason: "entityNotFound",
							details: {
								entityType: "snippet",
								snippetId: snippetElement.snippet.id,
								snippetCodename: snippetElement.snippet.codename,
								snippetElementCodename: snippetElement.codename,
							},
						});
					}

					return snippet.elements.map((snippetElement) => {
						return {
							element: snippetElement,
							fromSnippet: snippet,
						};
					});
				})
				.otherwise(() => {
					return {
						element: element,
						fromSnippet: undefined,
					};
				});
		})
		.map((element) => {
			return getFlattenedElement(element, data.taxonomies, data.types);
		})
		.filter(isNotUndefined)
		.filter((element) => {
			return element.type !== "guidelines";
		});
}

function getFlattenedElement(
	wrapper: ElementWrapper,
	taxonomies: readonly Readonly<TaxonomyModels.Taxonomy>[],
	types: readonly Readonly<ContentTypeModels.ContentType>[],
): Readonly<FlattenedElement> | undefined {
	// Elements read from a snapshot have no id
	if (!wrapper.element.codename) {
		return undefined;
	}

	return {
		title: getElementTitle(wrapper.element, taxonomies),
		codename: wrapper.element.codename,
		id: wrapper.element.id,
		type: wrapper.element.type,
		isRequired: isElementRequired(wrapper.element),
		guidelines: getElementGuidelines(wrapper.element),
		externalId: wrapper.element.external_id,
		originalElement: wrapper.element,
		allowedContentTypes: extractLinkedItemsAllowedTypes(wrapper.element, types),
		assignedTaxonomy: extractTaxonomy(wrapper.element, taxonomies),
		fromSnippet: wrapper.fromSnippet,
		multipleChoiceOptions: extractMultipleChoiceOptions(wrapper.element),
		isElementWithProperty: match(wrapper.element.type)
			.returnType<boolean>()
			.with("guidelines", () => false)
			.otherwise(() => true),
	};
}

function isElementRequired(element: Readonly<ContentTypeElements.ContentTypeElementModel>): boolean {
	return match(element)
		.returnType<boolean>()
		.with({ is_required: true }, () => true)
		.otherwise(() => false);
}

function getElementGuidelines(element: Readonly<ContentTypeElements.ContentTypeElementModel>): string | undefined {
	return match(element)
		.returnType<string | undefined>()
		.with({ guidelines: P.string }, (element) => element.guidelines)
		.otherwise(() => undefined);
}

function getElementTitle(
	element: Readonly<ContentTypeElements.ContentTypeElementModel>,
	taxonomies: readonly Readonly<TaxonomyModels.Taxonomy>[],
): string {
	return match(element)
		.returnType<string>()
		.with({ type: "taxonomy" }, (taxonomyElement) => findByReference(taxonomies, taxonomyElement.taxonomy_group)?.name ?? element.type)
		.with({ name: P.string }, (element) => element.name)
		.otherwise(() => "invalidTitle");
}

function extractLinkedItemsAllowedTypes(
	element: Readonly<ContentTypeElements.ContentTypeElementModel>,
	types: readonly Readonly<ContentTypeModels.ContentType>[],
): readonly Readonly<ContentTypeModels.ContentType>[] {
	const allowedTypeReferences = match(element)
		.returnType<readonly Readonly<SharedContracts.IReferenceObjectContract>[]>()
		.with({ type: P.union("modular_content", "subpages", "rich_text") }, (elementWithAllowedContentTypes) => {
			return elementWithAllowedContentTypes.allowed_content_types ?? [];
		})
		.otherwise(() => []);

	return allowedTypeReferences.map((reference) => findByReference(types, reference)).filter(isNotUndefined);
}

function extractMultipleChoiceOptions(
	element: Readonly<ContentTypeElements.ContentTypeElementModel>,
): readonly MultipleChoiceOption[] | undefined {
	return match(element)
		.returnType<readonly MultipleChoiceOption[] | undefined>()
		.with({ type: "multiple_choice" }, (multipleChoiceElement) => {
			return multipleChoiceElement.options.map((option) => {
				return {
					codename: option.codename ?? "",
					name: option.name,
				};
			});
		})
		.otherwise(() => undefined);
}

function extractTaxonomy(
	element: Readonly<ContentTypeElements.ContentTypeElementModel>,
	taxonomies: readonly Readonly<TaxonomyModels.Taxonomy>[],
): Readonly<TaxonomyModels.Taxonomy> | undefined {
	return match(element)
		.returnType<Readonly<TaxonomyModels.Taxonomy> | undefined>()
		.with({ type: "taxonomy" }, (taxonomyElement) => {
			return findByReference(taxonomies, taxonomyElement.taxonomy_group);
		})
		.otherwise(() => undefined);
}
