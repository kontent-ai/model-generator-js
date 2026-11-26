import type { LanguageCodenames } from "../system/languages.generated.js";

export type EnglishLanguageCodename = keyof Pick<Record<LanguageCodenames, null>, "en-US">;
