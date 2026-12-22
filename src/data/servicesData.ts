/**
 * CATÁLOGO ESTRUCTURADO DE SERVICIOS - MELERIA GRUP
 *
 * Contiene las 9 categorías principales de servicios, descripciones y sub-servicios
 * ofrecidos en Barcelona y alrededores.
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
    id: "serv-fontaneria",
    slug: "fontaneria",
    title: "Fontanería",
    shortDescription:
      "Solución rápida a fugas de agua, roturas de tuberías, sustitución de sanitarios, grifería y redes de fontanería sanitaria.",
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
    id: "serv-electricidad",
    slug: "electricidad",
    title: "Electricidad",
    shortDescription:
      "Instalaciones seguras, cuadros eléctricos, iluminación LED, boletines y atención prioritaria para averías y cortocircuitos.",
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
    id: "serv-pintura",
    slug: "pintura",
    title: "Pintura",
    shortDescription:
      "Pintura decorativa e industrial para interiores y exteriores, renovación de viviendas, oficinas, fachadas y comunidades.",
    iconName: "Paintbrush",
    subservices: [
      "Pintura interior de viviendas, pisos y oficinas",
      "Pintura exterior y rehabilitación de fachadas",
      "Pintura plástica lavable y acabados decorativos",
      "Tratamiento antimoho y saneamiento de paredes",
      "Pintura para porterías y cajas de escalera comunitarias",
      "Esmaltado de puertas, marcos y superficies metálicas",
    ],
    isEmergencyCategory: false,
    targetAudience: ["particulares", "comunidades", "empresas"],
  },
  {
    id: "serv-climatizacion",
    slug: "climatizacion",
    title: "Climatización",
    shortDescription:
      "Instalación, mantenimiento y reparación de sistemas de aire acondicionado, splits, conductos y bombas de calor.",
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
    id: "serv-pladur",
    slug: "pladur",
    title: "Pladur",
    shortDescription:
      "Tabiquería seca, falsos techos, trasdosados con aislamiento térmico y acústico y muebles de obra en cartón yeso.",
    iconName: "Layers",
    subservices: [
      "Tabiques divisorios y redistribución de estancias",
      "Falsos techos continuos y techos registrables",
      "Trasdosados con aislamiento térmico y acústico",
      "Cajones para iluminación LED indirecta y cortineros",
      "Muebles, estanterías y hornacinas de obra en pladur",
      "Reparación de golpes, humedades y juntas en cartón yeso",
    ],
    isEmergencyCategory: false,
    targetAudience: ["particulares", "comunidades", "empresas"],
  },
  {
    id: "serv-gotele",
    slug: "gotele",
    title: "Gotelé",
    shortDescription:
      "Eliminación de gotelé y alisado profesional de paredes y techos con acabado fino listo para pintar, además de igualaciones.",
    iconName: "PaintRoller",
    subservices: [
      "Eliminación completa de gotelé al temple y plástico",
      "Alisado de paredes con capas de masilla y lijado sin polvo",
      "Preparación e imprimación de superficies lisas",
      "Reparación de grietas, fisuras y desperfectos previos",
      "Aplicación o igualación puntual de gotelé tras averías",
    ],
    isEmergencyCategory: false,
    targetAudience: ["particulares", "comunidades", "empresas"],
  },
  {
    id: "serv-impermeabilizaciones",
    slug: "impermeabilizaciones",
    title: "Impermeabilizaciones",
    shortDescription:
      "Protección duradera frente a filtraciones y humedades en terrazas, cubiertas, balcones, fachadas y zonas húmedas.",
    iconName: "Umbrella",
    subservices: [
      "Impermeabilización de terrazas, cubiertas y azoteas",
      "Sellado de balcones, juntas de dilatación y petos",
      "Impermeabilización de baños, platos de ducha y zonas húmedas",
      "Tratamientos antihumedad y barreras contra filtraciones",
      "Aplicación de membranas líquidas, caucho y tela asfáltica",
      "Saneamiento de filtraciones en comunidades y garajes",
    ],
    isEmergencyCategory: true,
    targetAudience: ["particulares", "comunidades", "empresas"],
  },
  {
    id: "serv-montaje-muebles",
    slug: "montaje-muebles",
    title: "Montaje de muebles",
    shortDescription:
      "Montaje preciso y seguro de mobiliario de hogar y oficina, cocinas modulares, armarios, estanterías y anclajes a pared.",
    iconName: "Package",
    subservices: [
      "Montaje de muebles en kit (IKEA, Leroy Merlin, Maisons du Monde)",
      "Armado y nivelación de armarios, vestidores y cómodas",
      "Montaje de mobiliario de oficina, escritorios y puestos de trabajo",
      "Instalación y anclaje seguro a pared y pladur (TV, estantes, espejos)",
      "Desmontaje y rearmado de muebles por reforma o mudanza",
      "Ajuste de bisagras, cajones, guías y puertas de muebles",
    ],
    isEmergencyCategory: false,
    targetAudience: ["particulares", "empresas"],
  },
  {
    id: "serv-carpinteria",
    slug: "carpinteria",
    title: "Carpintería",
    shortDescription:
      "Instalación y ajuste de puertas, armarios a medida, suelos laminados, parqué y soluciones en madera, aluminio y PVC.",
    iconName: "Hammer",
    subservices: [
      "Instalación de puertas de paso y blindadas",
      "Montaje de suelos laminados, parqué y tarimas",
      "Armarios empotrados y módulos a medida",
      "Ajustes de carpintería y cambio de cerraduras/herrajes",
      "Colocación de rodapiés, zócalos y revestimientos",
      "Carpintería de aluminio y PVC",
    ],
    isEmergencyCategory: false,
    targetAudience: ["particulares", "comunidades", "empresas"],
  },
];
