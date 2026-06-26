export const studies = [
  {
    title: "Técnico Profesional en Programación de Computadores",
    institution: "Universidad Autónoma de Manizales",
    description:
      "Web/Multimedia Management and Webmaster. Formación en fundamentos de programación, desarrollo web y gestión de contenidos multimedia.",
    tags: ["Programación", "Desarrollo Web", "Multimedia"],
  },
  {
    title: "Estudiante de Ingeniería de Sistemas",
    institution: "Universidad de Caldas",
    description:
      "Enfocado en la solución de problemas, diseño y automatización con software, con formación en estructuras de datos, algoritmos y desarrollo de aplicaciones.",
    tags: ["Ingeniería de Sistemas", "Algoritmos", "Automatización"],
  },
];

export type StudyItem = (typeof studies)[number];

