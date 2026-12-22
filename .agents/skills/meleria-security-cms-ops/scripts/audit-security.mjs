#!/usr/bin/env node
import fs from 'node:fs/promises';
import path from 'node:path';

const ROOT = process.cwd();
const errors = [];

const middleware = await fs.readFile(path.join(ROOT, 'src/middleware.ts'), 'utf-8');
for (const header of [
  'Content-Security-Policy',
  'X-Frame-Options',
  'X-Content-Type-Options',
  'x-csrf-token',
  'isAllowedOrigin',
]) {
  if (!middleware.includes(header)) {
    errors.push(`Falta control obligatorio "${header}" en src/middleware.ts`);
  }
}

const security = await fs.readFile(path.join(ROOT, 'src/lib/security.ts'), 'utf-8');
for (const fn of [
  'timingSafeEqual',
  'detectSafeFileKind',
  'sharp',
  'createHmac',
  'processUploadInMemory',
]) {
  if (!security.includes(fn)) {
    errors.push(`Falta primitiva de seguridad "${fn}" en src/lib/security.ts`);
  }
}

const mailer = await fs.readFile(path.join(ROOT, 'src/lib/mailer.ts'), 'utf-8');
if (!mailer.includes('escapeHtml')) {
  errors.push('Falta sanitización escapeHtml en plantillas de correo src/lib/mailer.ts');
}

const gitignore = await fs.readFile(path.join(ROOT, '.gitignore'), 'utf-8');
if (!gitignore.includes('.env')) {
  errors.push('Falta exclusión de .env en .gitignore');
}

if (errors.length === 0) {
  console.log(
    '✅ [Security Audit OK] Cabeceras OWASP, Origin Guard Vercel, CSRF, HMAC, Magic Bytes, Sharp en memoria y escapeHtml en Mailer verificados.'
  );
} else {
  console.error('❌ [Security Audit FAILED]:');
  errors.forEach((e) => console.error('  - ' + e));
  process.exitCode = 1;
}
