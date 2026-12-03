// Copias en inglés del contenido editorial. Las claves son los valores del
// archivo español, para no duplicar ids, imágenes, versiones ni URLs.
import type { Locale } from "@/i18n/locale";
import type { Project } from "./portfolio";

export const enPersonalCopy = {
  title: "Senior Full-Stack Developer",
};

// group -> { translated group name, item name -> translated "use" }
type StackGroupCopy = { group: string; items: Record<string, string> };
export const enStackGroupCopies: StackGroupCopy[] = [
  {
    group: "Production",
    items: {
      React: "UI",
      "react-dom": "Rendering",
      "react-router-dom": "Client-side routing",
      "react-icons": "Icons",
      "@material-tailwind/html": "Material Tailwind HTML",
    },
  },
  {
    group: "Development",
    items: {
      Vite: "Bundler / dev server",
      "@vitejs/plugin-react": "JSX + Fast Refresh",
      "Tailwind CSS": "CSS utilities",
      "@tailwindcss/vite": "Tailwind with Vite",
      oxlint: "Linter",
      "@types/react": "Editor typings",
    },
  },
  {
    group: "Backend & data",
    items: {
      "Node.js / Express": "REST APIs",
      "NestJS + TypeScript": "Enterprise APIs",
      Prisma: "ORM",
      PostgreSQL: "Relational database",
      MongoDB: "Document database",
      "PHP (MVC)": "Academic systems",
    },
  },
  {
    group: "Mobile, desktop & quality",
    items: {
      Capacitor: "Android app (WebView)",
      "Java + ML Kit": "Native bridge and scanner",
      Electron: "Desktop app",
      Playwright: "E2E tests in 3 browsers",
      k6: "Load testing",
      "SCRUM / XP": "Methodology",
    },
  },
];

export const enSkillNames: Record<string, string> = {
  "Arquitectura e infraestructura": "Architecture & infrastructure",
};

type ProjectCopy = Pick<
  Project,
  "type" | "ownership" | "desc" | "role" | "problem" | "approach" | "features" | "outcomes"
>;

