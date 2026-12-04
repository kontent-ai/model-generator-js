import type { LanguageCodenames } from "../system/languages.generated.js";

/*
 * Type representing codename of '🦉Lang' language
 */
export type LangLanguageCodename = keyof Pick<Record<LanguageCodenames, null>, "🦉Lang">;
