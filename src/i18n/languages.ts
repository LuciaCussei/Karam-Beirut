export type LanguageCode = "en" | "ar";

export interface LanguageDefinition {
  code: LanguageCode;
  label: string;
  nativeLabel: string;
  shortCode: string;
  flag: string;
  dir: "ltr" | "rtl";
  isTranslated: boolean;
}

/**
 * Supported languages (shared by both the top header selector and the mobile menu selector):
 * 1. English (default, LTR)
 * 2. Arabic (RTL)
 */
export const SUPPORTED_LANGUAGES: LanguageDefinition[] = [
  {
    code: "en",
    label: "English",
    nativeLabel: "English",
    shortCode: "EN",
    flag: "🇬🇧",
    dir: "ltr",
    isTranslated: true,
  },
  {
    code: "ar",
    label: "العربية",
    nativeLabel: "العربية",
    shortCode: "AR",
    flag: "🇸🇦",
    dir: "rtl",
    isTranslated: true,
  },
];

export const LANGUAGE_MAP = new Map<string, LanguageDefinition>(
  SUPPORTED_LANGUAGES.map((lang) => [lang.code, lang])
);

export function normalizeLanguageCode(code: string | null | undefined): LanguageCode {
  if (code === "ar" || code === "ar-LB") return "ar";
  return "en";
}

export function getLanguageDef(code: string): LanguageDefinition {
  return LANGUAGE_MAP.get(normalizeLanguageCode(code)) ?? SUPPORTED_LANGUAGES[0];
}
