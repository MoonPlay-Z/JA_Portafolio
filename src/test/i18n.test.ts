import { describe, expect, it } from "vitest";

import {
  DEFAULT_LOCALE,
  localeFromPath,
  localizedPath,
  normalizeLocale,
  pathWithoutLocale,
} from "@/i18n";
import { findPost, getPosts } from "@/data/blog";
import { findProject, getEducation, getProjects, projects } from "@/data/portfolio";
import { buildContactMessage, getBudgets, getProjectTypes } from "@/lib/whatsapp";
import { pageMeta } from "@/lib/seo";

describe("rutas por idioma", () => {
  it("prefija todas las rutas con el locale", () => {
    expect(localizedPath("es", "/")).toBe("/es");
    expect(localizedPath("en", "/proyectos/gestorpos")).toBe("/en/proyectos/gestorpos");
  });

  it(" permite volver a la ruta neutra al cambiar de idioma", () => {
    expect(pathWithoutLocale("/en/blog/mi-entrada")).toBe("/blog/mi-entrada");
    expect(pathWithoutLocale("/es")).toBe("/");
    expect(localeFromPath("/en/proyectos")).toBe("en");
    expect(normalizeLocale("fr")).toBe(DEFAULT_LOCALE);
  });
});

describe("contenido en inglés", () => {
  it("mantiene ids, imágenes y URLs iguales que en español", () => {
    const en = getProjects("en");
    expect(en.map((p) => p.id)).toEqual(projects.map((p) => p.id));
    expect(en.map((p) => p.image)).toEqual(projects.map((p) => p.image));
    expect(en.map((p) => p.url)).toEqual(projects.map((p) => p.url));
  });

  it("traduce proyectos, blog, experiencia y formación", () => {
    expect(findProject("gestorpos", "en")?.desc).toContain("offline-first POS");
    expect(findPost("pos-sin-internet", "en")?.title).toMatch(/internet/i);
    expect(getPosts("en")[0]?.sections.length).toBe(getPosts("es")[0]?.sections.length);
    expect(getEducation("en").degree).toBe("Computer Engineering");
  });

  it("traduce el formulario y su mensaje de WhatsApp", () => {
    expect(getProjectTypes("en")[0]).toBe("POS / inventory system");
    expect(getBudgets("en")[0]).toBe("Under 1,000 USD");
    const message = buildContactMessage(
      {
        nombre: "Ana",
        empresa: "",
        tipoProyecto: "Web platform",
        presupuesto: "Under 1,000 USD",
        mensaje: "I need a website.",
      },
      "en",
    );
    expect(message).toContain("Hi Juan, I'm Ana.");
    expect(message).toContain("Project type: Web platform");
  });

  it("publica hreflang para los dos idiomas", () => {
    const { links } = pageMeta({
      title: "t",
      description: "d",
      path: "/proyectos",
      locale: "en",
    });
    const hrefs = links.map((l) => `${l.rel}:${l.hrefLang ?? ""}`);
    expect(hrefs).toContain("canonical:");
    expect(hrefs).toContain("alternate:es");
    expect(hrefs).toContain("alternate:en");
    expect(hrefs).toContain("alternate:x-default");
  });
});
