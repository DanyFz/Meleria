#!/usr/bin/env node
/**
 * MOTOR RAG VECTORIAL LOCAL — PROYECTO MELERIA HOME SERVICES
 *
 * Indexa automáticamente el código fuente (src/), skills (.agents/skills/), configuraciones
 * y anclas arquitectónicas sincronizadas con Git, calculando vectores normalizados TF-IDF
 * con expansión de sinónimos en español/inglés para localizar cambios en milisegundos.
 *
 * Uso:
 *   npm run rag:index
 *   npm run rag:search -- "cambiar colores naranja crema poppins"
 *   npm run rag:search -- "envio de correo presupuesto smtp resend"
 *   npm run rag:search -- "activar galeria trabajos realizados SHOW_PORTFOLIO_PUBLICLY"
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
  ['color', 'colores', 'paleta', 'tema', 'diseno', 'estetica', 'theme', 'tokens', 'naranja', 'crema', 'carbon', 'poppins', 'bordes', 'radius', 'tailwind', 'logo', 'logos', 'brand'],
  ['admin', 'administracion', 'panel', 'cms', 'dashboard', 'gestionar', 'login', 'contraseña', 'password'],
  ['foto', 'fotos', 'imagen', 'imagenes', 'galeria', 'subir', 'upload', 'webp', 'sharp', 'antes', 'despues', 'slider', 'proyectos', 'trabajos', 'blob', 'vercel', 'show_portfolio_publicly', 'ocultar'],
  ['seguridad', 'security', 'csp', 'headers', 'csrf', 'honeypot', 'spam', 'ratelimit', 'sesion', 'cookie', 'hmac', 'magic', 'memoria', 'origin'],
  ['presupuesto', 'formulario', 'solicitud', 'cotizacion', 'adjuntar', 'pdf', 'correo', 'email', 'mailer', 'nodemailer', 'smtp', 'gmail', 'resend'],
  ['urgencias', 'averias', '24h', '24horas', 'nocturno', 'horario', 'prioritaria', 'fugas', 'cortocircuito'],
  ['autonomo', 'sociedad', 'limitada', 'sl', 'cif', 'nif', 'fiscal', 'legal', 'aviso', 'privacidad', 'rgpd'],
  ['telefono', 'whatsapp', 'llamar', 'contacto', '631385976', 'meleriahomeservices', 'redes'],
  ['seo', 'barcelona', 'schema', 'sitemap', 'robots', 'google', 'municipios', 'distritos', 'localidades', 'faq', 'preguntas'],
  ['servicios', 'reformas', 'electricidad', 'fontaneria', 'pintura', 'carpinteria', 'climatizacion', 'mantenimiento', 'comunidades', 'empresas', 'multioficio']
];

const ARCHITECTURAL_ANCHORS = [
  {
    id: 'VEC-DESIGN-001',
    file: 'src/styles/design-tokens.css',
    lines: '1-352',
    title: 'Identidad Oficial Meleria Home Services y Design Tokens (#e86400, #141414, #f6f3ee, Poppins)',
    summary:
      'Define la paleta oficial Naranja (#e86400), Negro Carbón (#141414), Crema (#f6f3ee), Verde WhatsApp armónico (#1f9d55), fuente Poppins, radio arquitectónico 2px, clases .meleria-eyebrow/.meleria-panel y 4 temas visuales.',
    tags: 'cambiar colores diseno paleta naranja carbon crema poppins bordes tailwind temas logos brand',
  },
  {
    id: 'VEC-BRAND-CONFIG-002',
    file: 'src/config/businessInfo.ts',
    lines: '1-108',
    title: 'Configuración Central del Negocio, Contacto Oficial y Flag SHOW_PORTFOLIO_PUBLICLY',
    summary:
      'Contiene teléfono oficial (+34 631 38 59 76), correo meleriahomeservices@gmail.com, datos fiscales Autónomo -> S.L., textos de Seguro RC/Garantía, horario sin 24h y flag SHOW_PORTFOLIO_PUBLICLY = false para mostrar u ocultar Trabajos Realizados.',
    tags: 'telefono whatsapp correo email contacto autonomo sociedad limitada sl horario 24h mostrar ocultar galeria trabajos show_portfolio_publicly',
  },
  {
    id: 'VEC-MAILER-003',
    file: 'src/lib/mailer.ts',
    lines: '1-252',
    title: 'Motor de Envío de Correos de Presupuesto (Nodemailer Gmail SMTP 465/587 + Resend API)',
    summary:
      'Construye y despacha el correo HTML corporativo de presupuestos y averías prioritarias a meleriahomeservices@gmail.com con archivos adjuntos en memoria y botón directo para responder al WhatsApp del cliente.',
    tags: 'correo email mailer nodemailer smtp gmail contraseña aplicacion resend api presupuesto notificaciones',
  },
  {
    id: 'VEC-BUDGET-API-004',
    file: 'src/pages/api/presupuesto.ts',
    lines: '1-136',
    title: 'API Serverless de Presupuestos Zero-PII (Validación Zod + Desinfección en Memoria)',
    summary:
      'Verifica rate-limit IP, honeypot, esquema Zod y procesa hasta 3 fotos/PDFs 100% en memoria con processUploadInMemory (magic bytes + Sharp WebP) enviándolos por correo sin almacenar leads en el servidor.',
    tags: 'api presupuesto formulario zod antispam honeypot adjuntos fotos pdf memoria privacidad',
  },
  {
    id: 'VEC-STORE-BLOB-005',
    file: 'src/lib/store.ts',
    lines: '1-351',
    title: 'Almacén Híbrido Serverless: Vercel Blob (Producción) + Disco Local storage/ (Desarrollo)',
    summary:
      'Persiste settings.json, projects.json e imágenes WebP optimizadas en @vercel/blob cuando BLOB_READ_WRITE_TOKEN está configurado en Vercel, o en la carpeta local storage/ en desarrollo.',
    tags: 'almacenamiento vercel blob cloud storage proyectos fotos settings json persistencia',
  },
  {
    id: 'VEC-ADMIN-006',
    file: 'src/pages/admin/index.astro',
    lines: '1-735',
    title: 'Panel de Administración CMS (/admin): Subir Fotos Antes/Después, Datos S.L./24h y Temas',
    summary:
      'Dashboard protegido por sesión HMAC + CSRF con 3 pestañas: subida de fotos de obras optimizadas a WebP (Vercel Blob/local), edición en vivo de datos fiscales/contacto/24h y selector de temas visuales.',
    tags: 'admin panel cms subir fotos galeria proyectos configuracion negocio temas login',
  },
  {
    id: 'VEC-SECURITY-007',
    file: 'src/lib/security.ts',
    lines: '1-390',
    title: 'Motor de Seguridad: HMAC, timingSafeEqual, Rate Limit, Magic Bytes y Sharp en Memoria',
    summary:
      'Autenticación en tiempo constante, tokens de sesión HMAC-SHA256, inspección binaria de magic bytes (JPG/PNG/WebP/PDF) y recodificación Sharp WebP (optimizeImageToWebpBuffer y processUploadInMemory).',
    tags: 'seguridad login password hmac magic bytes sharp webp exif memoria ratelimit',
  },
  {
    id: 'VEC-MIDDLEWARE-008',
    file: 'src/middleware.ts',
    lines: '1-119',
    title: 'Middleware HTTP OWASP, Validación de Origen Vercel, CSP y Protección CSRF',
    summary:
      'Valida orígenes permitidos (localhost, .vercel.app, meleria.com), protege /admin y /api/admin/* con X-CSRF-Token e inyecta CSP (incluyendo *.public.blob.vercel-storage.com), HSTS y X-Frame-Options.',
    tags: 'middleware owasp csp cabeceras http csrf origin vercel blob seguridad',
  },
  {
    id: 'VEC-GALLERY-009',
    file: 'src/components/home/PortfolioSection.astro',
    lines: '1-415',
    title: 'Visor Maestro de Trabajos Realizados y Comparador Interactivo Antes / Después',
    summary:
      'Escenario de casos reales con comparador Antes/Después sin conflictos táctiles y ficha técnica; su visibilidad pública depende de SHOW_PORTFOLIO_PUBLICLY en businessInfo.ts.',
    tags: 'galeria trabajos realizados antes despues slider comparador obras reformas',
  },
  {
    id: 'VEC-QUICK-SEARCH-010',
    file: 'src/data/quickSearchIndex.ts',
    lines: '1-230',
    title: 'Diccionario Semántico y Fonético de Acceso Rápido en Barcelona',
    summary:
      'Mapea síntomas cotidianos (agua, sin luz, saltan plomos, humedad, gotelé) y términos de Barcelona (lampista, paleta, racholas, fuster) con corrección fonética y Damerau-Levenshtein en Hero.astro.',
    tags: 'buscador acceso rapido agua luz errores ortograficos sinonimos barcelona hero',
  },
  {
    id: 'VEC-SERVICES-HUB-011',
    file: 'src/components/home/ServicesSection.astro',
    lines: '1-370',
    title: 'Explorador de las 7 Especialidades y Configurador Multioficio Interactivo',
    summary:
      'Permite explorar cada especialidad sin scroll largo o combinar múltiples gremios en un único pack para enviarlo al presupuesto o WhatsApp.',
    tags: 'servicios especialidades multioficio combinar oficios reformas electricidad fontaneria pintura carpinteria climatizacion',
  },
  {
    id: 'VEC-COMPANY-HUB-012',
    file: 'src/components/home/CompanyHubSection.astro',
    lines: '1-330',
    title: 'Hub Corporativo: Seguro RC y Garantías, Fincas/Empresas, Método 4 Pasos y 10 Distritos BCN',
    summary:
      ' Pestañas interactivas con textos oficiales de Seguro RC y garantía legal, perfiles B2B, método de trabajo y selector de los 10 distritos de Barcelona y municipios metropolitanos.',
    tags: 'seguro responsabilidad civil rc garantias comunidades empresas fincas distritos barcelona quienes somos',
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
      if (['node_modules', 'dist', '.astro', '.vercel', '.git', 'rag'].includes(entry.name)) continue;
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
  try {
    await walkFiles(path.join(ROOT, '.agents', 'skills'), files);
  } catch {}
  for (const extra of ['astro.config.mjs', 'tailwind.config.mjs', 'AGENTS.md', 'README.md']) {
    const p = path.join(ROOT, extra);
    try {
      await fs.access(p);
      files.push(p);
    } catch {}
  }

  const rawDocs = [];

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

  for (const absPath of files) {
    const relPath = path.relative(ROOT, absPath).replace(/\\/g, '/');
    const content = await fs.readFile(absPath, 'utf-8');
    rawDocs.push(...chunkSourceFile(relPath, content));
  }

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
        project: 'Meleria Home Services — Web & CMS (Vercel)',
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
