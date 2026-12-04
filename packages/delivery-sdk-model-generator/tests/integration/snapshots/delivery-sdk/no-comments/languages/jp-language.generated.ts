import type { LanguageCodenames } from "../system/languages.generated.js";

export type JpLanguageCodename = keyof Pick<Record<LanguageCodenames, null>, "__jp">;
