#!/usr/bin/env node
/**
 * MOTOR RAG VECTORIAL LOCAL — PROYECTO MELERIA
 *
 * Indexa automáticamente el código fuente (src/), configuraciones y documentación,
 * calcula vectores normalizados TF-IDF con expansión de sinónimos en español/inglés
 * y permite localizar en milisegundos qué archivo y líneas tocar ante cualquier cambio.
 *
 * Uso:
 *   npm run rag:index
 *   npm run rag:search -- "cambiar colores y tema de diseño"
 *   npm run rag:search -- "subir fotos antes y despues desde admin"
 */

import fs from 'node:fs/promises';
import path from 'node:path';

const ROOT = process.cwd();
const VECTOR_STORE_PATH = path.join(ROOT, 'docs', 'rag', 'vector_store.json');

const STOPWORDS = new Set([
  'el', 'la', 'los', 'las', 'un', 'una', 'unos', 'unas', 'de', 'del', 'al', 'a', 'en',
  'con', 'por', 'para', 'sin', 'sobre', 'entre', 'y', 'o', 'u', 'que', 'como', 'es',
  'son', 'se', 'su', 'sus', 'mi', 'tu', 'lo', 'le', 'les', 'este', 'esta', 'estos',
  'estas', 'the', 'and', 'for', 'with', 'from', 'import', 'export', 'const', 'let',
  'var', 'return', 'true', 'false', 'null', 'undefined', 'div', 'span', 'class'
]);

const SYNONYM_GROUPS = [
  ['color', 'colores', 'paleta', 'tema', 'diseno', 'estetica', 'theme', 'tokens', 'estilo', 'bordes', 'radius', 'tailwind'],
  ['admin', 'administracion', 'panel', 'cms', 'dashboard', 'gestionar', 'login', 'contraseña', 'password'],
  ['foto', 'fotos', 'imagen', 'imagenes', 'galeria', 'subir', 'upload', 'webp', 'sharp', 'antes', 'despues', 'slider', 'proyectos', 'trabajos'],
  ['seguridad', 'security', 'csp', 'headers', 'csrf', 'honeypot', 'spam', 'ratelimit', 'sesion', 'cookie', 'hmac', 'magic'],
  ['presupuesto', 'formulario', 'lead', 'leads', 'solicitud', 'cotizacion', 'adjuntar', 'pdf'],
  ['urgencias', 'averias', '24h', '24horas', 'nocturno', 'horario', 'prioritaria', 'fugas', 'cortocircuito'],
  ['autonomo', 'sociedad', 'limitada', 'sl', 'cif', 'nif', 'fiscal', 'legal', 'aviso', 'privacidad', 'rgpd'],
  ['telefono', 'whatsapp', 'llamar', 'contacto', 'correo', 'email', 'redes'],
  ['seo', 'barcelona', 'schema', 'sitemap', 'robots', 'google', 'municipios', 'localidades', 'faq', 'preguntas'],
  ['servicios', 'reformas', 'electricidad', 'fontaneria', 'pintura', 'carpinteria', 'climatizacion', 'mantenimiento', 'comunidades', 'empresas']
];

