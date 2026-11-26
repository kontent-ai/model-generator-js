import type { LanguageCodenames } from "../system/languages.generated.js";

/*
 * Type representing codename of '__jp' language
 */
export type JpLanguageCodename = keyof Pick<Record<LanguageCodenames, null>, "__jp">;
