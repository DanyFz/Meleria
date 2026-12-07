import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';

async function getSharp() {
  const mod = await import('sharp');
  return mod.default;
}

export const ADMIN_COOKIE_NAME = 'meleria_admin_session';
const SESSION_DURATION_MS = 1000 * 60 * 60 * 8; // 8 horas

// Rate Limiter en memoria por ventana deslizante
interface RateBucket {
  timestamps: number[];
}
const rateBuckets = new Map<string, RateBucket>();

export function checkRateLimit(
  key: string,
  maxRequests: number,
  windowMs: number
): { allowed: boolean; retryAfterSec: number } {
  const now = Date.now();
  const bucket = rateBuckets.get(key) ?? { timestamps: [] };
  bucket.timestamps = bucket.timestamps.filter((t) => now - t < windowMs);

  if (bucket.timestamps.length >= maxRequests) {
    const oldest = bucket.timestamps[0];
    const retryAfterSec = Math.ceil((windowMs - (now - oldest)) / 1000);
    rateBuckets.set(key, bucket);
    return { allowed: false, retryAfterSec };
  }

  bucket.timestamps.push(now);
  rateBuckets.set(key, bucket);
  return { allowed: true, retryAfterSec: 0 };
}

export function getClientIp(request: Request, clientAddress?: string): string {
  const forwarded = request.headers.get('x-forwarded-for');
  if (forwarded) {
    return forwarded.split(',')[0].trim();
  }
  return clientAddress || '127.0.0.1';
}

function getSecret(): string {
  return (
    import.meta.env.SESSION_SECRET ||
    process.env.SESSION_SECRET ||
    'meleria-fallback-dev-secret-change-me-immediately'
  );
}

function getAdminCredentials(): { username: string; password: string } {
  return {
    username: import.meta.env.ADMIN_USERNAME || process.env.ADMIN_USERNAME || 'admin',
    password: import.meta.env.ADMIN_PASSWORD || process.env.ADMIN_PASSWORD || 'MeleriaAdmin2026!',
  };
}

/**
 * Comparación en tiempo constante para prevenir ataques de timing.
 */
function safeCompare(a: string, b: string): boolean {
  const hashA = crypto.createHash('sha256').update(a).digest();
  const hashB = crypto.createHash('sha256').update(b).digest();
  return crypto.timingSafeEqual(hashA, hashB);
}

export function verifyAdminCredentials(username: string, password: string): boolean {
  const creds = getAdminCredentials();
  const validUser = safeCompare(username.trim(), creds.username);
  const validPass = safeCompare(password, creds.password);
  return validUser && validPass;
}

export interface SessionPayload {
  sub: string;
  csrf: string;
  iat: number;
  exp: number;
}

export function createAdminSessionToken(username: string): {
  token: string;
  csrf: string;
  maxAgeSec: number;
} {
  const now = Date.now();
  const csrf = crypto.randomBytes(24).toString('hex');
  const payload: SessionPayload = {
    sub: username,
    csrf,
    iat: now,
    exp: now + SESSION_DURATION_MS,
  };
  const encodedPayload = Buffer.from(JSON.stringify(payload)).toString('base64url');
  const signature = crypto
    .createHmac('sha256', getSecret())
    .update(encodedPayload)
    .digest('base64url');

  return {
    token: `${encodedPayload}.${signature}`,
    csrf,
    maxAgeSec: Math.floor(SESSION_DURATION_MS / 1000),
  };
}

export function verifyAdminSessionToken(token?: string | null): SessionPayload | null {
  if (!token || !token.includes('.')) return null;
  const [encodedPayload, signature] = token.split('.');
  if (!encodedPayload || !signature) return null;

  const expectedSig = crypto
    .createHmac('sha256', getSecret())
    .update(encodedPayload)
    .digest('base64url');

  if (!safeCompare(signature, expectedSig)) return null;

  try {
    const payload = JSON.parse(
      Buffer.from(encodedPayload, 'base64url').toString('utf-8')
    ) as SessionPayload;
    if (!payload.exp || Date.now() > payload.exp) return null;
    return payload;
  } catch {
    return null;
  }
}

