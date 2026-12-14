import jobIconRaw from '../assets/icons/job-title-icon.svg?raw';
import companyIconRaw from '../assets/icons/company-icon.svg?raw';
import locationIconRaw from '../assets/icons/location-icon.svg?raw';
import { sanitizeToOutline } from '../lib/svg';

export const workIcons = {
  job: sanitizeToOutline(jobIconRaw, 15),
  company: sanitizeToOutline(companyIconRaw, 15),
  location: sanitizeToOutline(locationIconRaw, 15),
};

export const work = [
  {
    title: "Monitor académico de técnicas de programación",
    startDate: "2025-07-01",
    endDate: "2026-06-11",
    company: "Universidad de Caldas",
    region: "Manizales, Colombia",
    description:
      "Apoyo académico en fundamentos de programación y algoritmos, abordando temas como pilas, colas, recursividad, backtracking y algoritmos de ordenamiento, mediante asesorías y ejercicios prácticos.",
    technologies: [
      "Pilas",
      "Colas",
      "Recursividad",
      "Backtracking",
      "Algoritmos de ordenamiento",
      "Java",
      "Python",
    ],
  },
  {
    title: "Monitor académico de estructuras de datos",
    startDate: "2026-08-10",
    endDate: null,
    company: "Universidad de Caldas",
    region: "Manizales, Colombia",
    description:
      "Apoyo académico en estructuras de datos avanzadas, abordando temas como árboles, grafos y autómatas deterministas y no deterministas, mediante asesorías y ejercicios prácticos.",
    technologies: [
      "Árboles",
      "Grafos",
      "Autómatas deterministas",
      "Autómatas no deterministas",
      "Java",
      "Python",
    ],
  },
];

export type WorkItem = (typeof work)[number];

