import type { LanguageCodenames } from "../system/languages.generated.js";

export type DefaultProjectLanguageLanguageCodename = keyof Pick<Record<LanguageCodenames, null>, "default">;
