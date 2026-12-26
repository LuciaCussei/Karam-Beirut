export type LanguageCode = "en" | "ar-LB" | "ar";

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
 * 2. Lebanese Arabic (RTL, natural Lebanese dialect)
 * 3. Modern Standard Arabic (RTL, MSA)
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
    code: "ar-LB",
    label: "Lebanese",
    nativeLabel: "لبناني",
    shortCode: "LB",
    flag: "🇱🇧",
    dir: "rtl",
    isTranslated: true,
  },
  {
    code: "ar",
    label: "Arabic",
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
  if (code === "ar-LB") return "ar-LB";
  if (code === "ar") return "ar";
  return "en";
}

export function getLanguageDef(code: string): LanguageDefinition {
  return LANGUAGE_MAP.get(normalizeLanguageCode(code)) ?? SUPPORTED_LANGUAGES[0];
}
