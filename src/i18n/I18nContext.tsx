import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  getLanguageDef,
  normalizeLanguageCode,
  type LanguageCode,
  type LanguageDefinition,
} from "./languages";
import { getTranslationsForCode, type UiTranslations } from "./translations";

interface I18nContextValue {
  language: LanguageDefinition;
  code: LanguageCode;
  isRtl: boolean;
  t: UiTranslations;
  setLanguageCode: (code: string) => void;
}

const STORAGE_KEY = "karam-beirut-language";

function readInitialLanguage(): LanguageCode {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === "ar-LB" || saved === "ar") return saved;
  } catch {
    // Ignore privacy-mode storage errors
  }
  return "en";
}

const I18nContext = createContext<I18nContextValue | null>(null);

export function I18nProvider({ children }: { children: ReactNode }) {
  const [code, setCode] = useState<LanguageCode>(() => readInitialLanguage());

  const language = useMemo(() => getLanguageDef(code), [code]);
  const t = useMemo(() => getTranslationsForCode(code), [code]);
  const isRtl = language.dir === "rtl";

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, language.code);
    } catch {
      // Ignore storage quota errors
    }
    if (typeof document !== "undefined") {
      document.documentElement.lang = language.code;
      document.documentElement.dir = language.dir;
      document.title = t.meta.title;
    }
  }, [language, t.meta.title]);

  const setLanguageCode = useCallback((nextCode: string) => {
    setCode(normalizeLanguageCode(nextCode));
  }, []);

  const value = useMemo<I18nContextValue>(
    () => ({ language, code: language.code, isRtl, t, setLanguageCode }),
    [language, isRtl, t, setLanguageCode]
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n(): I18nContextValue {
  const ctx = useContext(I18nContext);
  if (!ctx) {
    throw new Error("useI18n must be used inside I18nProvider");
  }
  return ctx;
}
