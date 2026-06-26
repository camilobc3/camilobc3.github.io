import imgGestion from '../assets/projects/Gestion académica.png';
import imgGrafos from '../assets/projects/teoria de grafos.png';
import imgAeropuertos from '../assets/projects/Gestión de aeropuertos (Teoria de grafos).png';
import imgReportes from '../assets/projects/reportes territoriales.png';
import reactLogo from '../assets/logos/React-logo.svg?raw';
import angularLogo from '../assets/logos/Angular-logo.svg?raw';
import pythonLogo from '../assets/logos/Python-logo.svg?raw';

export const projects = [
	{
		title: "Gestión Académica",
		description: "Plataforma para la administración de notas, horarios y matrículas académicas.",
		ctaText: "Ver en GitHub",
		ctaLink: "https://github.com/camilobc3",
		image: imgGestion,
		techs: [reactLogo],
	},
	{
		title: "Teoría de Grafos",
		description: "Implementación de algoritmos de teoría de grafos con aplicaciones interactivas.",
		ctaText: "Ver video",
		ctaLink: "https://youtu.be/A5wsd2QpFpw",
		image: imgGrafos,
		techs: [pythonLogo],
	},
	{
		title: "Gestión de Aeropuertos",
		description: "Sistema de gestión aeroportuaria basado en teoría de grafos para optimizar rutas.",
		ctaText: "Ver video",
		ctaLink: "https://youtu.be/mp7v7MASsD0",
		image: imgAeropuertos,
		techs: [pythonLogo],
	},
	{
		title: "Reportes Territoriales",
		description: "Aplicación para la generación y visualización de reportes territoriales y datos geoespaciales.",
		ctaText: "Ver en GitHub",
		ctaLink: "https://github.com/camilobc3",
		image: imgReportes,
		techs: [angularLogo],
	},
];