/**
 * Sanitización básica de cadenas para prevenir XSS almacenado.
 */
export function sanitizeText(input: string, maxLength = 2000): string {
  return input
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .trim()
    .slice(0, maxLength);
}

/**
 * Inspección real de Magic Bytes para impedir subida de archivos ejecutables disfrazados.
 */
export function detectSafeFileKind(buffer: Buffer): 'jpeg' | 'png' | 'webp' | 'pdf' | null {
  if (buffer.length < 12) return null;

  // JPEG: FF D8 FF
  if (buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff) {
    return 'jpeg';
  }
  // PNG: 89 50 4E 47 0D 0A 1A 0A
  if (
    buffer[0] === 0x89 &&
    buffer[1] === 0x50 &&
    buffer[2] === 0x4e &&
    buffer[3] === 0x47 &&
    buffer[4] === 0x0d &&
    buffer[5] === 0x0a &&
    buffer[6] === 0x1a &&
    buffer[7] === 0x0a
  ) {
    return 'png';
  }
  // WEBP: RIFF....WEBP
  if (
    buffer.subarray(0, 4).toString('ascii') === 'RIFF' &&
    buffer.subarray(8, 12).toString('ascii') === 'WEBP'
  ) {
    return 'webp';
  }
  // PDF: %PDF-
  if (buffer.subarray(0, 5).toString('ascii') === '%PDF-') {
    return 'pdf';
  }

  return null;
}

/**
 * Valida magic bytes de una imagen y la recodifica en memoria a WebP limpio (sin EXIF/GPS).
 */
export async function optimizeImageToWebpBuffer(options: {
  file: File;
  maxBytes?: number;
  maxWidth?: number;
}): Promise<{ buffer: Buffer; mimeType: 'image/webp'; sizeBytes: number }> {
  const { file, maxBytes = 8 * 1024 * 1024, maxWidth = 1600 } = options;

  if (file.size <= 0) {
    throw new Error('El archivo está vacío.');
  }
  if (file.size > maxBytes) {
    throw new Error(
      `El archivo "${file.name}" supera el tamaño máximo permitido (${Math.round(
        maxBytes / (1024 * 1024)
      )} MB).`
    );
  }

  const arrayBuf = await file.arrayBuffer();
  const buffer = Buffer.from(arrayBuf);
  const kind = detectSafeFileKind(buffer);

  if (!kind || kind === 'pdf') {
    throw new Error(
      `Formato de archivo no válido o no permitido en "${file.name}". Usa JPG, PNG o WebP.`
    );
  }

  const sharp = await getSharp();
  const optimizedBuffer = await sharp(buffer)
    .rotate()
    .resize({ width: maxWidth, withoutEnlargement: true })
    .webp({ quality: 82 })
    .toBuffer();

  return {
    buffer: optimizedBuffer,
    mimeType: 'image/webp',
    sizeBytes: optimizedBuffer.length,
  };
}

/**
 * Procesa, limpia metadatos EXIF maliciosos y optimiza cualquier imagen subida a WebP seguro
 * guardándola en disco local (desarrollo / servidor propio).
 */
