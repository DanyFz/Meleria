import type { APIRoute } from 'astro';
import fs from 'node:fs/promises';
import path from 'node:path';
import { isSafeStoredFilename } from '@/lib/security';
import { PROJECTS_UPLOAD_DIR } from '@/lib/store';

export const GET: APIRoute = async ({ params }) => {
  const filename = params.filename || '';
  if (!isSafeStoredFilename(filename)) {
    return new Response('Archivo no válido.', { status: 400 });
  }

  try {
    const filePath = path.join(PROJECTS_UPLOAD_DIR, filename);
    const data = await fs.readFile(filePath);
    const contentType = filename.endsWith('.svg') ? 'image/svg+xml' : 'image/webp';

    return new Response(data, {
      status: 200,
      headers: {
        'Content-Type': contentType,
        'Content-Disposition': 'inline',
        'Cache-Control': 'public, max-age=31536000, immutable',
      },
    });
  } catch {
    return new Response('No encontrado.', { status: 404 });
  }
};
