import { useRouterState } from "@tanstack/react-router";
import { translations, type Dictionary } from "./translations";
import { localeFromPath, type Locale } from "./locale";

// The Shell lives above the locale route, so reading the pathname is more
// reliable here than reading route params from a child match.
export function useLocale(): Locale {
  return useRouterState({ select: (s) => localeFromPath(s.location.pathname) });
}

export function getT(locale: Locale): Dictionary {
  return translations[locale];
}

export function useI18n(): { locale: Locale; t: Dictionary } {
  const locale = useLocale();
  return { locale, t: translations[locale] };
}

export {
  DEFAULT_LOCALE,
  HTML_LANG,
  LOCALES,
  LOCALE_LABEL,
  LOCALE_NAME,
  OG_LOCALE,
  isLocale,
  localizedPath,
  localeFromPath,
  normalizeLocale,
  pathWithoutLocale,
} from "./locale";
export type { Locale } from "./locale";
