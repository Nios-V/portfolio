import type { Localized } from "@/content/portfolio";

export type Job = {
  company: string;
  role: Localized<string>;
  start: string;
  end?: string;
  responsibilities: Localized<string[]>;
  contributions: Localized<string[]>;
  stack: string[];
};

export const experience: Job[] = [
  {
    company: "Voultech",
    role: { en: "Software Engineer", es: "Ingeniero de Software" },
    start: "2026",
    responsibilities: {
      en: [
        "Build and maintain product features end to end.",
        "Review code and help shape technical decisions.",
      ],
      es: [
        "Construir y mantener funcionalidades de punta a punta.",
        "Revisar código y ayudar a definir decisiones técnicas.",
      ],
    },
    contributions: {
      en: ["Describe a meaningful contribution here."],
      es: ["Describe aquí un aporte importante."],
    },
    stack: ["TypeScript", "Angular", ".NET", "SQL Server"],
  },
  {
    company: "Megamedia",
    role: { en: "Junior Software Engineer", es: "Ingeniero de Software Junior" },
    start: "2024",
    end: "2026",
    responsibilities: {
      en: ["Developed internal tools and APIs.", "Wrote tests and improved documentation."],
      es: ["Desarrollé herramientas internas y APIs.", "Escribí tests y mejoré la documentación."],
    },
    contributions: {
      en: ["Describe a meaningful contribution here."],
      es: ["Describe aquí un aporte importante."],
    },
    stack: ["TypeScript", "React", "Node.js", "PostgreSQL", "Kubernetes"],
  },
];