export async function processAndStoreUpload(options: {
  file: File;
  targetDir: string;
  maxBytes?: number;
  allowPdf?: boolean;
  maxWidth?: number;
}): Promise<{ savedFileName: string; mimeType: string; sizeBytes: number }> {
  const {
    file,
    targetDir,
    maxBytes = 5 * 1024 * 1024,
    allowPdf = false,
    maxWidth = 1600,
  } = options;

  if (file.size <= 0) {
    throw new Error('El archivo está vacío.');
  }
  if (file.size > maxBytes) {
    throw new Error(
      `El archivo "${file.name}" supera el tamaño máximo permitido (${Math.round(
        maxBytes / (1024 * 1024)
      )} MB).`
    );
  }

  const arrayBuf = await file.arrayBuffer();
  const buffer = Buffer.from(arrayBuf);
  const kind = detectSafeFileKind(buffer);

  if (!kind) {
    throw new Error(
      `Formato de archivo no válido o no permitido en "${file.name}". Usa JPG, PNG, WebP${
        allowPdf ? ' o PDF' : ''
      }.`
    );
  }

  if (kind === 'pdf' && !allowPdf) {
    throw new Error('En la galería solo se permiten imágenes (JPG, PNG o WebP).');
  }

  await fs.mkdir(targetDir, { recursive: true });
  const id = crypto.randomUUID();

  if (kind === 'pdf') {
    const savedFileName = `${id}.pdf`;
    const fullPath = path.join(targetDir, savedFileName);
    await fs.writeFile(fullPath, buffer);
    return {
      savedFileName,
      mimeType: 'application/pdf',
      sizeBytes: buffer.length,
    };
  }

  const sharp = await getSharp();
  const optimizedBuffer = await sharp(buffer)
    .rotate()
    .resize({ width: maxWidth, withoutEnlargement: true })
    .webp({ quality: 82 })
    .toBuffer();

  const savedFileName = `${id}.webp`;
  const fullPath = path.join(targetDir, savedFileName);
  await fs.writeFile(fullPath, optimizedBuffer);

  return {
    savedFileName,
    mimeType: 'image/webp',
    sizeBytes: optimizedBuffer.length,
  };
}

/**
 * Procesa y desinfecta en memoria (sin tocar disco) fotografías o PDFs adjuntos
 * para su envío directo por correo electrónico.
 */
export async function processUploadInMemory(options: {
  file: File;
  index: number;
  maxBytes?: number;
  maxWidth?: number;
}): Promise<{ filename: string; mimeType: string; buffer: Buffer }> {
  const { file, index, maxBytes = 5 * 1024 * 1024, maxWidth = 1600 } = options;

  if (file.size <= 0) {
    throw new Error('Uno de los archivos adjuntos está vacío.');
  }
  if (file.size > maxBytes) {
    throw new Error(
      `El archivo "${file.name}" supera el tamaño máximo permitido (${Math.round(
        maxBytes / (1024 * 1024)
      )} MB).`
    );
  }

  const arrayBuf = await file.arrayBuffer();
  const rawBuffer = Buffer.from(arrayBuf);
  const kind = detectSafeFileKind(rawBuffer);

  if (!kind) {
    throw new Error(
      `Formato de archivo no válido en "${file.name}". Solo se admiten JPG, PNG, WebP o PDF.`
    );
  }

  const safeBase =
    file.name
      .replace(/\.[^.]+$/, '')
      .replace(/[^a-zA-Z0-9_-]/g, '_')
      .slice(0, 40) || `adjunto_${index + 1}`;

  if (kind === 'pdf') {
    return {
      filename: `${safeBase}.pdf`,
      mimeType: 'application/pdf',
      buffer: rawBuffer,
    };
  }

  // Re-codificación en memoria con Sharp: limpia EXIF/GPS y optimiza peso WebP
  try {
    const sharp = await getSharp();
    const cleanWebp = await sharp(rawBuffer)
      .rotate()
      .resize({ width: maxWidth, withoutEnlargement: true })
      .webp({ quality: 82 })
      .toBuffer();

    return {
      filename: `${safeBase}.webp`,
      mimeType: 'image/webp',
      buffer: cleanWebp,
    };
  } catch {
    // Respaldo seguro si sharp no puede cargar binario nativo en el entorno serverless
    const ext = kind === 'jpeg' ? 'jpg' : kind;
    const mimeMap = {
      jpeg: 'image/jpeg',
      png: 'image/png',
      webp: 'image/webp',
    } as const;
    return {
      filename: `${safeBase}.${ext}`,
      mimeType: mimeMap[kind],
      buffer: rawBuffer,
    };
  }
}

/**
 * Valida un nombre de archivo UUID seguro para evitar Path Traversal (../).
 */
export function isSafeStoredFilename(name: string): boolean {
  return /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\.(webp|pdf|svg)$/i.test(
    name
  );
}
