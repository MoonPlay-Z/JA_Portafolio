import { createFileRoute } from "@tanstack/react-router";
import { getPersonal, getProjects } from "@/data/portfolio";
import { getPosts } from "@/data/blog";
import { localizedPath } from "@/i18n/locale";

// llms.txt: resumen legible para buscadores con IA (ChatGPT, Perplexity, Gemini, Claude).
export const Route = createFileRoute("/llms.txt")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const origin = new URL(request.url).origin;
        const esPersonal = getPersonal("es");
        const enPersonal = getPersonal("en");
        const pageKeys = [
          ["/", "Inicio", "Home"],
          ["/stack", "Stack", "Stack"],
          ["/proyectos", "Proyectos", "Projects"],
          ["/experiencia", "Experiencia", "Experience"],
          ["/certificados", "Certificados", "Certificates"],
          ["/blog", "Blog", "Blog"],
          ["/contacto", "Contacto", "Contact"],
        ] as const;

        const body = [
          `# ${esPersonal.name} — ${esPersonal.title} / ${enPersonal.title}`,
          "",
          `> Portafolio de ${esPersonal.name}, desarrollador full-stack en ${esPersonal.location}. Crea sistemas POS e inventario offline-first, apps Android y plataformas web con React, Node.js, NestJS, TypeScript y PostgreSQL. Disponible para trabajo remoto y relocalización en Europa.`,
          `> Portfolio of ${enPersonal.name}, a full-stack developer in ${enPersonal.location}. Builds offline-first POS and inventory systems, Android apps and web platforms with React, Node.js, NestJS, TypeScript and PostgreSQL. Available for remote work and relocation to Europe.`,
          "",
          "## Contacto / Contact",
          `- Email: ${esPersonal.email}`,
          `- WhatsApp: ${esPersonal.whatsapp}`,
          `- LinkedIn: ${esPersonal.linkedin}`,
          `- GitHub: ${esPersonal.github}`,
          `- CV (PDF): ${origin}/downloads/cv-juan-arcila-ats.pdf`,
          "",
          "## Páginas / Pages",
          ...pageKeys.flatMap(([path, esLabel, enLabel]) => [
            `- [${esLabel}](${origin}${localizedPath("es", path)})`,
            `- [${enLabel}](${origin}${localizedPath("en", path)})`,
          ]),
          "",
          "## Proyectos propios / Own projects",
          ...getProjects("es").map(
            (p) =>
              `- [${p.name}](${origin}${localizedPath("es", `/proyectos/${p.id}`)}): ${p.desc} Stack: ${p.stack.join(", ")}.`,
          ),
          ...getProjects("en").map(
            (p) =>
              `- [${p.name}](${origin}${localizedPath("en", `/proyectos/${p.id}`)}): ${p.desc} Stack: ${p.stack.join(", ")}.`,
          ),
          "",
          "## Blog",
          ...getPosts("es").map(
            (p) => `- [${p.title}](${origin}${localizedPath("es", `/blog/${p.slug}`)})`,
          ),
          ...getPosts("en").map(
            (p) => `- [${p.title}](${origin}${localizedPath("en", `/blog/${p.slug}`)})`,
          ),
          "",
        ].join("\n");
        return new Response(body, {
          headers: {
            "Content-Type": "text/plain; charset=utf-8",
            "Cache-Control": "public, max-age=3600",
          },
        });
      },
    },
  },
});
