import type { APIRoute } from 'astro';
import { z } from 'zod';
import {
  checkRateLimit,
  getClientIp,
  processAndStoreUpload,
  sanitizeText,
} from '@/lib/security';
import { addLead, LEADS_UPLOAD_DIR, type LeadAttachment } from '@/lib/store';

const BudgetRequestSchema = z.object({
  fullName: z.string().min(2, 'Introduce tu nombre completo.').max(120),
  phoneNumber: z
    .string()
    .regex(/^[+0-9 ()-]{9,18}$/, 'Introduce un número de teléfono válido.'),
  email: z
    .union([z.literal(''), z.string().email('El correo electrónico no es válido.')])
    .optional(),
  clientType: z.enum(['particular', 'comunidad', 'empresa']).default('particular'),
  locationCity: z.string().min(2, 'Selecciona una localidad.').max(100),
  serviceCategory: z.string().min(2, 'Selecciona el tipo de servicio.').max(120),
  isUrgent: z.boolean().default(false),
  projectDescription: z
    .string()
    .min(10, 'Describe brevemente el trabajo o avería (mínimo 10 caracteres).')
    .max(2500),
  rgpdConsent: z.literal(true, {
    errorMap: () => ({ message: 'Debes aceptar la Política de Privacidad.' }),
  }),
});

export const POST: APIRoute = async ({ request, clientAddress }) => {
  const ip = getClientIp(request, clientAddress);
  const rate = checkRateLimit(`budget:${ip}`, 6, 10 * 60 * 1000);

  if (!rate.allowed) {
    return new Response(
      JSON.stringify({
        ok: false,
        error: `Has enviado demasiadas solicitudes seguidas. Inténtalo de nuevo en ${rate.retryAfterSec} segundos o contáctanos por teléfono.`,
      }),
      { status: 429, headers: { 'Content-Type': 'application/json' } }
    );
  }

  try {
    const formData = await request.formData();

    // 1. Verificación Honeypot y tiempo mínimo humano (Anti-Bot)
    const honeypot = String(formData.get('honeypot_url') || '').trim();
    const startedAt = Number(formData.get('form_started_at') || 0);
    if (honeypot !== '' || (startedAt > 0 && Date.now() - startedAt < 1200)) {
      // Respuesta silenciosa para no dar pistas a bots
      return new Response(
        JSON.stringify({ ok: true, referenceCode: 'MEL-OK' }),
        { status: 200, headers: { 'Content-Type': 'application/json' } }
      );
    }

    // 2. Parsear y validar datos con Zod
    const rawPayload = {
      fullName: sanitizeText(String(formData.get('fullName') || ''), 120),
      phoneNumber: sanitizeText(String(formData.get('phoneNumber') || ''), 25),
      email: sanitizeText(String(formData.get('email') || ''), 120),
      clientType: String(formData.get('clientType') || 'particular'),
      locationCity: sanitizeText(String(formData.get('locationCity') || ''), 100),
      serviceCategory: sanitizeText(String(formData.get('serviceCategory') || ''), 120),
      isUrgent: formData.get('isUrgent') === 'true' || formData.get('isUrgent') === 'on',
      projectDescription: sanitizeText(String(formData.get('projectDescription') || ''), 2500),
      rgpdConsent:
        formData.get('rgpdConsent') === 'on' || formData.get('rgpdConsent') === 'true',
    };

    const parsed = BudgetRequestSchema.safeParse(rawPayload);
    if (!parsed.success) {
      const firstError = parsed.error.issues[0]?.message || 'Revisa los campos del formulario.';
      return new Response(JSON.stringify({ ok: false, error: firstError }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    // 3. Procesar fotografías o PDFs adjuntos (máx 3 archivos, máx 5MB c/u)
    const rawFiles = formData
      .getAll('attachedPhotos')
      .filter((entry): entry is File => entry instanceof File && entry.size > 0);

    if (rawFiles.length > 3) {
      return new Response(
        JSON.stringify({ ok: false, error: 'Puedes adjuntar un máximo de 3 archivos.' }),
        { status: 400, headers: { 'Content-Type': 'application/json' } }
      );
    }

    const attachments: LeadAttachment[] = [];
    for (const file of rawFiles) {
      const stored = await processAndStoreUpload({
        file,
        targetDir: LEADS_UPLOAD_DIR,
        maxBytes: 5 * 1024 * 1024,
        allowPdf: true,
        maxWidth: 1600,
      });
      attachments.push({
        originalName: sanitizeText(file.name, 100),
        savedFileName: stored.savedFileName,
        mimeType: stored.mimeType,
        sizeBytes: stored.sizeBytes,
      });
    }

    // 4. Guardar solicitud en el almacén seguro
    const lead = await addLead({
      fullName: parsed.data.fullName,
      phoneNumber: parsed.data.phoneNumber,
      email: parsed.data.email || undefined,
      clientType: parsed.data.clientType,
      locationCity: parsed.data.locationCity,
      serviceCategory: parsed.data.serviceCategory,
      isUrgent: parsed.data.isUrgent,
      projectDescription: parsed.data.projectDescription,
      attachments,
      consentTimestamp: new Date().toISOString(),
    });

    return new Response(
      JSON.stringify({
        ok: true,
        referenceCode: lead.referenceCode,
      }),
      { status: 200, headers: { 'Content-Type': 'application/json' } }
    );
  } catch (err) {
    const message =
      err instanceof Error ? err.message : 'No se pudo procesar la solicitud en este momento.';
    return new Response(JSON.stringify({ ok: false, error: message }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    });
  }
};
