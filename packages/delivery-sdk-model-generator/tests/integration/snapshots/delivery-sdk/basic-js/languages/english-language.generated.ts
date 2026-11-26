import type { LanguageCodenames } from "../system/languages.generated.js";

/*
 * Type representing codename of 'English' language
 */
export type EnglishLanguageCodename = keyof Pick<Record<LanguageCodenames, null>, "en-US">;
