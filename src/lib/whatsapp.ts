import { personal } from "@/data/portfolio";
import type { Locale } from "@/i18n/locale";
import { getT } from "@/i18n";

export const WHATSAPP_NUMBER = "584127723148";

export type ContactPayload = {
  nombre: string;
  empresa: string;
  tipoProyecto: string;
  presupuesto: string;
  mensaje: string;
};

export const PROJECT_TYPES = [
  "Sistema POS / inventario",
  "App móvil (Android)",
  "Plataforma web",
  "API / backend",
  "Otro",
] as const;

export const BUDGETS = [
  "Menos de 1.000 USD",
  "1.000 – 3.000 USD",
  "3.000 – 8.000 USD",
  "Más de 8.000 USD",
  "Aún no lo tengo definido",
] as const;

const PROJECT_TYPES_EN = [
  "POS / inventory system",
  "Mobile app (Android)",
  "Web platform",
  "API / backend",
  "Other",
] as const;

const BUDGETS_EN = [
  "Under 1,000 USD",
  "1,000 – 3,000 USD",
  "3,000 – 8,000 USD",
  "Over 8,000 USD",
  "Not defined yet",
] as const;

export function getProjectTypes(locale: Locale): readonly string[] {
  return locale === "es" ? PROJECT_TYPES : PROJECT_TYPES_EN;
}

export function getBudgets(locale: Locale): readonly string[] {
  return locale === "es" ? BUDGETS : BUDGETS_EN;
}

// El texto que llega a WhatsApp: una sola línea por dato, sin caracteres raros.
export function buildContactMessage(payload: ContactPayload, locale: Locale = "es"): string {
  const labels = getT(locale).whatsappMessage;
  const lines = [labels.greeting.replace("{name}", payload.nombre.trim())];

  if (payload.empresa.trim()) {
    lines.push(`${labels.company}: ${payload.empresa.trim()}`);
  }

  lines.push(
    `${labels.projectType}: ${payload.tipoProyecto}`,
    `${labels.budget}: ${payload.presupuesto}`,
    "",
    payload.mensaje.trim(),
  );

  return lines.join("\n");
}

export function buildWhatsAppUrl(payload: ContactPayload, locale: Locale = "es"): string {
  const text = encodeURIComponent(buildContactMessage(payload, locale));
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${text}`;
}

// Enlace simple de contacto directo, sin formulario.
export const directWhatsAppUrl = personal.whatsapp;