// Conceptos curados de alto nivel (Architectural Anchor Chunks)
const ARCHITECTURAL_ANCHORS = [
  {
    id: 'VEC-DESIGN-001',
    file: 'src/styles/design-tokens.css',
    lines: '1-88',
    title: 'Sistema Central de Design Tokens, Paletas de Color y Temas',
    summary:
      'Variables CSS (--brand-50 a --brand-900, --surface-hero) y presets visuales (corporate-slate, mediterranean-navy, warm-architect, industrial-amber) conectados con tailwind.config.mjs y editables en vivo desde /admin.',
    tags: 'cambiar colores diseno paleta tema estetica bordes tailwind fuentes look feel',
  },
  {
    id: 'VEC-ADMIN-002',
    file: 'src/pages/admin/index.astro',
    lines: '1-510',
    title: 'Panel de Administración CMS (/admin): Subir Fotos, CRM Presupuestos, Datos S.L. y Temas',
    summary:
      'Dashboard privado protegido por sesión HMAC + CSRF. Permite subir fotos de trabajos realizados (incluyendo comparativa Antes y Después), ver presupuestos recibidos con adjuntos privados, activar/desactivar 24h y cambiar datos fiscales.',
    tags: 'administrar pagina panel admin cms subir fotos proyectos gestionar leads presupuestos',
  },
  {
    id: 'VEC-SECURITY-003',
    file: 'src/lib/security.ts',
    lines: '1-225',
    title: 'Motor de Seguridad: Sesiones HMAC, Rate Limiting, Magic Bytes y Sharp WebP',
    summary:
      'Verificación en tiempo constante de credenciales, tokens HMAC-SHA256, rate-limiter por IP, validación de magic bytes reales (JPG/PNG/WebP/PDF) y recodificación con Sharp eliminando EXIF malicioso.',
    tags: 'seguridad autenticacion login password hmac magic bytes sharp webp subir archivos validacion antispam',
  },
  {
    id: 'VEC-MIDDLEWARE-004',
    file: 'src/middleware.ts',
    lines: '1-75',
    title: 'Middleware HTTP de Seguridad OWASP, CSP y Protección CSRF',
    summary:
      'Protege rutas /admin y /api/admin/*, exige cabecera X-CSRF-Token en mutaciones e inyecta Content-Security-Policy, X-Frame-Options, X-Content-Type-Options, HSTS y Referrer-Policy.',
    tags: 'middleware cabeceras http csp csrf owasp proteccion rutas admin',
  },
  {
    id: 'VEC-GALLERY-005',
    file: 'src/components/home/PortfolioSection.astro',
    lines: '1-215',
    title: 'Galería Dinámica de Trabajos Realizados y Comparador Interactivo Antes / Después',
    summary:
      'Renderiza los proyectos guardados en storage/projects.json con filtros por categoría y slider interactivo Antes/Después accesible por ratón, pantalla táctil y teclado.',
    tags: 'galeria fotos antes despues slider comparador trabajos realizados reformas obras',
  },
  {
    id: 'VEC-STORE-006',
    file: 'src/lib/store.ts',
    lines: '1-245',
    title: 'Almacén Dinámico Atómico: Configuración Negocio, Proyectos y Solicitudes',
    summary:
      'Persistencia JSON atómica en storage/settings.json, storage/projects.json y storage/leads.json. Gestiona la transición Autónomo -> Sociedad Limitada, teléfonos, WhatsApp y flag 24h.',
    tags: 'almacenamiento base datos json configuracion telefono whatsapp autonomo sociedad limitada sl cif horario 24h',
  },
  {
    id: 'VEC-BUDGET-API-007',
    file: 'src/pages/api/presupuesto.ts',
    lines: '1-135',
    title: 'API de Solicitud de Presupuestos con Zod, Anti-Bot y Adjuntos Privados',
    summary:
      'Valida formularios con Zod, comprueba honeypot y tiempo mínimo humano, limita peticiones por IP y guarda hasta 3 fotos/PDFs privados fuera de public/ accesibles solo por admin.',
    tags: 'formulario presupuesto api zod subir fotos cliente adjuntos antispam honeypot',
  },
  {
    id: 'VEC-SERVICES-SEO-008',
    file: 'src/pages/servicios/[slug].astro',
    lines: '1-125',
    title: 'Páginas Individuales SEO Local por Especialidad en Barcelona',
    summary:
      'Genera rutas dedicadas /servicios/reformas-construccion, electricidad, fontaneria, pintura, carpinteria, climatizacion y mantenimiento-integral con Schema BreadcrumbList.',
    tags: 'seo local barcelona paginas servicios fontanero electricista reformas rutas',
  },
  {
    id: 'VEC-MOBILE-NAV-009',
    file: 'src/components/common/MobileBottomNav.astro',
    lines: '1-50',
    title: 'Barra Inferior Fija Tipo App en Móvil (Servicios, Avería, WhatsApp, Presupuesto)',
    summary:
      'Navegación inferior en zona del pulgar con safe-area-inset-bottom para experiencia móvil ágil sin scroll.',
    tags: 'movil celular barra inferior app dock navegacion pulgar responsive',
  },
  {
    id: 'VEC-COMPANY-HUB-010',
    file: 'src/components/home/CompanyHubSection.astro',
    lines: '1-215',
    title: 'Hub Interactivo en 4 Pestañas: Seguro RC/Garantías, Empresas/Comunidades, Proceso y Nosotros',
    summary:
      'Unifica en un control segmentado táctil las garantías legales, seguro RC, servicios B2B para comunidades/locales, cómo trabajamos y presentación de marca.',
    tags: 'pestanas tabs seguro rc garantias comunidades empresas como trabajamos quienes somos',
  },
  {
    id: 'VEC-QUICK-SEARCH-011',
    file: 'src/data/quickSearchIndex.ts',
    lines: '1-175',
    title: 'Diccionario Semántico de Acceso Rápido con Tolerancia Fonética y Ortográfica',
    summary:
      'Mapea síntomas coloquiales (agua, sin luz, saltan plomos, baño, gotelé, lampista, paleta) + motor fonético español y distancia Damerau-Levenshtein en Hero.astro.',
    tags: 'buscador acceso rapido agua luz errores ortograficos sinonimos hero',
  },
];

