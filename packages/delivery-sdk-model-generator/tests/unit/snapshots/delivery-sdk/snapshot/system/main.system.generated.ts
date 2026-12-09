import type { DeliveryClient, DeliveryClientSchema } from "@kontent-ai/delivery-sdk";
import type { TypedItem } from "./types.generated.js";

/*
 * Schema describing this environment, used to strongly type 'DeliveryClient'. Generated codename types are derived from it.
 */
export type TypedClientSchema = DeliveryClientSchema<{
	readonly languageCodenames: readonly ["default"];
	readonly collectionCodenames: readonly ["default", "ficto_healthtech", "ficto_imaging", "ficto_surgical"];
	readonly taxonomies: {
		readonly article_type: readonly ["news", "post"];
		readonly fact_type: readonly ["card", "hero_unit", "milestone", "testimonial"];
		readonly imaging_technology: readonly ["mri", "pet", "x_ray"];
		readonly product_category: readonly ["cutting", "grasping", "hand_held", "retracting", "self_retaining"];
	};
	readonly workflows: {
		readonly default: readonly ["draft", "published", "archived"];
	};
	readonly contentTypes: {
		readonly action: {
			readonly reference__label: { readonly type: "text" };
			readonly reference__caption: { readonly type: "text" };
			readonly reference__external_uri: { readonly type: "text" };
			readonly reference__content__item_link: {
				readonly type: "modular_content";
				readonly allowedContentTypes: readonly ["website_root", "page", "article", "product", "solution"];
			};
			readonly image: { readonly type: "asset" };
		};
		readonly article: {
			readonly title: { readonly type: "text" };
			readonly hero_image: { readonly type: "asset" };
			readonly abstract: { readonly type: "text" };
			readonly type: { readonly type: "taxonomy"; readonly taxonomyGroup: "article_type" };
			readonly publishing_date: { readonly type: "date_time" };
			readonly content: { readonly type: "rich_text"; readonly allowedContentTypes: readonly ["action", "callout"] };
			readonly author: { readonly type: "modular_content"; readonly allowedContentTypes: readonly ["person"] };
			readonly slug: { readonly type: "url_slug" };
			readonly metadata__title: { readonly type: "text" };
			readonly metadata__description: { readonly type: "text" };
			readonly metadata__keywords: { readonly type: "text" };
		};
		readonly callout: {
			readonly type: { readonly type: "multiple_choice"; readonly options: readonly ["warning", "info", "lightbulb"] };
			readonly content: { readonly type: "rich_text" };
		};
		readonly content_chunk: {
			readonly content: { readonly type: "rich_text"; readonly allowedContentTypes: readonly ["callout", "action"] };
		};
		readonly fact: {
			readonly title: { readonly type: "text" };
			readonly message: { readonly type: "text" };
			readonly image: { readonly type: "asset" };
			readonly author: { readonly type: "modular_content"; readonly allowedContentTypes: readonly ["person"] };
			readonly fact_type: { readonly type: "taxonomy"; readonly taxonomyGroup: "fact_type" };
			readonly reference__label: { readonly type: "text" };
			readonly reference__caption: { readonly type: "text" };
			readonly reference__external_uri: { readonly type: "text" };
			readonly reference__content__item_link: {
				readonly type: "modular_content";
				readonly allowedContentTypes: readonly ["website_root", "page", "article", "product", "solution"];
			};
		};
		readonly navigation_item: {
			readonly reference__label: { readonly type: "text" };
			readonly reference__caption: { readonly type: "text" };
			readonly reference__external_uri: { readonly type: "text" };
			readonly reference__content__item_link: {
				readonly type: "modular_content";
				readonly allowedContentTypes: readonly ["website_root", "page", "article", "product", "solution"];
			};
			readonly subitems: { readonly type: "modular_content"; readonly allowedContentTypes: readonly ["navigation_item"] };
		};
		readonly page: {
			readonly title: { readonly type: "text" };
			readonly slug: { readonly type: "url_slug" };
			readonly subpages: {
				readonly type: "modular_content";
				readonly allowedContentTypes: readonly ["page", "website_root", "article", "product", "solution"];
			};
			readonly content: {
				readonly type: "modular_content";
				readonly allowedContentTypes: readonly ["content_chunk", "visual_container"];
			};
			readonly metadata__title: { readonly type: "text" };
			readonly metadata__description: { readonly type: "text" };
			readonly metadata__keywords: { readonly type: "text" };
		};
		readonly person: {
			readonly photograph: { readonly type: "asset" };
			readonly first_name: { readonly type: "text" };
			readonly last_name: { readonly type: "text" };
			readonly occupation: { readonly type: "text" };
			readonly bio: { readonly type: "rich_text" };
		};
		readonly product: {
			readonly product_base__name: { readonly type: "text" };
			readonly product_base__description: { readonly type: "text" };
			readonly product_base__main_image: { readonly type: "asset" };
			readonly category: { readonly type: "taxonomy"; readonly taxonomyGroup: "product_category" };
			readonly price: { readonly type: "number" };
			readonly slug: { readonly type: "url_slug" };
			readonly metadata__title: { readonly type: "text" };
			readonly metadata__description: { readonly type: "text" };
			readonly metadata__keywords: { readonly type: "text" };
		};
		readonly solution: {
			readonly product_base__name: { readonly type: "text" };
			readonly product_base__description: { readonly type: "text" };
			readonly product_base__main_image: { readonly type: "asset" };
			readonly imaging_technology: { readonly type: "taxonomy"; readonly taxonomyGroup: "imaging_technology" };
			readonly showcase: { readonly type: "rich_text"; readonly allowedContentTypes: readonly ["callout", "fact", "action"] };
			readonly slug: { readonly type: "url_slug" };
			readonly metadata__title: { readonly type: "text" };
			readonly metadata__description: { readonly type: "text" };
			readonly metadata__keywords: { readonly type: "text" };
		};
		readonly visual_container: {
			readonly title: { readonly type: "text" };
			readonly subtitle: { readonly type: "text" };
			readonly items: { readonly type: "modular_content"; readonly allowedContentTypes: readonly ["fact"] };
			readonly visual_representation: { readonly type: "multiple_choice"; readonly options: readonly ["hero_unit", "grid", "stack"] };
		};
		readonly website_root: {
			readonly title: { readonly type: "text" };
			readonly subpages: { readonly type: "modular_content"; readonly allowedContentTypes: readonly ["page", "website_root"] };
			readonly navigation: { readonly type: "modular_content"; readonly allowedContentTypes: readonly ["navigation_item"] };
			readonly content: {
				readonly type: "modular_content";
				readonly allowedContentTypes: readonly ["visual_container", "content_chunk"];
			};
			readonly metadata__title: { readonly type: "text" };
			readonly metadata__description: { readonly type: "text" };
			readonly metadata__keywords: { readonly type: "text" };
		};
	};
	readonly snippets: {
		readonly block_guidelines: Record<never, never>;
		readonly component_guidelines: Record<never, never>;
		readonly live_preview_guidelines: Record<never, never>;
		readonly metadata: {
			readonly metadata__title: { readonly type: "text" };
			readonly metadata__description: { readonly type: "text" };
			readonly metadata__keywords: { readonly type: "text" };
		};
		readonly product_base: {
			readonly product_base__name: { readonly type: "text" };
			readonly product_base__description: { readonly type: "text" };
			readonly product_base__main_image: { readonly type: "asset" };
		};
		readonly reference: {
			readonly reference__label: { readonly type: "text" };
			readonly reference__caption: { readonly type: "text" };
			readonly reference__external_uri: { readonly type: "text" };
			readonly reference__content__item_link: {
				readonly type: "modular_content";
				readonly allowedContentTypes: readonly ["website_root", "page", "article", "product", "solution"];
			};
		};
	};
}>;

/*
 * Typed delivery client. Responses are typed with 'TypedItem'. Create it with 'createDeliveryClient<TypedClientSchema, TypedItem>(...)'
 */
export type TypedDeliveryClient = DeliveryClient<TypedClientSchema, TypedItem>;
