export type Lang = "en" | "es";

export const SECTIONS = ["home", "projects", "experience", "about", "contact"] as const;
export type SectionId = (typeof SECTIONS)[number];
export type Localized<T> = Record<Lang, T>;

export const profile = {
  name: "Nicolás Cáceres",
  email: "ncaceres.p04@gmail.com",
  github: "https://github.com/Nios-V",
  linkedin: "https://www.linkedin.com/in/nicolascaceresparra/",
  handle: "~/nicolas",
  tools: ["TypeScript", "React", "Angular", "Node.js", ".NET", "Go", "PostgreSQL", "Docker"],
  cvUrl: "",
};

export type UI = typeof en;

const en = {
  nav: {
    home: "Home",
    projects: "Projects",
    experience: "Experience",
    about: "About",
    contact: "Contact",
  },
  home: {
    kicker: "hello, world — I'm",
    title: "Software Engineer",
    intro: "Building thoughtful software, solving complex problems and exploring new technologies.",
    scroll: "Scroll to explore",
  },
  projects: {
    kicker: "01 / selected work",
    heading: "Things I've built",
    problem: "Problem & context",
    role: "My role",
    decisions: "Technical decisions",
    stack: "Stack",
    architecture: "Architecture",
    repo: "Repository",
    demo: "Live demo",
  },
  experience: {
    kicker: "02 / the journey",
    heading: "Where I've worked",
    responsibilities: "Responsibilities",
    contributions: "Contributions",
    present: "Present",
  },
  about: {
    kicker: "03 / beyond the code",
    heading: "A little about me",
    background:
      "I'm a software engineer who likes the whole journey of a product: from a messy problem on a whiteboard to code running quietly in production.",
    labels: {
      approach: "How I solve problems",
      interests: "Engineering interests",
      tools: "Tools I enjoy",
      explore: "Want to explore",
      looking: "What I'm looking for",
    },
    approach:
      "I try to understand the problem before reaching for a solution. I like small steps, honest trade-offs, and leaving code a bit clearer than I found it.",
    interests: ["Distributed systems", "Developer tooling", "Real-time collaboration"],
    explore: ["Rust", "Local-first software", "Applied machine learning"],
    looking:
      "A team that cares about craft and people, where I can own meaningful problems and keep learning.",
  },
  contact: {
    kicker: "04 / end of the dive",
    heading: "Let's build something together",
    text: "You made it to the bottom of the sea. If you have an idea, a role or just a question, my inbox is open.",
    bubble: "thanks for swimming by!",
    email: "Email me",
    cv: "Download CV",
    footer: "Made with curiosity and a lot of tentacles.",
  },
  a11y: {
    language: "Language",
    menu: "Open menu",
    close: "Close menu",
    external: "opens in a new tab",
    octopus: "An animated ASCII art octopus that follows you through the site",
  },
};

const es: UI = {
  nav: {
    home: "Inicio",
    projects: "Proyectos",
    experience: "Experiencia",
    about: "Acerca de",
    contact: "Contacto",
  },
  home: {
    kicker: "hola, mundo — soy",
    title: "Ingeniero de Software",
    intro:
      "Construyendo software pensado, resolviendo problemas complejos y explorando nuevas tecnologías.",
    scroll: "Desplázate para explorar",
  },
  projects: {
    kicker: "01 / trabajo seleccionado",
    heading: "Cosas que he construido",
    problem: "Problema y contexto",
    role: "Mi rol",
    decisions: "Decisiones técnicas",
    stack: "Tecnologías",
    architecture: "Arquitectura",
    repo: "Repositorio",
    demo: "Demo en vivo",
  },
  experience: {
    kicker: "02 / el viaje",
    heading: "Dónde he trabajado",
    responsibilities: "Responsabilidades",
    contributions: "Aportes",
    present: "Actualidad",
  },
  about: {
    kicker: "03 / más allá del código",
    heading: "Un poco sobre mí",
    background:
      "Soy ingeniero de software y me gusta todo el recorrido de un producto: desde un problema desordenado en una pizarra hasta código funcionando tranquilo en producción.",
    labels: {
      approach: "Cómo resuelvo problemas",
      interests: "Intereses técnicos",
      tools: "Herramientas que disfruto",
      explore: "Quiero explorar",
      looking: "Qué estoy buscando",
    },
    approach:
      "Intento entender el problema antes de buscar una solución. Me gustan los pasos chicos, los trade-offs honestos y dejar el código un poco más claro de lo que lo encontré.",
    interests: [
      "Sistemas distribuidos",
      "Herramientas para desarrolladores",
      "Colaboración en tiempo real",
    ],
    explore: ["Rust", "Software local-first", "Machine learning aplicado"],
    looking:
      "Un equipo al que le importen el oficio y las personas, donde pueda hacerme cargo de problemas relevantes y seguir aprendiendo.",
  },
  contact: {
    kicker: "04 / fin de la inmersión",
    heading: "Construyamos algo juntos",
    text: "Llegaste al fondo del mar. Si tienes una idea, un puesto o simplemente una pregunta, escríbeme.",
    bubble: "¡gracias por nadar hasta acá!",
    email: "Escríbeme",
    cv: "Descargar CV",
    footer: "Hecho con curiosidad y muchos tentáculos.",
  },
  a11y: {
    language: "Idioma",
    menu: "Abrir menú",
    close: "Cerrar menú",
    external: "se abre en una nueva pestaña",
    octopus: "Un pulpo ASCII animado que te acompaña por el sitio",
  },
};

export const ui: Record<Lang, UI> = { en, es };