export const enProjectCopies: Record<string, ProjectCopy> = {
  cargootruck: {
    type: "Web + Android",
    ownership: "Personal project",
    desc: "A platform that matches outbound freight trips with return loads, with identity verification and document KYC, backhaul matching, pool booking, bookings + escrow, GPS + PostGIS and live tracking. Web app + Android app.",
    role: "Creator and sole developer",
    problem:
      'An outbound trip ends empty: the truck comes back with no paid cargo, and moving freight requires verifiable trust between strangers. Vision: "Move freight along the most complete route, not the shortest. Pair every outbound trip with its return leg, with verifiable trust, to cut empty kilometres and increase income without sacrificing safety. A single source of truth (authoritative backend), real identity (ID card + tax ID + KYC), money in cents + escrow, web + Android app, everything auditable and humans always in control."',
    approach: [
      "A single source of truth: authoritative backend with Clean Architecture / light DDD (framework-free domain); every operation is validated on the server.",
      "Backhaul matching: return legs are paired with available cargo within free kg/m³, using PostGIS GEOGRAPHY SRID 4326 and ST_Distance on PostgreSQL 16 + PostGIS 3.4.",
      "Real identity: Venezuelan ID card V/E checked against api.cedula.com.ve, tax ID J/G/P against the SENIAT registry (human CAPTCHA, no bypass) and KYC documents with ADMIN review.",
      "Bookings + escrow: atomic bookings with SELECT … FOR UPDATE, transactional outbox → BullMQ, an 11-state trip machine and money as integer cents / NUMERIC(14,2), never floats.",
      "Consistency and auditability: multi-tenancy (companyId per tax ID), JWT in an HttpOnly cookie, versioned SQL migrations with SHA-256 checksums and domain events.",
      "Real time and mobile: GPS + Socket.IO + MQTT for live tracking; Android app with Capacitor/WebView on top of the same frontend.",
      "Humans always in control: nothing automatic skips verification; external services degrade to MANUAL/PENDING review.",
    ],
    features: [
      "Outbound-to-return trip matching (backhaul matching)",
      "Pool booking",
      "Bookings + escrow (35% balance paid in advance on the net amount)",
      "Identity verification and document KYC (ID card + tax ID + ADMIN review)",
      "GPS + PostGIS, live tracking and /operations/snapshot",
      "Fleet management: companies, drivers and vehicles",
      "11-state trip machine with complete-delivery-with-pod",
      "Multi-tenancy, HttpOnly JWT, audit trail and money in cents",
      "Web app + Android app",
    ],
    outcomes: [
      {
        value: "Outbound + return",
        label: "pairs every trip with its return leg to cut empty kilometres",
      },
      { value: "Real KYC", label: "ID card + tax ID + verified documents" },
      { value: "Cents", label: "exact money + escrow, never floats" },
      { value: "359", label: "automated tests (333 backend + 26 frontend)" },
    ],
  },
  windytech: {
    type: "Website",
    ownership: "Personal project",
    desc: "A Spanish-language site for Windytech, built with Astro and custom CSS. It's a services-only site: SEO, GEO, automation (WhatsApp Business), page and website creation, landing pages and custom software. It includes an admin panel, live data and navigation with smooth transitions.",
    role: "Creator and sole developer",
    problem:
      "A service business needs a Spanish-language website that clearly explains what it offers and turns visits into quotes, without the distractions of a store: no product catalogue, cart, customer accounts or eBay integration. It also needs visibility in search engines and generative engines (SEO + GEO), WhatsApp Business automation and a panel to manage content with live data.",
    approach: [
      "Astro 7 with custom CSS, no heavy UI frameworks; Spanish-language site with centralized content and SSR via @astrojs/node.",
      "Services-only site: SEO, GEO, automation (WhatsApp Business), page and website creation, landing pages and custom software.",
      "SEO/GEO built in: technical SEO, canonical URLs, JSON-LD, sitemap, seo:check, IndexNow, robots.txt, llms.txt and llms-full.txt.",
      "Admin panel (/admin) with live data and lightweight client-side JS.",
      "Persistence with Drizzle ORM on PostgreSQL; security headers and middleware.",
      "Navigation with smooth transitions and responsive design per device.",
    ],
    features: [
      "SEO and search engine visibility",
      "GEO: visibility in generative engines",
      "WhatsApp Business automation and bots",
      "Web pages and website creation",
      "Landing pages",
      "Custom software",
      "Admin panel",
      "Live data",
      "Navigation with smooth transitions",
    ],
    outcomes: [
      { value: "6", label: "combinable service lines" },
      { value: "Astro", label: "fast Spanish-language site with custom CSS" },
      { value: "SEO + GEO", label: "search engines and generative engines" },
      { value: "Panel", label: "admin management and live data" },
    ],
  },
  gestorpos: {
    type: "Desktop + Web",
    ownership: "Personal project",
    desc: "My offline-first POS and inventory SaaS: payments in USD and VES, atomic transactions and per-company roles.",
    role: "Creator and sole developer",
    problem:
      "A shop needs to take payments and control its inventory even when the internet goes down, in a country where customers pay in bolívares but prices are set in dollars.",
    approach: [
      "Multi-company from the data model: each business sees only its own products, sales and users, on the same deployment.",
      "Offline-first: a sale is recorded on the seller's machine and syncs when connectivity returns, with client-generated IDs so a retry can't duplicate a sale.",
      "Base prices in dollars, payment in bolívares with the exchange rate stored alongside the sale, so a receipt doesn't change value later.",
      "Atomic transactions: one sale deducts inventory, records the payment and writes the cash ledger entry in the same PostgreSQL transaction.",
      "JWT sessions with distinct roles for cashier, admin and owner.",
    ],
    features: [
      "Point of sale with cart, discounts and returns",
      "Inventory with stock control and alerts",
      "Sales reports by user, shift and payment method",
      "Roles and permissions per company",
      "Desktop client with Electron",
    ],
    outcomes: [
      { value: "Offline", label: "the register keeps taking payments without internet" },
      { value: "USD + VES", label: "payments in two currencies with the rate saved" },
      { value: "22", label: "unit tests of the business logic" },
      { value: "3", label: "browsers covered in Playwright" },
    ],
  },
  "gestorpos-app": {
    type: "Android",
    ownership: "Personal project",
    desc: "My Android app with an ML Kit barcode scanner and self-updating APK verified with SHA-256 and a signature.",
    role: "Creator and sole developer",
    problem:
      "The seller needs to charge and scan at the counter, phone in hand, without depending on an app store to get updates.",
    approach: [
      "Capacitor on top of the same POS web interface: the logic is reused and only what the web can't do is added.",
      "Native Java bridge for the camera: ML Kit reads the code on the device, without uploading the image to a server.",
      "Automatic APK updates with DownloadManager, verifying SHA-256 and the signature before installing.",
    ],
    features: [
      "Barcode scanner with ML Kit",
      "Verified self-updating APK (SHA-256 + signature)",
      "Same sales and sync logic as the desktop app",
      "Works on the seller's phone, not just at the register",
    ],
    outcomes: [
      { value: "Native", label: "camera and files via a Java bridge" },
      { value: "No store", label: "verified self-update" },
      { value: "1 codebase", label: "the same POS on web, desktop and mobile" },
    ],
  },
  biomed: {
    type: "Web",
    ownership: "Personal project",
    desc: "My own platform for managing a biomedical equipment repair workshop.",
    role: "Creator and sole developer",
    problem:
      "A biomedical equipment workshop tracked repairs outside any system: knowing which device came in, what was done and its status depended on each technician's memory.",
    approach: [
      "React frontend with Tailwind, Node/Express API and document storage in MongoDB, which fits equipment records with different fields depending on the device type.",
      "Work orders with statuses, so tracking is part of the workflow rather than a separate report.",
    ],
    features: [
      "A record per device with its history",
      "Work orders with statuses and an assigned technician",
      "Workshop view: what's being repaired and what's ready",
      "Responsive interface to use at the workbench",
    ],
    outcomes: [
      { value: "History", label: "full traceability for every device" },
      { value: "Statuses", label: "in repair, pending and delivered" },
      { value: "Web", label: "accessible from any workshop device" },
    ],
  },
  uptp: {
    type: "Desktop + Web",
    ownership: "Personal project",
    desc: "My own university academic management system: reports, grade sheets and degrees.",
    role: "Creator and sole developer",
    problem:
      "A university's reports, grade sheets and degrees had to agree with each other, with academic-cycle dates that can't be moved.",
    approach: [
      "PHP with the MVC pattern on PostgreSQL and Bootstrap in the interface, keeping report logic separate from the rest of the system.",
      "Small releases with SCRUM and XP: changes shipped without stopping the service during grade sheet and degree weeks.",
    ],
    features: [
      "Reports by subject, section and term",
      "Grade sheets with assessment closure",
      "Degree management",
      "Roles per department",
    ],
    outcomes: [
      { value: "No downtime", label: "changes shipped during the academic cycle" },
      { value: "Reports", label: "grade sheets and degrees from the same data" },
      { value: "3 years", label: "keeping the system in production" },
    ],
  },
  "plataforma-medica": {
    type: "Web",
    ownership: "Personal project",
    desc: "My own medical platform with a React frontend and a Node API.",
    role: "Creator and sole developer",
    problem:
      "To build a medical platform with a React frontend and a Node API, deployed independently from the rest of the systems.",
    approach: [
      "React frontend with Tailwind and a Node/Express API on MongoDB, separating the interface from the service so each can be deployed on its own.",
      "Session authentication on the API and platform data served only to users with a valid session.",
    ],
    features: [
      "React frontend with Tailwind",
      "Node/Express API with sessions",
      "Independent deployment on Vercel",
      "Document database in MongoDB",
    ],
    outcomes: [
      { value: "2 pieces", label: "frontend and API deployable separately" },
      { value: "Session", label: "controlled access to the data" },
      { value: "Vercel", label: "continuous publishing" },
    ],
  },
};

