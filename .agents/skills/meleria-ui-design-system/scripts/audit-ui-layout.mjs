#!/usr/bin/env node
import fs from 'node:fs/promises';
import path from 'node:path';

const SRC_DIR = path.join(process.cwd(), 'src');
const issues = [];
let filesChecked = 0;

async function scan(dir) {
  const entries = await fs.readdir(dir, { withFileTypes: true });
  for (const e of entries) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) {
      await scan(full);
    } else if (e.name.endsWith('.astro')) {
      filesChecked++;
      const rel = path.relative(process.cwd(), full).replace(/\\/g, '/');
      const content = await fs.readFile(full, 'utf-8');

      // 1. Verificar imágenes sin atributo alt
      const imgMatches = content.match(/<img\b[^>]*>/g) || [];
      for (const tag of imgMatches) {
        if (!/\balt=/.test(tag)) {
          issues.push(`[Accesibilidad] Imagen sin atributo alt en ${rel}`);
        }
      }

      // 2. Verificar conflicto clásico: before-after-slider dentro de snap-x overflow-x-auto
      if (content.includes('before-after-slider') && content.includes('snap-mandatory')) {
        issues.push(`[UX Móvil] Posible conflicto táctil entre slider Antes/Después y carrusel horizontal en ${rel}`);
      }

      // 3. Verificar inputs de rango sin aria-label
      const rangeMatches = content.match(/<input[^>]*type=["']range["'][^>]*>/g) || [];
      for (const r of rangeMatches) {
        if (!/\baria-label=/.test(r)) {
          issues.push(`[Accesibilidad] Control range sin aria-label en ${rel}`);
        }
      }
    }
  }
}

await scan(SRC_DIR);
if (issues.length === 0) {
  console.log(`✅ [UI Audit OK] ${filesChecked} componentes .astro verificados sin conflictos táctiles ni fallos de accesibilidad.`);
} else {
  console.log(`⚠️ [UI Audit] Se detectaron ${issues.length} avisos:`);
  issues.forEach((i) => console.log('  - ' + i));
  process.exitCode = 1;
}
