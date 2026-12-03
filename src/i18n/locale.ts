export type Locale = "es" | "en";

export const DEFAULT_LOCALE: Locale = "es";
export const LOCALES: readonly Locale[] = ["es", "en"];

export function isLocale(value: unknown): value is Locale {
  return value === "es" || value === "en";
}

// A URL param can be anything; fall back to Spanish instead of breaking the page.
export function normalizeLocale(value: string | undefined | null): Locale {
  return isLocale(value) ? value : DEFAULT_LOCALE;
}

export function localeFromPath(pathname: string): Locale {
  const first = pathname.split("/").filter(Boolean)[0];
  return normalizeLocale(first);
}

// Every content route lives under /<locale>. The path argument is locale-neutral
// ("/", "/proyectos", "/blog/mi-entrada") so the same helper works on both sides.
export function localizedPath(locale: Locale, path: string): string {
  const clean = path.startsWith("/") ? path : `/${path}`;
  return clean === "/" ? `/${locale}` : `/${locale}${clean}`;
}

// Inverse of localizedPath, used to keep the current page when switching language.
export function pathWithoutLocale(pathname: string): string {
  const rest = pathname.replace(/^\/(es|en)(?=\/|$)/, "");
  return rest === "" ? "/" : rest;
}

export const LOCALE_LABEL: Record<Locale, string> = {
  es: "ES",
  en: "EN",
};

export const LOCALE_NAME: Record<Locale, string> = {
  es: "Español",
  en: "English",
};

export const HTML_LANG: Record<Locale, string> = {
  es: "es",
  en: "en",
};

export const OG_LOCALE: Record<Locale, string> = {
  es: "es_VE",
  en: "en_US",
};
