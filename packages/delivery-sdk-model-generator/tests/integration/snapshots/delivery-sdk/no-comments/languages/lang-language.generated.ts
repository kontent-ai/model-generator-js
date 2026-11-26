import type { LanguageCodenames } from "../system/languages.generated.js";

export type LangLanguageCodename = keyof Pick<Record<LanguageCodenames, null>, "🦉Lang">;
