import { createFileRoute } from "@tanstack/react-router";
import { projects } from "@/data/portfolio";
import { posts } from "@/data/blog";
import { localizedPath } from "@/i18n/locale";

// Sitemap generado desde el origen real de la petición: funciona igual en
// preview, en el dominio de producción y en un dominio propio futuro.
export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const origin = new URL(request.url).origin;
        const pages: Array<{ path: string; lastmod?: string }> = [
          { path: "/" },
          { path: "/stack" },
          { path: "/proyectos" },
          { path: "/experiencia" },
          { path: "/certificados" },
          { path: "/blog" },
          { path: "/contacto" },
          ...projects.map((p) => ({ path: `/proyectos/${p.id}` })),
          ...posts.map((p) => ({ path: `/blog/${p.slug}`, lastmod: p.date })),
        ];

        const urls = pages
          .flatMap((page) =>
            (["es", "en"] as const).map((locale) => {
              const alternates = (["es", "en"] as const)
                .map(
                  (alternate) =>
                    `    <xhtml:link rel="alternate" hreflang="${alternate}" href="${origin}${localizedPath(alternate, page.path)}"/>`,
                )
                .concat(
                  `    <xhtml:link rel="alternate" hreflang="x-default" href="${origin}${localizedPath("es", page.path)}"/>`,
                )
                .join("\n");
              return [
                "  <url>",
                `    <loc>${origin}${localizedPath(locale, page.path)}</loc>`,
                page.lastmod ? `    <lastmod>${page.lastmod}</lastmod>` : null,
                alternates,
                "  </url>",
              ]
                .filter(Boolean)
                .join("\n");
            }),
          )
          .join("\n");

        const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls}
</urlset>`;

        return new Response(xml, {
          headers: {
            "Content-Type": "application/xml; charset=utf-8",
            "Cache-Control": "public, max-age=3600",
            "X-Robots-Tag": "noindex",
          },
        });
      },
    },
  },
});
