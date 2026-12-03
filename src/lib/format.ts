import type { Locale } from "@/i18n/locale";

const MONTHS: Record<Locale, string[]> = {
  es: [
    "enero",
    "febrero",
    "marzo",
    "abril",
    "mayo",
    "junio",
    "julio",
    "agosto",
    "septiembre",
    "octubre",
    "noviembre",
    "diciembre",
  ],
  en: [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ],
};

// Fecha leída del texto ISO, sin toLocaleDateString: la zona horaria del servidor
// y la del navegador no pueden cambiar el día que se muestra.
export function formatDate(iso: string, locale: Locale = "es"): string {
  const parts = iso.split("-");
  const year = parts[0] ?? "";
  const month = Number(parts[1] ?? "1");
  const day = Number(parts[2] ?? "1");
  const name = MONTHS[locale][month - 1] ?? "";
  return locale === "es" ? `${day} de ${name} de ${year}` : `${name} ${day}, ${year}`;
}
