import type { LanguageCodenames } from "../system/languages.generated.js";

export type SpanishLanguageCodename = keyof Pick<Record<LanguageCodenames, null>, "es-ES">;
