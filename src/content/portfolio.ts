export type Lang = "en" | "es";

export const profile = {
  name: "Nicolás Cáceres",
  email: "ncaceres.p04@gmail.com",
  github: "https://github.com/Nios-V",
  linkedin: "https://www.linkedin.com/in/nicolascaceresparra/",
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
  a11y: {
    language: "Language",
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
  a11y: {
    language: "Idioma",
  },
};

export const ui: Record<Lang, UI> = { en, es };
