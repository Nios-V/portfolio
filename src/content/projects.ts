import type { Localized } from "@/content/portfolio";

export type Project = {
  id: string;
  title: string;
  year: string;
  summary: Localized<string>;
  problem: Localized<string>;
  role: Localized<string>;
  decisions: Localized<string[]>;
  stack: string[];
  diagram?: string;
  repo?: string;
  demo?: string;
};

export const projects: Project[] = [
  {
    id: "tidepool",
    title: "Tidepool",
    year: "2025",
    summary: {
      en: "An event-driven order pipeline that keeps several services in sync without tight coupling.",
      es: "Un pipeline de pedidos orientado a eventos que mantiene varios servicios sincronizados sin acoplarlos.",
    },
    problem: {
      en: "Orders touched inventory, billing and notifications through direct calls. One slow service could stall the whole checkout.",
      es: "Los pedidos tocaban inventario, facturación y notificaciones con llamadas directas. Un servicio lento podía frenar todo el checkout.",
    },
    role: {
      en: "Designed the event contracts, built the consumer services and wrote the retry handling.",
      es: "Diseñé los contratos de eventos, construí los servicios consumidores y escribí el manejo de reintentos.",
    },
    decisions: {
      en: [
        "Outbox pattern so events are only published after the database commit.",
        "Idempotent consumers keyed by event id, so retries are always safe.",
      ],
      es: [
        "Patrón outbox para publicar eventos solo después del commit en la base de datos.",
        "Consumidores idempotentes por id de evento, para que los reintentos sean seguros.",
      ],
    },
    stack: ["TypeScript", "Node.js", "PostgreSQL", "RabbitMQ"],
    diagram: `[ checkout ] --> ( outbox ) --> [ broker ]
                                    |
               +--------------------+-------------------+
               v                    v                   v
         [ inventory ]        [ billing ]      [ notifications ]`,
    repo: "https://github.com/Nios-V",
  },
  {
    id: "inkwell",
    title: "Inkwell",
    year: "2024",
    summary: {
      en: "A collaborative markdown editor where several people can write in the same document at once.",
      es: "Un editor de markdown colaborativo donde varias personas pueden escribir en el mismo documento a la vez.",
    },
    problem: {
      en: "Teams were passing drafts back and forth and losing changes.",
      es: "Los equipos se pasaban borradores y perdían cambios.",
    },
    role: {
      en: "Built the editor front end, the sync layer and offline support.",
      es: "Construí el frontend del editor, la capa de sincronización y el soporte offline.",
    },
    decisions: {
      en: [
        "CRDTs to merge edits without a central lock.",
        "Local-first storage so writing never waits on the network.",
      ],
      es: [
        "CRDTs para fusionar cambios sin un bloqueo central.",
        "Almacenamiento local-first para que escribir nunca dependa de la red.",
      ],
    },
    stack: ["React", "TypeScript", "Yjs", "WebSockets"],
    demo: "https://github.com/Nios-V",
  },
];
