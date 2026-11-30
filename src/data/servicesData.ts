/**
 * CATÁLOGO ESTRUCTURADO DE SERVICIOS - MELERIA
 * 
 * Contiene las 7 categorías principales de servicios, descripciones y sub-servicios.
 */

export interface ServiceItem {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  iconName: string;
  subservices: string[];
  isEmergencyCategory: boolean;
  targetAudience: ("particulares" | "comunidades" | "empresas")[];
}

export const SERVICES_CATALOG: ServiceItem[] = [
  {
    id: "serv-reformas",
    slug: "reformas-construccion",
    title: "Reformas y Construcción",
    shortDescription:
      "Transformamos tu espacio con acabados de primera calidad, albañilería, obras integrales y parciales para viviendas y locales.",
    iconName: "HardHat",
    subservices: [
      "Reformas integrales de viviendas",
      "Reformas parciales (cocinas y baños)",
      "Trabajos de albañilería y tabiquería",
      "Construcción y rehabilitación",
      "Renovación y adecuación de locales comerciales",
      "Remodelación y redistribución de espacios",
    ],
    isEmergencyCategory: false,
    targetAudience: ["particulares", "empresas"],
  },
  {
    id: "serv-electricidad",
    slug: "electricidad",
    title: "Electricidad",
    shortDescription:
      "Instalaciones seguras, cuadros eléctricos, boletines y atención prioritaria para la reparación de averías y cortocircuitos.",
    iconName: "Zap",
    subservices: [
      "Instalaciones eléctricas completas en baja tensión",
      "Reparación de averías y cortocircuitos urgentes",
      "Renovación de cuadros eléctricos y diferenciales",
      "Iluminación LED y ahorro energético",
      "Mantenimiento eléctrico para locales y fincas",
      "Boletines y dictámenes eléctricos",
    ],
    isEmergencyCategory: true,
    targetAudience: ["particulares", "comunidades", "empresas"],
  },
  {
    id: "serv-fontaneria",
    slug: "fontaneria",
    title: "Fontanería",
    shortDescription:
      "Solución inmediata a fugas de agua, roturas de tuberías, sustitución de sanitarios y redes de fontanería sanitaria.",
    iconName: "Droplet",
    subservices: [
      "Reparación urgente de fugas y reventones",
      "Localización y reparación de humedades",
      "Instalaciones completas de fontanería",
      "Sustitución y montaje de grifería y sanitarios",
      "Mantenimiento y cambio de bajantes comunitarias",
      "Desatascos y reparaciones de tuberías",
    ],
    isEmergencyCategory: true,
    targetAudience: ["particulares", "comunidades", "empresas"],
  },
  {
    id: "serv-pintura",
    slug: "pintura",
    title: "Pintura y Acabados",
    shortDescription:
      "Pintura decorativa e industrial para interiores y exteriores, alisado de paredes y renovación integral de superficies.",
    iconName: "Paintbrush",
    subservices: [
      "Pintura interior de viviendas y oficinas",
      "Pintura exterior y fachadas",
      "Eliminación de gotelé y alisado de paredes",
      "Tratamiento antimoho e impermeabilizaciones",
      "Pintura para porterías y cajas de escalera comunitarias",
      "Acabados decorativos y esmaltados",
    ],
    isEmergencyCategory: false,
    targetAudience: ["particulares", "comunidades", "empresas"],
  },
  {
    id: "serv-carpinteria",
    slug: "carpinteria",
    title: "Carpintería",
    shortDescription:
      "Instalación y ajuste de puertas, armarios a medida, suelos laminados y tarimas de alta resistencia.",
    iconName: "Hammer",
    subservices: [
      "Instalación de puertas de paso y blindadas",
      "Montaje de suelos laminados, parqué y tarimas",
      "Armarios empotrados y módulos a medida",
      "Ajustes de carpintería y cambio de cerraduras/herrajes",
      "Carpintería de aluminio y PVC",
    ],
    isEmergencyCategory: false,
    targetAudience: ["particulares", "empresas"],
  },
  {
    id: "serv-climatizacion",
    slug: "climatizacion",
    title: "Climatización",
    shortDescription:
      "Instalación, mantenimiento y reparación de sistemas de aire acondicionado y bombas de calor para máximo confort térmico.",
    iconName: "Wind",
    subservices: [
      "Instalación de splits y sistemas multisplit",
      "Climatización por conductos para viviendas y oficinas",
      "Carga de gas y reparación de fugas térmicas",
      "Mantenimiento preventivo y limpieza de filtros/baterías",
      "Bombas de calor y sistemas de alta eficiencia",
    ],
    isEmergencyCategory: false,
    targetAudience: ["particulares", "empresas"],
  },
  {
    id: "serv-mantenimiento",
    slug: "mantenimiento-integral",
    title: "Mantenimiento y Reparaciones Generales",
    shortDescription:
      "Servicio multioficio continuo para viviendas, comunidades de propietarios, oficinas y locales comerciales.",
    iconName: "Wrench",
    subservices: [
      "Planes de mantenimiento para comunidades de propietarios",
      "Mantenimiento preventivo y correctivo para oficinas",
      "Atención rápida para locales comerciales y comercios",
      "Reparaciones varias y mantenimiento general de viviendas",
      "Coordinación integral de gremios con un único interlocutor",
    ],
    isEmergencyCategory: true,
    targetAudience: ["comunidades", "empresas", "particulares"],
  },
];
