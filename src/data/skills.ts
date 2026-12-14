export const skills = [
  {
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/></svg>`,
    title: "Diseño y arquitectura de software",
    id: "arquitectura",
    technologies: ["Requerimientos", "Diseño", "Desarrollo", "Pruebas", "Mantenimiento"],
    description: "Organizo proyectos de software con un enfoque integral que abarca todas las etapas del desarrollo: análisis de requerimientos, diseño, desarrollo, pruebas y mantenimiento.",
  },
  {
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>`,
    title: "Desarrollo Frontend",
    id: "frontend",
    technologies: ["Angular", "React", "Astro", "Tailwind CSS"],
    description: "Desarrollo interfaces modernas y responsivas con Angular, React y Astro, enfocándome en la experiencia de usuario, la organización del código y la funcionalidad del proyecto.",
  },
  {
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>`,
    title: "Desarrollo backend",
    id: "backend",
    technologies: ["Spring Boot", "NestJS", "APIs REST", "MCP"],
    description: "Desarrollo soluciones backend con Spring Boot y NestJS, trabajando con APIs REST y MCP (Model Context Protocol). Soy flexible y me adapto a nuevas tecnologías según las necesidades de cada proyecto.",
  },
  {
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>`,
    title: "Automatización con agentes de IA",
    id: "automatizacion",
    technologies: ["Agentes de IA", "Automatización de procesos", "Evaluación responsable"],
    description: "Automatizo y desarrollo procesos mediante agentes de inteligencia artificial, con un uso responsable y alto criterio técnico para evaluar sus resultados y asegurar la calidad de las soluciones.",
  },
  {
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="7" rx="2"/><rect x="3" y="14" width="18" height="7" rx="2"/><path d="M7 6.5h.01M7 17.5h.01M11 6.5h6M11 17.5h6M12 10v4"/></svg>`,
    title: "Contenerización y despliegue",
    id: "despliegue",
    technologies: ["Docker", "Docker Compose", "Nginx", "Redes", "Volúmenes", "Microservicios"],
    description: "Tengo experiencia en la contenerización y el despliegue de aplicaciones con Docker y Docker Compose, la configuración de redes, volúmenes y entornos de microservicios, y la integración de servicios mediante Nginx como proxy inverso.",
  },
];

export type Skill = (typeof skills)[number];

