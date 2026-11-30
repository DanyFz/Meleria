import type { APIRoute } from 'astro';
import fs from 'node:fs/promises';
import path from 'node:path';
import { isSafeStoredFilename } from '@/lib/security';
import { LEADS_UPLOAD_DIR } from '@/lib/store';

export const GET: APIRoute = async ({ params }) => {
  const filename = params.filename || '';
  if (!isSafeStoredFilename(filename)) {
    return new Response('Nombre de archivo no válido.', { status: 400 });
  }

  try {
    const filePath = path.join(LEADS_UPLOAD_DIR, filename);
    const data = await fs.readFile(filePath);
    const isPdf = filename.toLowerCase().endsWith('.pdf');

    return new Response(data, {
      status: 200,
      headers: {
        'Content-Type': isPdf ? 'application/pdf' : 'image/webp',
        // Los PDFs se descargan como adjunto para mayor aislamiento de seguridad
        'Content-Disposition': isPdf
          ? `attachment; filename="${filename}"`
          : 'inline',
        'Cache-Control': 'private, no-store',
      },
    });
  } catch {
    return new Response('Archivo no encontrado.', { status: 404 });
  }
};
