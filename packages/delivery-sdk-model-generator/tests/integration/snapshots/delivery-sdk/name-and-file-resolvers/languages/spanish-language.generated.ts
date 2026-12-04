import type { LanguageCodenames } from "../system/languages.generated.js";

/*
 * Type representing codename of 'Spanish' language
 */
export type SpanishLanguageCodename = keyof Pick<Record<LanguageCodenames, null>, "es-ES">;
