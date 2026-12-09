import type { PackageInfo } from "../core/core.models.js";
import { sortByCodename } from "../core/core.utils.js";
import type { ContentModel, ContentModelKind, ContentModelSource } from "./content-model.models.js";
import { getManagementKontentFetcher, type ManagementKontentFetcher } from "./management-kontent-fetcher.js";
import { readSnapshot } from "./snapshot-reader.js";

/**
 * Gets the content model from the given source. Entities of every kind are sorted by codename, so both sources give
 * the same order.
 */
export async function getContentModelAsync(config: {
	readonly source: ContentModelSource;
	readonly packageInfo: PackageInfo;
	/**
	 * The kinds the generator reads. Reading a snapshot fails when it doesn't include one of them; other kinds it
	 * doesn't include are empty. The Management API always gives every kind.
	 */
	readonly requiredKinds: readonly ContentModelKind[];
}): Promise<ContentModel> {
	const contentModel =
		config.source.snapshotPath === undefined
			? await fetchContentModelAsync(
					getManagementKontentFetcher({
						environmentId: config.source.environmentId,
						managementApiKey: config.source.managementApiKey,
						baseUrl: config.source.managementBaseUrl,
						packageInfo: config.packageInfo,
					}),
				)
			: readSnapshot(config.source.snapshotPath, config.requiredKinds);

	return sortContentModel(contentModel);
}

async function fetchContentModelAsync(fetcher: ManagementKontentFetcher): Promise<ContentModel> {
	const environment = await fetcher.getEnvironmentInfoAsync();

	const [types, snippets, taxonomies, languages, collections, workflows] = await Promise.all([
		fetcher.getTypesAsync(),
		fetcher.getSnippetsAsync(),
		fetcher.getTaxonomiesAsync(),
		fetcher.getLanguagesAsync(),
		fetcher.getCollectionsAsync(),
		fetcher.getWorkflowsAsync(),
	]);

	return { environment, types, snippets, taxonomies, languages, collections, workflows };
}

function sortContentModel(contentModel: ContentModel): ContentModel {
	return {
		environment: contentModel.environment,
		types: sortByCodename(contentModel.types),
		snippets: sortByCodename(contentModel.snippets),
		taxonomies: sortByCodename(contentModel.taxonomies),
		languages: sortByCodename(contentModel.languages),
		collections: sortByCodename(contentModel.collections),
		workflows: sortByCodename(contentModel.workflows),
	};
}
