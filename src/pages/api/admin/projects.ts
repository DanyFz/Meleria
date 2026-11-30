import type { APIRoute } from 'astro';
import { processAndStoreUpload, sanitizeText } from '@/lib/security';
import {
  addProject,
  deleteProject,
  PROJECTS_UPLOAD_DIR,
  toggleProjectPublished,
} from '@/lib/store';
import { SERVICES_CATALOG } from '@/data/servicesData';

export const POST: APIRoute = async ({ request }) => {
  try {
    const formData = await request.formData();

    const title = sanitizeText(String(formData.get('title') || ''), 140);
    const categorySlug = sanitizeText(String(formData.get('categorySlug') || ''), 80);
    const city = sanitizeText(String(formData.get('city') || ''), 100);
    const duration = sanitizeText(String(formData.get('duration') || 'Consultar'), 60);
    const description = sanitizeText(String(formData.get('description') || ''), 1200);
    const servicesRaw = sanitizeText(String(formData.get('servicesIncluded') || ''), 400);
    const featured = formData.get('featured') === 'true' || formData.get('featured') === 'on';

    if (!title || !categorySlug || !city || !description) {
      return new Response(
        JSON.stringify({
          ok: false,
          error: 'Completa el título, la categoría, la localidad y la descripción del proyecto.',
        }),
        { status: 400, headers: { 'Content-Type': 'application/json' } }
      );
    }

    const imageAfterFile = formData.get('imageAfter');
    if (!(imageAfterFile instanceof File) || imageAfterFile.size <= 0) {
      return new Response(
        JSON.stringify({
          ok: false,
          error: 'Debes subir la fotografía principal ("Después" / Resultado final).',
        }),
        { status: 400, headers: { 'Content-Type': 'application/json' } }
      );
    }

    const storedAfter = await processAndStoreUpload({
      file: imageAfterFile,
      targetDir: PROJECTS_UPLOAD_DIR,
      maxBytes: 8 * 1024 * 1024,
      allowPdf: false,
      maxWidth: 1600,
    });

    let imageBeforeUrl: string | undefined;
    const imageBeforeFile = formData.get('imageBefore');
    if (imageBeforeFile instanceof File && imageBeforeFile.size > 0) {
      const storedBefore = await processAndStoreUpload({
        file: imageBeforeFile,
        targetDir: PROJECTS_UPLOAD_DIR,
        maxBytes: 8 * 1024 * 1024,
        allowPdf: false,
        maxWidth: 1600,
      });
      imageBeforeUrl = `/media/projects/${storedBefore.savedFileName}`;
    }

    const categoryObj = SERVICES_CATALOG.find((s) => s.slug === categorySlug);
    const servicesIncluded = servicesRaw
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    const created = await addProject({
      title,
      categorySlug,
      categoryLabel: categoryObj?.title || 'Reformas y Mantenimiento',
      city,
      duration,
      description,
      servicesIncluded:
        servicesIncluded.length > 0 ? servicesIncluded : [categoryObj?.title || 'Servicio Integral'],
      imageAfterUrl: `/media/projects/${storedAfter.savedFileName}`,
      imageBeforeUrl,
      featured,
      published: true,
    });

    return new Response(JSON.stringify({ ok: true, project: created }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Error al subir el proyecto.';
    return new Response(JSON.stringify({ ok: false, error: message }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    });
  }
};

export const PATCH: APIRoute = async ({ request }) => {
  try {
    const body = await request.json();
    const id = String(body.id || '');
    const updated = await toggleProjectPublished(id);
    if (!updated) {
      return new Response(JSON.stringify({ ok: false, error: 'Proyecto no encontrado.' }), {
        status: 404,
        headers: { 'Content-Type': 'application/json' },
      });
    }
    return new Response(JSON.stringify({ ok: true, project: updated }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch {
    return new Response(JSON.stringify({ ok: false, error: 'Petición no válida.' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    });
  }
};

export const DELETE: APIRoute = async ({ request }) => {
  try {
    const body = await request.json();
    const id = String(body.id || '');
    const deleted = await deleteProject(id);
    if (!deleted) {
      return new Response(JSON.stringify({ ok: false, error: 'Proyecto no encontrado.' }), {
        status: 404,
        headers: { 'Content-Type': 'application/json' },
      });
    }
    return new Response(JSON.stringify({ ok: true }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch {
    return new Response(JSON.stringify({ ok: false, error: 'Error al eliminar.' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    });
  }
};
