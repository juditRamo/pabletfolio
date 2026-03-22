export const translations = {
  en: {
    nav: {
      experience: "Experience",
      skills: "Skills",
      projects: "Projects",
      education: "Education",
      contact: "Contact",
    },
    hero: {
      greeting: "Hi, I'm",
      name: "Pablo Iraburu",
      title: "Frontend Lead",
      tagline:
        "Senior Frontend Engineer with 6+ years building scalable SaaS platforms in React & TypeScript. Tech Lead supervising 5+ engineers focused on performance, scalability and automations.",
      cta_linkedin: "LinkedIn",
      cta_email: "Get in touch",
    },
    experience: {
      title: "Experience",
      roles: [
        {
          company: "Harmonix",
          position: "Frontend Lead",
          period: "2022 — Present",
          bullets: [
            "Designed architecture and delivery across web, mobile, and Chrome extension products",
            "Managed 5-10 frontend devs, driving production bug rates to near-zero while maintaining 80% hands-on coding",
            "Hired 3 engineers alongside CTO",
            "Designed and maintained a Turborepo monorepo (web & Chrome extension shared packages)",
            "Built shared component library and business-logic packages from scratch",
            "Led full React 17→19 migration including all dependent library updates across the monorepo",
            "Implemented HMR effectively reducing rebuild time from 140s to 3s; cut bundle size by 45%",
            "Replaced DOM polling (30 queries/sec) with MutationObserver — cutting memory usage 50%",
            "Built Chrome extension for real-time LinkedIn/Salesforce DOM scraping with auto-prefilled lead forms",
            "Built and maintained React Native Expo app (Android & iOS) with automated changelog and staged deployments",
            "Built automation layer integrating Linear API with CI pipelines easing feature status tracking",
            "Implemented LLM-based internal tooling (code review assist, changelog generation)",
          ],
        },
        {
          company: "Bloobirds",
          position: "Frontend Developer",
          period: "2020 — 2022",
          bullets: [
            "Led platform-wide filtering system refactor with scalable abstraction supporting 100+ fields with multiple match types",
            "Introduced a custom stepped modal managed by a state machine described by backend configuration",
            "Developed dynamic form management feature handling different data-types and validation",
          ],
        },
        {
          company: "Bloobirds",
          position: "QA Engineer — Automation",
          period: "2019 — 2021",
          bullets: [
            "Built automated testing infrastructure covering E2E and backend (Cypress, Protractor, Behave)",
            "Developed a foundation that informed reliability-first approach to frontend architecture",
          ],
        },
      ],
    },
    skills: {
      title: "Skills",
      categories: [
        {
          name: "Frontend & Architecture",
          items: [
            "React",
            "TypeScript",
            "JavaScript",
            "Vite",
            "Turborepo",
            "Monorepos",
            "Storybook",
            "Component Libraries",
            "SWR",
            "React Query",
            "Recoil",
            "Zustand",
          ],
        },
        {
          name: "Testing & Backend",
          items: [
            "Cypress",
            "Protractor",
            "TDD",
            "Node.js",
            "Express",
            "MongoDB",
            "Supabase",
          ],
        },
        {
          name: "DevOps & Tooling",
          items: ["GitHub Actions", "Linear", "LLM tooling"],
        },
        {
          name: "Mobile",
          items: ["React Native", "Expo"],
        },
      ],
    },
    projects: {
      title: "Projects",
      items: [
        {
          name: "AI Media Recommendation Platform",
          description:
            "Production-grade React, Express, Supabase platform with LLM-powered chat and external API querying infrastructure. Built for public-release scalability.",
          tech: ["React", "Express", "Supabase", "LLM", "API Integration"],
        },
      ],
    },
    education: {
      title: "Education",
      items: [
        {
          degree: "Master in Full Stack Development",
          school: "Nuclio Digital School",
        },
        {
          degree: "Mechanical Engineering",
          school: "Degree",
        },
      ],
    },
    footer: {
      contact: "Contact",
      email: "lopeziraburu@gmail.com",
      phone: "+34 620 474 395",
      copyright: "Pablo Iraburu. All rights reserved.",
    },
  },
  es: {
    nav: {
      experience: "Experiencia",
      skills: "Habilidades",
      projects: "Proyectos",
      education: "Formación",
      contact: "Contacto",
    },
    hero: {
      greeting: "Hola, soy",
      name: "Pablo Iraburu",
      title: "Frontend Lead",
      tagline:
        "Ingeniero Frontend Senior con más de 6 años construyendo plataformas SaaS escalables en React y TypeScript. Tech Lead supervisando a más de 5 ingenieros, enfocado en rendimiento, escalabilidad y automatizaciones.",
      cta_linkedin: "LinkedIn",
      cta_email: "Contactar",
    },
    experience: {
      title: "Experiencia",
      roles: [
        {
          company: "Harmonix",
          position: "Frontend Lead",
          period: "2022 — Presente",
          bullets: [
            "Diseñé la arquitectura y entrega para productos web, móvil y extensión de Chrome",
            "Gestioné 5-10 desarrolladores frontend, reduciendo bugs en producción a casi cero manteniendo un 80% de código hands-on",
            "Contraté a 3 ingenieros junto con el CTO",
            "Diseñé y mantuve un monorepo Turborepo (paquetes compartidos entre web y extensión Chrome)",
            "Construí librería de componentes compartidos y paquetes de lógica de negocio desde cero",
            "Lideré migración completa de React 17→19 incluyendo todas las actualizaciones de librerías dependientes",
            "Implementé HMR reduciendo el tiempo de rebuild de 140s a 3s; reduje el tamaño del bundle un 45%",
            "Reemplacé DOM polling (30 consultas/seg) con MutationObserver — reduciendo uso de memoria un 50%",
            "Construí extensión Chrome para scraping en tiempo real de LinkedIn/Salesforce con formularios auto-rellenados",
            "Construí y mantuve app React Native Expo (Android e iOS) con changelog automatizado y despliegues escalonados",
            "Construí capa de automatización integrando Linear API con pipelines CI para seguimiento de features",
            "Implementé herramientas internas basadas en LLM (asistente de code review, generación de changelog)",
          ],
        },
        {
          company: "Bloobirds",
          position: "Frontend Developer",
          period: "2020 — 2022",
          bullets: [
            "Lideré refactorización del sistema de filtrado con abstracción escalable soportando más de 100 campos con múltiples tipos de coincidencia",
            "Introduje un modal por pasos personalizado gestionado por una máquina de estados descrita por configuración del backend",
            "Desarrollé funcionalidad de gestión de formularios dinámicos con diferentes tipos de datos y validación",
          ],
        },
        {
          company: "Bloobirds",
          position: "QA Engineer — Automatización",
          period: "2019 — 2021",
          bullets: [
            "Construí infraestructura de testing automatizado cubriendo E2E y backend (Cypress, Protractor, Behave)",
            "Desarrollé una base que informó un enfoque reliability-first en la arquitectura frontend",
          ],
        },
      ],
    },
    skills: {
      title: "Habilidades",
      categories: [
        {
          name: "Frontend y Arquitectura",
          items: [
            "React",
            "TypeScript",
            "JavaScript",
            "Vite",
            "Turborepo",
            "Monorepos",
            "Storybook",
            "Component Libraries",
            "SWR",
            "React Query",
            "Recoil",
            "Zustand",
          ],
        },
        {
          name: "Testing y Backend",
          items: [
            "Cypress",
            "Protractor",
            "TDD",
            "Node.js",
            "Express",
            "MongoDB",
            "Supabase",
          ],
        },
        {
          name: "DevOps y Herramientas",
          items: ["GitHub Actions", "Linear", "LLM tooling"],
        },
        {
          name: "Móvil",
          items: ["React Native", "Expo"],
        },
      ],
    },
    projects: {
      title: "Proyectos",
      items: [
        {
          name: "Plataforma de Recomendación de Medios con IA",
          description:
            "Plataforma de producción con React, Express y Supabase con chat potenciado por LLM e infraestructura de consulta a APIs externas. Construida para escalabilidad de lanzamiento público.",
          tech: ["React", "Express", "Supabase", "LLM", "API Integration"],
        },
      ],
    },
    education: {
      title: "Formación",
      items: [
        {
          degree: "Máster en Desarrollo Full Stack",
          school: "Nuclio Digital School",
        },
        {
          degree: "Ingeniería Mecánica",
          school: "Grado universitario",
        },
      ],
    },
    footer: {
      contact: "Contacto",
      email: "lopeziraburu@gmail.com",
      phone: "+34 620 474 395",
      copyright: "Pablo Iraburu. Todos los derechos reservados.",
    },
  },
} as const;

export type Lang = keyof typeof translations;
export type Translations = (typeof translations)[Lang];
