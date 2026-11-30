/**
 * DICCIONARIO SEMÁNTICO Y SINÓNIMOS DE ACCESO RÁPIDO — MELERIA
 *
 * Relaciona síntomas reales del cliente ("agua", "sin luz", "saltan los plomos",
 * "baño", "gotelé", "no enfría", "lampista", "paleta") y errores habituales
 * con la especialidad exacta, si es avería urgente y el servicio preseleccionado.
 */

export interface QuickSearchEntry {
  id: string;
  title: string;
  subtitle: string;
  serviceSlug: string;
  serviceTitle: string;
  isEmergency?: boolean;
  /** Palabras clave, síntomas coloquiales, estancias, objetos y modismos locales (Barcelona) */
  keywords: string[];
}

export const QUICK_SEARCH_ENTRIES: QuickSearchEntry[] = [
  // ================= FONTANERÍA Y AGUA =================
  {
    id: 'qs-agua-fuga',
    title: 'Fugas de agua, goteos e inundaciones',
    subtitle: 'Fontanería • Atención prioritaria de averías',
    serviceSlug: 'fontaneria',
    serviceTitle: 'Fontanería',
    isEmergency: true,
    keywords: [
      'agua', 'fuga', 'fugas', 'pierde agua', 'sale agua', 'escape de agua', 'goteo', 'gotea',
      'gota', 'gotera', 'goteras', 'reventon', 'tuberia rota', 'cañeria', 'caneria', 'cano',
      'inundacion', 'inundado', 'charco', 'mojado', 'llave de paso', 'presion de agua',
      'sin agua', 'corte de agua', 'fontanero', 'plomero', 'lampista', 'urgencia agua'
    ],
  },
  {
    id: 'qs-humedades',
    title: 'Humedades, filtraciones y manchas de agua',
    subtitle: 'Fontanería y Albañilería • Techos y paredes',
    serviceSlug: 'fontaneria',
    serviceTitle: 'Fontanería',
    isEmergency: true,
    keywords: [
      'humedad', 'humedades', 'filtracion', 'filtraciones', 'mancha en techo', 'techo mojado',
      'pared mojada', 'moho', 'condensacion', 'gotera vecino', 'agua techo', 'daños por agua'
    ],
  },
  {
    id: 'qs-grifos-sanitarios',
    title: 'Grifos, cisternas, WC, ducha y sanitarios',
    subtitle: 'Fontanería • Reparación y sustitución',
    serviceSlug: 'fontaneria',
    serviceTitle: 'Fontanería',
    keywords: [
      'grifo', 'griferia', 'llave agua', 'cisterna', 'inodoro', 'wc', 'vater', 'water', 'taza',
      'lavabo', 'pica', 'fregadero', 'ducha', 'alcachofa', 'mampara', 'bañera', 'banera',
      'bidet', 'sanitario', 'sanitarios', 'termo', 'calentador', 'agua caliente', 'latiguillo'
    ],
  },
  {
    id: 'qs-atascos-bajantes',
    title: 'Desatascos, desagües y bajantes',
    subtitle: 'Fontanería • Viviendas y comunidades',
    serviceSlug: 'fontaneria',
    serviceTitle: 'Fontanería',
    isEmergency: true,
    keywords: [
      'atasco', 'atascado', 'desatasco', 'tapado', 'taponado', 'no traga', 'agua estancada',
      'desague', 'sumidero', 'sifon', 'bote sifonico', 'bajante', 'bajantes', 'arquetas',
      'mal olor tuberia', 'tuberias'
    ],
  },

  // ================= ELECTRICIDAD Y LUZ =================
  {
    id: 'qs-apagon-corto',
    title: 'Apagones, cortocircuitos y "saltan los plomos"',
    subtitle: 'Electricidad • Averías eléctricas prioritarias',
    serviceSlug: 'electricidad',
    serviceTitle: 'Electricidad',
    isEmergency: true,
    keywords: [
      'luz', 'sin luz', 'apagon', 'corte de luz', 'se va la luz', 'saltan los plomos', 'plomos',
      'salta el diferencial', 'diferencial', 'automatico', 'magnetotermico', 'icp', 'cortocircuito',
      'corto', 'chispazo', 'chispas', 'olor a quemado', 'cables quemados', 'corriente',
      'calambrazo', 'avería electrica', 'electricista', 'lampista'
    ],
  },
  {
    id: 'qs-cuadros-boletin',
    title: 'Cuadros eléctricos, cableado y Boletín (CIE)',
    subtitle: 'Electricidad • Normativa REBT y potencia',
    serviceSlug: 'electricidad',
    serviceTitle: 'Electricidad',
    keywords: [
      'cuadro electrico', 'caja de luces', 'fusibles', 'boletin', 'boletin electrico',
      'certificado electrico', 'cie', 'subir potencia', 'aumento potencia', 'instalacion electrica',
      'recableado', 'cables antiguos', 'toma de tierra', 'sobretensiones', 'contadores'
    ],
  },
  {
    id: 'qs-enchufes-iluminacion',
    title: 'Enchufes, interruptores e iluminación LED',
    subtitle: 'Electricidad • Instalación y reparación',
    serviceSlug: 'electricidad',
    serviceTitle: 'Electricidad',
    keywords: [
      'enchufe', 'enchufes', 'interruptor', 'conmutador', 'pulsador', 'lampara', 'focos',
      'ojos de buey', 'downlight', 'tira led', 'led', 'luces', 'iluminacion', 'timbre',
      'portero automatico', 'telefonillo', 'videoportero', 'ventilador de techo'
    ],
  },

  // ================= REFORMAS Y CONSTRUCCIÓN =================
  {
    id: 'qs-reforma-bano-cocina',
    title: 'Reforma de baño, plato de ducha o cocina',
    subtitle: 'Reformas y Construcción • Parciales a medida',
    serviceSlug: 'reformas-construccion',
    serviceTitle: 'Reformas y Construcción',
    keywords: [
      'baño', 'bano', 'aseo', 'cambiar bañera por ducha', 'plato de ducha', 'reforma baño',
      'cocina', 'reforma cocina', 'encimera', 'muebles cocina', 'azulejos', 'baldosas',
      'racholas', 'alicatar', 'alicatado', 'pavimento', 'porcelanico', 'gres'
    ],
  },
  {
    id: 'qs-reforma-integral',
    title: 'Reforma integral de piso, casa o local',
    subtitle: 'Reformas y Construcción • Llave en mano',
    serviceSlug: 'reformas-construccion',
    serviceTitle: 'Reformas y Construcción',
    keywords: [
      'reforma', 'reformas', 'reforma integral', 'obra', 'obras', 'renovar piso', 'remodelar',
      'piso completo', 'vivienda', 'casa', 'apartamento', 'atico', 'redistribuir', 'tirar tabique',
      'abrir cocina', 'cocina americana', 'rehabilitacion', 'presupuesto reforma'
    ],
  },
  {
    id: 'qs-albanileria-pladur',
    title: 'Albañilería, tabiques, Pladur y falsos techos',
    subtitle: 'Reformas y Construcción • Paleta y acabados',
    serviceSlug: 'reformas-construccion',
    serviceTitle: 'Reformas y Construcción',
    keywords: [
      'albañil', 'albanil', 'albañileria', 'paleta', 'pared', 'tabique', 'muro', 'pladur',
      'carton yeso', 'trasdosado', 'aislamiento acustico', 'aislamiento termico', 'falso techo',
      'techo registrable', 'yeso', 'escayola', 'cemento', 'mortero', 'grietas', 'fisuras',
      'terraza', 'impermeabilizar terraza', 'rebozado', 'regolas', 'rozas'
    ],
  },

  // ================= PINTURA Y ACABADOS =================
  {
    id: 'qs-pintura-gotele',
    title: 'Pintura de pisos, quitar gotelé y alisar paredes',
    subtitle: 'Pintura y Acabados • Interior, exterior y locales',
    serviceSlug: 'pintura',
    serviceTitle: 'Pintura y Acabados',
    keywords: [
      'pintar', 'pintura', 'pintor', 'pintores', 'pintar piso', 'pintar habitacion', 'blanquear',
      'gotele', 'quitar gotele', 'alisar paredes', 'alisado', 'masillar', 'estuco',
      'pintura plastica', 'pintura lavable', 'antimoho', 'manchas pared', 'techo cocina',
      'esmaltar puertas', 'lacar', 'barnizar', 'fachada', 'escalera pintura', 'papel pintado'
    ],
  },

  // ================= CARPINTERÍA Y SUELOS =================
  {
    id: 'qs-carpinteria-puertas-parquet',
    title: 'Puertas, suelos laminados / parquet y armarios',
    subtitle: 'Carpintería • Madera, aluminio y ajustes',
    serviceSlug: 'carpinteria',
    serviceTitle: 'Carpintería',
    keywords: [
      'carpintero', 'carpinteria', 'fuster', 'madera', 'puerta', 'puertas', 'puerta blindada',
      'puerta corredera', 'puerta roza', 'ajustar puerta', 'maneta', 'pomo', 'bisagra',
      'cerradura', 'parquet', 'parque', 'tarima', 'suelo laminado', 'suelo vinilico', 'rodapie',
      'zocalo', 'armario', 'armario empotrado', 'vestidor', 'ventana', 'persiana', 'aluminio', 'pvc'
    ],
  },

  // ================= CLIMATIZACIÓN Y AIRE =================
  {
    id: 'qs-clima-aire',
    title: 'Aire acondicionado, splits, conductos y averías',
    subtitle: 'Climatización • Instalación, carga de gas y reparación',
    serviceSlug: 'climatizacion',
    serviceTitle: 'Climatización',
    keywords: [
      'aire', 'aire acondicionado', 'clima', 'climatizacion', 'split', 'multisplit', 'conductos',
      'bomba de calor', 'frio', 'calor', 'calefaccion', 'no enfria', 'no calienta', 'pierde gas',
      'carga de gas', 'recarga gas', 'gotea el aire', 'aire pierde agua', 'limpieza filtros',
      'mal olor aire', 'ruido aire', 'instalador aire'
    ],
  },

  // ================= MANTENIMIENTO, COMUNIDADES Y EMPRESAS =================
  {
    id: 'qs-comunidades-empresas',
    title: 'Mantenimiento de comunidades, oficinas y locales',
    subtitle: 'Mantenimiento Integral • Preventivo y correctivo',
    serviceSlug: 'mantenimiento-integral',
    serviceTitle: 'Mantenimiento y Reparaciones Generales',
    keywords: [
      'mantenimiento', 'comunidad', 'comunidades', 'vecinos', 'administrador de fincas', 'finca',
      'porteria', 'zaguan', 'escalera comunitaria', 'parking', 'garaje', 'oficina', 'oficinas',
      'empresa', 'empresas', 'local', 'local comercial', 'tienda', 'negocio', 'comercio',
      'restaurante', 'clinica', 'manitas', 'reparaciones varias', 'multioficio', 'contrato mantenimiento'
    ],
  },
];

export const POPULAR_QUICK_SUGGESTIONS = [
  { label: '💧 Fuga de agua o grifo', query: 'agua' },
  { label: '⚡ Sin luz / Saltan plomos', query: 'saltan los plomos' },
  { label: '🚿 Reforma baño o ducha', query: 'baño' },
  { label: '❄️ Aire acondicionado', query: 'aire acondicionado' },
  { label: '🎨 Quitar gotelé y pintar', query: 'gotelé' },
  { label: '🏢 Comunidad o local', query: 'comunidad' },
];
