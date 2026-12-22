/**
 * DICCIONARIO SEMÁNTICO Y SINÓNIMOS DE ACCESO RÁPIDO — MELERIA GRUP
 *
 * Relaciona síntomas reales del cliente ("agua", "sin luz", "saltan los plomos",
 * "pladur", "gotelé", "impermeabilizar", "montar mueble", "no enfría", "lampista")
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

  // ================= PINTURA =================
  {
    id: 'qs-pintura',
    title: 'Pintura de pisos, habitaciones, fachadas y locales',
    subtitle: 'Pintura • Interior, exterior y comunidades',
    serviceSlug: 'pintura',
    serviceTitle: 'Pintura',
    keywords: [
      'pintar', 'pintura', 'pintor', 'pintores', 'pintar piso', 'pintar habitacion', 'blanquear',
      'pintura plastica', 'pintura lavable', 'antimoho', 'manchas pared', 'techo cocina',
      'esmaltar puertas', 'lacar', 'barnizar', 'fachada', 'escalera pintura', 'papel pintado', 'estuco'
    ],
  },

  // ================= CLIMATIZACIÓN =================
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

  // ================= PLADUR =================
  {
    id: 'qs-pladur',
    title: 'Tabiques de Pladur, falsos techos y aislamiento',
    subtitle: 'Pladur • Cartón yeso acústico y térmico',
    serviceSlug: 'pladur',
    serviceTitle: 'Pladur',
    keywords: [
      'pladur', 'carton yeso', 'tabique', 'tabiques', 'pared pladur', 'trasdosado', 'falso techo',
      'techo registrable', 'aislamiento acustico', 'aislamiento termico', 'insonorizar',
      'mueble pladur', 'hornacina', 'cajon led', 'cortinero', 'escayola', 'yeso', 'redistribuir'
    ],
  },

  // ================= GOTELÉ =================
  {
    id: 'qs-gotele',
    title: 'Quitar gotelé y alisar paredes y techos',
    subtitle: 'Gotelé • Eliminación, alisado fino o igualación',
    serviceSlug: 'gotele',
    serviceTitle: 'Gotelé',
    keywords: [
      'gotele', 'gotelé', 'quitar gotele', 'eliminar gotele', 'alisar paredes', 'alisado',
      'paredes lisas', 'masillar', 'lucir paredes', 'lijado', 'temple', 'estucado', 'quitar grumo'
    ],
  },

  // ================= IMPERMEABILIZACIONES =================
  {
    id: 'qs-impermeabilizaciones',
    title: 'Impermeabilización de terrazas, cubiertas y filtraciones',
    subtitle: 'Impermeabilizaciones • Antihumedad y sellados',
    serviceSlug: 'impermeabilizaciones',
    serviceTitle: 'Impermeabilizaciones',
    isEmergency: true,
    keywords: [
      'impermeabilizar', 'impermeabilizacion', 'impermeabilizaciones', 'terraza', 'cubierta',
      'azotea', 'balcon', 'filtracion', 'filtraciones', 'humedad', 'humedades', 'gotera',
      'tela asfaltica', 'caucho', 'membrana liquida', 'sellado', 'juntas', 'moho', 'techo mojado',
      'pared mojada', 'agua techo'
    ],
  },

  // ================= MONTAJE DE MUEBLES =================
  {
    id: 'qs-montaje-muebles',
    title: 'Montaje de muebles, armarios, cocinas y anclajes',
    subtitle: 'Montaje de muebles • Hogar y oficinas',
    serviceSlug: 'montaje-muebles',
    serviceTitle: 'Montaje de muebles',
    keywords: [
      'montar muebles', 'montaje de muebles', 'montaje muebles', 'montador', 'ikea', 'leroy merlin',
      'armar mueble', 'armar armario', 'comoda', 'estanteria', 'escritorio', 'colgar tv',
      'soporte tv', 'anclaje pared', 'colgar espejo', 'cuadros', 'cortinas', 'mueble baño',
      'muebles oficina', 'desmontar muebles', 'manitas'
    ],
  },

  // ================= CARPINTERÍA =================
  {
    id: 'qs-carpinteria-puertas-parquet',
    title: 'Puertas, suelos laminados / parquet y armarios a medida',
    subtitle: 'Carpintería • Madera, aluminio, PVC y ajustes',
    serviceSlug: 'carpinteria',
    serviceTitle: 'Carpintería',
    keywords: [
      'carpintero', 'carpinteria', 'fuster', 'madera', 'puerta', 'puertas', 'puerta blindada',
      'puerta corredera', 'puerta roza', 'ajustar puerta', 'maneta', 'pomo', 'bisagra',
      'cerradura', 'parquet', 'parque', 'tarima', 'suelo laminado', 'suelo vinilico', 'rodapie',
      'zocalo', 'armario', 'armario empotrado', 'vestidor', 'ventana', 'persiana', 'aluminio', 'pvc'
    ],
  },
];

export const POPULAR_QUICK_SUGGESTIONS = [
  { label: 'Fuga de agua / Fontanería', query: 'agua' },
  { label: 'Sin luz / Electricidad', query: 'saltan los plomos' },
  { label: 'Quitar gotelé y pintar', query: 'gotelé' },
  { label: 'Pladur / Falso techo', query: 'pladur' },
  { label: 'Impermeabilizar terraza', query: 'impermeabilizar' },
  { label: 'Montaje de muebles', query: 'montar muebles' },
];
