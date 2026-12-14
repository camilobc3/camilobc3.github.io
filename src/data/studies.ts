import autonomaLogo from '../assets/studies/universidad_autonoma_de_manizales_logo.png';
import caldasLogo from '../assets/studies/Logo_de_la_Universidad_de_Caldas.svg.webp';

export const studies = [
  {
    title: "Técnico Profesional en Programación de Computadores",
    institution: "Universidad Autónoma de Manizales",
    logo: autonomaLogo,
    description:
      "Web/Multimedia Management and Webmaster. Formación en fundamentos de programación, desarrollo web y gestión de contenidos multimedia.",
    tags: ["Programación", "Desarrollo Web", "Multimedia"],
  },
  {
    title: "Estudiante de Ingeniería de Sistemas",
    institution: "Universidad de Caldas",
    logo: caldasLogo,
    description:
      "Enfocado en la solución de problemas, diseño y automatización con software, con formación en estructuras de datos, algoritmos y desarrollo de aplicaciones.",
    tags: ["Ingeniería de Sistemas", "Algoritmos", "Automatización"],
  },
];

export type StudyItem = (typeof studies)[number];

