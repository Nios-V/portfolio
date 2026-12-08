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
        "Build integrations and features for fintech products, end to end.",
        "Support fintech users and clients, solving incidents to keep operations running.",
      ],
      es: [
        "Desarrollo integraciones y funcionalidades para productos fintech, de punta a punta.",
        "Doy soporte a usuarios y clientes fintech, resolviendo incidencias para asegurar la continuidad operativa.",
      ],
    },
    contributions: {
      en: [
        "Integrated electronic tax document (DTE) issuing through an e-invoicing provider's API.",
        "Integrated the Mono payments platform to handle deposits and withdrawals in Colombia.",
        "Delivered real-time financial data over WebSockets.",
        "Built projects for a stockbroker: web dashboards and platform changes that give more visibility into its processes.",
      ],
      es: [
        "Integré la emisión de documentos tributarios electrónicos (DTE) vía API con un proveedor de facturación electrónica.",
        "Integré el sistema de pagos Mono para gestionar aportes y retiros en Colombia.",
        "Implementé la entrega de datos financieros en tiempo real con WebSockets.",
        "Desarrollé proyectos para una corredora de bolsa: paneles web y cambios en su plataforma para dar mayor visibilidad de sus procesos.",
      ],
    },
    stack: ["TypeScript", "Angular", ".NET", "SQL Server", "Azure"],
  },
  {
    company: "Megamedia",
    role: { en: "Programmer Analyst", es: "Analista Programador" },
    start: "2024",
    end: "2026",
    responsibilities: {
      en: [
        "Built and maintained REST APIs for payments and subscriptions.",
        "Integrated payment gateways and external services.",
        "Automated processes with scheduled jobs.",
        "Deployed and managed services on AWS.",
      ],
      es: [
        "Desarrollé y mantuve APIs REST de pagos y suscripciones.",
        "Integré pasarelas de pago y servicios externos.",
        "Automaticé procesos con tareas programadas.",
        "Implementé y gestioné servicios en AWS.",
      ],
    },
    contributions: {
      en: [
        "Added Redis caching to speed up responses and take load off the database.",
        "Optimized SQL queries, improving response times.",
        "Monitored and supported critical services during the 2025 Viña del Mar Festival, keeping them highly available.",
      ],
      es: [
        "Implementé caché con Redis para mejorar el rendimiento y reducir la carga en la base de datos.",
        "Optimicé consultas SQL, mejorando los tiempos de respuesta.",
        "Monitoreé y di soporte a servicios críticos durante el Festival de Viña 2025, asegurando alta disponibilidad.",
      ],
    },
    stack: ["TypeScript", "Python", "React", "Node.js", "PostgreSQL", "Redis", "Kubernetes"],
  },
  {
    company: "Hospital Barros Luco Trudeau",
    role: { en: "Full Stack Developer", es: "Desarrollador Full Stack" },
    start: "2024",
    end: "2024",
    responsibilities: {
      en: [
        "Gathered technical requirements with clinical and administrative teams.",
        "Built frontend and backend features on a client-server architecture.",
      ],
      es: [
        "Levanté requerimientos técnicos junto a las áreas clínicas y administrativas.",
        "Desarrollé frontend y backend bajo una arquitectura cliente-servidor.",
      ],
    },
    contributions: {
      en: ["Built an intranet web app that streamlined internal processes and communication."],
      es: [
        "Construí una intranet web para optimizar procesos internos y la comunicación del hospital.",
      ],
    },
    stack: ["Node.js", "React", "Node.js", "PostgreSQL", "Docker"],
  },
];