function normalizeText(str) {
  return str
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9_/-]+/g, ' ');
}

function stemToken(token) {
  if (token.length <= 4) return token;
  return token
    .replace(/(aciones|acion|amientos|amiento|idades|idad|mente)$/, '')
    .replace(/(es|as|os|ar|er|ir)$/, '');
}

function tokenize(text, expandSynonyms = false) {
  const rawTokens = normalizeText(text)
    .split(/\s+/)
    .filter((t) => t.length >= 2 && !STOPWORDS.has(t));

  const result = [];
  for (const tok of rawTokens) {
    const stemmed = stemToken(tok);
    result.push(stemmed);

    if (expandSynonyms) {
      for (const group of SYNONYM_GROUPS) {
        if (group.some((w) => stemToken(normalizeText(w)) === stemmed)) {
          for (const syn of group) {
            result.push(stemToken(normalizeText(syn)));
          }
        }
      }
    }
  }
  return result;
}

async function walkFiles(dir, fileList = []) {
  const entries = await fs.readdir(dir, { withFileTypes: true });
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (['node_modules', 'dist', '.astro', '.git', 'rag'].includes(entry.name)) continue;
      await walkFiles(full, fileList);
    } else if (/\.(astro|ts|mjs|css|md)$/i.test(entry.name)) {
      fileList.push(full);
    }
  }
  return fileList;
}

function chunkSourceFile(relPath, content) {
  const lines = content.split(/\r?\n/);
  const MAX_LINES = 95;
  const OVERLAP = 15;
  const chunks = [];

  if (lines.length <= MAX_LINES) {
    chunks.push({
      id: `CODE:${relPath}#L1-L${lines.length}`,
      kind: 'code',
      file: relPath,
      lines: `1-${lines.length}`,
      title: `Archivo ${relPath}`,
      preview: lines.slice(0, 14).join('\n').slice(0, 420),
      text: `${relPath}\n${content}`,
    });
    return chunks;
  }

  for (let start = 0; start < lines.length; start += MAX_LINES - OVERLAP) {
    const end = Math.min(lines.length, start + MAX_LINES);
    const slice = lines.slice(start, end).join('\n');
    chunks.push({
      id: `CODE:${relPath}#L${start + 1}-L${end}`,
      kind: 'code',
      file: relPath,
      lines: `${start + 1}-${end}`,
      title: `Sección ${relPath} (L${start + 1}-L${end})`,
      preview: lines.slice(start, start + 12).join('\n').slice(0, 420),
      text: `${relPath}\n${slice}`,
    });
    if (end === lines.length) break;
  }
  return chunks;
}

