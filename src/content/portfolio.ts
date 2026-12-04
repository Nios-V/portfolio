export type Lang = "en" | "es";

export const SECTIONS = ["home", "projects", "experience", "about", "contact"] as const;
export type SectionId = (typeof SECTIONS)[number];

export const profile = {
  name: "Nicolás Cáceres",
  email: "ncaceres.p04@gmail.com",
  github: "https://github.com/Nios-V",
  linkedin: "https://www.linkedin.com/in/nicolascaceresparra/",
  handle: "~/nicolas",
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
  },
  experience: {
    kicker: "02 / the journey",
    heading: "Where I've worked",
  },
  about: {
    kicker: "03 / beyond the code",
    heading: "A little about me",
  },
  contact: {
    kicker: "04 / end of the dive",
    heading: "Let's build something together",
  },
  a11y: {
    language: "Language",
    menu: "Open menu",
    close: "Close menu",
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
  },
  experience: {
    kicker: "02 / el viaje",
    heading: "Dónde he trabajado",
  },
  about: {
    kicker: "03 / más allá del código",
    heading: "Un poco sobre mí",
  },
  contact: {
    kicker: "04 / fin de la inmersión",
    heading: "Construyamos algo juntos",
  },
  a11y: {
    language: "Idioma",
    menu: "Abrir menú",
    close: "Cerrar menú",
  },
};

export const ui: Record<Lang, UI> = { en, es };
