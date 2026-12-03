import { SITE_URL, SITE_NAME } from "@/data/site";
import { DEFAULT_LOCALE, OG_LOCALE, localizedPath, type Locale } from "@/i18n/locale";

type PageMetaOptions = {
  title: string;
  description: string;
  // Locale-neutral path ("/", "/proyectos", "/blog/mi-entrada").
  path?: string | undefined;
  locale?: Locale;
  type?: "website" | "article";
  image?: string | undefined;
  imageAlt?: string | undefined;
};

export const DEFAULT_SHARE_IMAGE = "/og-image.jpg";

// Absolute when SITE_URL is known (LinkedIn/WhatsApp need it); relative otherwise.
const abs = (p: string) => (/^https?:\/\//.test(p) ? p : `${SITE_URL}${p}`);

// Un solo punto para el head de todas las pantallas: Google, Brave, LinkedIn, WhatsApp y X.
export function pageMeta({
  title,
  description,
  path,
  locale = DEFAULT_LOCALE,
  type = "website",
  image = DEFAULT_SHARE_IMAGE,
  imageAlt = "Juan Arcila — Desarrollador Full-Stack Senior",
}: PageMetaOptions) {
  const img = abs(image);
  const isDefault = image === DEFAULT_SHARE_IMAGE;
  const meta: Array<Record<string, string>> = [
    { title },
    { name: "description", content: description },
    { name: "author", content: "Juan Arcila" },
    { name: "robots", content: "index, follow, max-image-preview:large, max-snippet:-1" },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:type", content: type },
    { property: "og:locale", content: OG_LOCALE[locale] },
    { property: "og:site_name", content: SITE_NAME },
    { property: "og:image", content: img },
    { property: "og:image:alt", content: imageAlt },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: description },
    { name: "twitter:image", content: img },
    { name: "twitter:image:alt", content: imageAlt },
  ];
  if (isDefault) {
    meta.push({ property: "og:image:width", content: "1200" });
    meta.push({ property: "og:image:height", content: "630" });
    meta.push({ property: "og:image:type", content: "image/jpeg" });
  }

  const links: Array<{ rel: string; href: string; hrefLang?: string }> = [];
  if (path) {
    const url = abs(localizedPath(locale, path));
    links.push({ rel: "canonical", href: url });
    meta.push({ property: "og:url", content: url });

    // Each language has its own indexable URL; x-default points to Spanish.
    for (const alternate of ["es", "en"] as const) {
      links.push({
        rel: "alternate",
        href: abs(localizedPath(alternate, path)),
        hrefLang: alternate,
      });
    }
    links.push({
      rel: "alternate",
      href: abs(localizedPath(DEFAULT_LOCALE, path)),
      hrefLang: "x-default",
    });
  }

  return { meta, links };
}
