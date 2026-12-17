import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

export type Locale = "en" | "zh";
export type Localized<T = string> = { en: T; zh: T };

type LocaleContextValue = {
  locale: Locale;
  setLocale: (next: Locale) => void;
  toggleLocale: () => void;
  pick: <T>(value: Localized<T>) => T;
};

const STORAGE_KEY = "nadu_lang";

function detectInitialLocale(): Locale {
  if (typeof document !== "undefined") {
    const preset = document.documentElement.dataset.locale;
    if (preset === "zh" || preset === "en") return preset;
  }
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === "zh" || saved === "en") return saved;
  } catch {
    // Ignore storage errors.
  }
  if (typeof navigator !== "undefined") {
    const langs =
      Array.isArray(navigator.languages) && navigator.languages.length > 0
        ? navigator.languages
        : [navigator.language || ""];
    for (const lang of langs) {
      const normalized = lang.trim().toLowerCase();
      if (!normalized) continue;
      if (normalized.startsWith("zh")) return "zh";
      if (normalized.startsWith("en")) return "en";
    }
  }
  return "en";
}

const LocaleContext = createContext<LocaleContextValue>({
  locale: "en",
  setLocale: () => {},
  toggleLocale: () => {},
  pick: (value) => value.en,
});

export function LocaleProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(() => detectInitialLocale());

  useEffect(() => {
    document.documentElement.lang = locale === "zh" ? "zh-CN" : "en";
    document.documentElement.dataset.locale = locale;
  }, [locale]);

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore storage errors.
    }
  }, []);

  const toggleLocale = useCallback(() => {
    setLocaleState((prev) => {
      const next: Locale = prev === "en" ? "zh" : "en";
      try {
        window.localStorage.setItem(STORAGE_KEY, next);
      } catch {
        // Ignore storage errors.
      }
      return next;
    });
  }, []);

  const pick = useCallback(
    <T,>(value: Localized<T>): T => (locale === "zh" ? value.zh : value.en),
    [locale],
  );

  const value = useMemo(
    () => ({ locale, setLocale, toggleLocale, pick }),
    [locale, setLocale, toggleLocale, pick],
  );

  return (
    <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>
  );
}

export function useLocale() {
  return useContext(LocaleContext);
}
