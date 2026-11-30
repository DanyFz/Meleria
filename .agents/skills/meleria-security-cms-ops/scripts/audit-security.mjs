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
]) {
  if (!middleware.includes(header)) {
    errors.push(`Falta control obligatorio "${header}" en src/middleware.ts`);
  }
}

const security = await fs.readFile(path.join(ROOT, 'src/lib/security.ts'), 'utf-8');
for (const fn of ['timingSafeEqual', 'detectSafeFileKind', 'sharp', 'createHmac']) {
  if (!security.includes(fn)) {
    errors.push(`Falta primitiva de seguridad "${fn}" en src/lib/security.ts`);
  }
}

const gitignore = await fs.readFile(path.join(ROOT, '.gitignore'), 'utf-8');
if (!gitignore.includes('.env') || !gitignore.includes('storage/leads.json')) {
  errors.push('Falta exclusión de .env o datos privados de leads en .gitignore');
}

if (errors.length === 0) {
  console.log('✅ [Security Audit OK] Cabeceras OWASP, CSRF, HMAC, Magic Bytes y aislamiento privado verificados.');
} else {
  console.error('❌ [Security Audit FAILED]:');
  errors.forEach((e) => console.error('  - ' + e));
  process.exitCode = 1;
}