// Keyed by the original (Spanish) company value from experience[].
export const enExperienceCopies: Record<string, { role: string; text: string }> = {
  "GestorPOS (proyecto propio)": {
    role: "Creator and sole developer",
    text: "Multi-tenant POS SaaS with React, Node, Prisma and PostgreSQL; Android app with Capacitor; 22 unit tests, Playwright and k6.",
  },
  "Proyectos propios": {
    role: "Full-Stack Web Developer",
    text: "Next.js with SSR/ISR, NestJS + TypeScript APIs, PostgreSQL/MongoDB and Tailwind CSS.",
  },
  "UPTP Juan de Jesús Montilla": {
    role: "Academic Systems Developer",
    text: "PHP + MVC + PostgreSQL + Bootstrap; reports, grade sheets and degrees with SCRUM/XP.",
  },
  MPPP: {
    role: "Full-Stack Web Developer",
    text: "A citizen appointment management platform built with Node.js and PostgreSQL.",
  },
  "Compu-Ofertas": {
    role: "IT Support & Infrastructure Technician",
    text: "Infrastructure and an internal inventory system with Node.js, Express and PostgreSQL.",
  },
};

export const enEducationCopy = {
  degree: "Computer Engineering",
  languages: "Languages: native Spanish, conversational English.",
};

export const enCertificationCopies: Record<
  string,
  { kind: string; summary: string; dates: string }
> = {
  "valenvalley-2026": {
    kind: "Certificate of attendance",
    summary:
      "A 26-hour team hackathon: idea, prototype and demo. I took part with the Bit & Byte team.",
    dates: "21 – 22 Nov 2026 · 26 hours",
  },
};
