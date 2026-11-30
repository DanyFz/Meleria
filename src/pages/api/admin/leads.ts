import type { APIRoute } from 'astro';
import { sanitizeText } from '@/lib/security';
import { updateLeadStatus, type LeadStatus } from '@/lib/store';

const VALID_STATUS: LeadStatus[] = ['nuevo', 'contactado', 'presupuestado', 'cerrado'];

export const PATCH: APIRoute = async ({ request }) => {
  try {
    const body = await request.json();
    const id = String(body.id || '');
    const status = body.status as LeadStatus;
    const adminNotes =
      typeof body.adminNotes === 'string' ? sanitizeText(body.adminNotes, 1000) : undefined;

    if (!id || !VALID_STATUS.includes(status)) {
      return new Response(JSON.stringify({ ok: false, error: 'Estado inválido.' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    const updated = await updateLeadStatus(id, status, adminNotes);
    if (!updated) {
      return new Response(JSON.stringify({ ok: false, error: 'Solicitud no encontrada.' }), {
        status: 404,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    return new Response(JSON.stringify({ ok: true, lead: updated }), {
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