async function buildIndex() {
  const files = await walkFiles(path.join(ROOT, 'src'));
  for (const extra of ['astro.config.mjs', 'tailwind.config.mjs']) {
    const p = path.join(ROOT, extra);
    try {
      await fs.access(p);
      files.push(p);
    } catch {}
  }

  const rawDocs = [];

  // 1. Añadir anclas arquitectónicas enriquecidas
  for (const anchor of ARCHITECTURAL_ANCHORS) {
    rawDocs.push({
      id: anchor.id,
      kind: 'anchor',
      file: anchor.file,
      lines: anchor.lines,
      title: anchor.title,
      preview: anchor.summary,
      text: `${anchor.title} ${anchor.summary} ${anchor.tags} ${anchor.file}`,
    });
  }

  // 2. Fragmentar todos los archivos reales de código
  for (const absPath of files) {
    const relPath = path.relative(ROOT, absPath).replace(/\\/g, '/');
    const content = await fs.readFile(absPath, 'utf-8');
    rawDocs.push(...chunkSourceFile(relPath, content));
  }

  // 3. Calcular IDF global y vectores L2-normalizados TF-IDF
  const df = new Map();
  const docTokens = rawDocs.map((doc) => {
    const toks = tokenize(doc.text, doc.kind === 'anchor');
    const unique = new Set(toks);
    for (const u of unique) {
      df.set(u, (df.get(u) || 0) + 1);
    }
    return toks;
  });

  const N = rawDocs.length;
  const idf = {};
  for (const [term, count] of df.entries()) {
    idf[term] = Math.log(1 + N / (1 + count));
  }

  const indexedChunks = rawDocs.map((doc, idx) => {
    const toks = docTokens[idx];
    const tf = new Map();
    for (const t of toks) {
      tf.set(t, (tf.get(t) || 0) + 1);
    }

    const vector = {};
    let normSq = 0;
    for (const [term, count] of tf.entries()) {
      const weight = (1 + Math.log(count)) * (idf[term] || 1);
      vector[term] = Number(weight.toFixed(4));
      normSq += weight * weight;
    }

    const norm = Math.sqrt(normSq) || 1;
    for (const term of Object.keys(vector)) {
      vector[term] = Number((vector[term] / norm).toFixed(4));
    }

    return {
      id: doc.id,
      kind: doc.kind,
      file: doc.file,
      lines: doc.lines,
      title: doc.title,
      preview: doc.preview,
      vector,
    };
  });

  await fs.mkdir(path.dirname(VECTOR_STORE_PATH), { recursive: true });
  await fs.writeFile(
    VECTOR_STORE_PATH,
    JSON.stringify(
      {
        project: 'Meleria Web & CMS',
        indexedAt: new Date().toISOString(),
        totalChunks: indexedChunks.length,
        vocabularySize: Object.keys(idf).length,
        idf,
        chunks: indexedChunks,
      },
      null,
      2
    ),
    'utf-8'
  );

  console.log(
    `[RAG Meleria] Indexación completada: ${indexedChunks.length} fragmentos vectorizados (${
      Object.keys(idf).length
    } términos en vocabulario) -> docs/rag/vector_store.json`
  );
}

async function searchIndex(query, topK = 6) {
  let storeRaw;
  try {
    storeRaw = await fs.readFile(VECTOR_STORE_PATH, 'utf-8');
  } catch {
    await buildIndex();
    storeRaw = await fs.readFile(VECTOR_STORE_PATH, 'utf-8');
  }

  const store = JSON.parse(storeRaw);
  const queryTokens = tokenize(query, true);

  if (queryTokens.length === 0) {
    console.log('Introduce una consulta descriptiva. Ej: npm run rag:search -- "colores diseño"');
    return;
  }

  const qTf = new Map();
  for (const t of queryTokens) {
    qTf.set(t, (qTf.get(t) || 0) + 1);
  }

  const qVec = {};
  let qNormSq = 0;
  for (const [term, count] of qTf.entries()) {
    const termIdf = store.idf[term] ?? 1.5;
    const w = (1 + Math.log(count)) * termIdf;
    qVec[term] = w;
    qNormSq += w * w;
  }
  const qNorm = Math.sqrt(qNormSq) || 1;
  for (const term of Object.keys(qVec)) {
    qVec[term] /= qNorm;
  }

  const scored = store.chunks
    .map((chunk) => {
      let dot = 0;
      for (const [term, qw] of Object.entries(qVec)) {
        if (chunk.vector[term]) {
          dot += qw * chunk.vector[term];
        }
      }
      // Ligero impulso para nodos arquitectónicos curados cuando coinciden semánticamente
      const boost = chunk.kind === 'anchor' ? 1.18 : 1.0;
      return {
        ...chunk,
        score: Number((dot * boost).toFixed(4)),
      };
    })
    .filter((item) => item.score > 0.01)
    .sort((a, b) => b.score - a.score)
    .slice(0, topK);

  console.log(`\n🔍 Consulta RAG: "${query}"\n`);
  if (scored.length === 0) {
    console.log('No se encontraron coincidencias directas. Prueba con otros términos.');
    return;
  }

  for (const [i, hit] of scored.entries()) {
    console.log(
      `${i + 1}. [${hit.score.toFixed(3)}] ${hit.file} (Líneas ${hit.lines}) — ${hit.title}`
    );
    console.log(`   ↳ ${hit.preview.replace(/\s+/g, ' ').slice(0, 170)}...\n`);
  }
}

const [, , command, ...rest] = process.argv;
if (command === 'index') {
  await buildIndex();
} else if (command === 'search') {
  await searchIndex(rest.join(' '));
} else {
  console.log('Comandos disponibles:\n  node scripts/rag-engine.mjs index\n  node scripts/rag-engine.mjs search "<consulta>"');
}
