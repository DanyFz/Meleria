import type { APIRoute } from 'astro';
import { sanitizeText } from '@/lib/security';
import {
  getSiteSettings,
  updateSiteSettings,
  type ThemePreset,
} from '@/lib/store';

const VALID_THEMES: ThemePreset[] = [
  'corporate-slate',
  'warm-architect',
  'mediterranean-navy',
  'industrial-amber',
];

export const POST: APIRoute = async ({ request }) => {
  try {
    const body = await request.json();
    const current = await getSiteSettings();

    const legalEntities = ['Autónomo', 'Sociedad Limitada', 'Comunidad de Bienes'] as const;
    const requestedEntity = legalEntities.includes(body.legalEntity)
      ? body.legalEntity
      : current.branding.legalEntity;

    const requestedTheme = VALID_THEMES.includes(body.themePreset)
      ? body.themePreset
      : current.design.themePreset;

    const roundedStyles = ['sharp', 'modern', 'soft'] as const;
    const requestedRounded = roundedStyles.includes(body.roundedStyle)
      ? body.roundedStyle
      : current.design.roundedStyle;

    const updated = await updateSiteSettings({
      branding: {
        ...current.branding,
        commercialName: sanitizeText(
          String(body.commercialName ?? current.branding.commercialName),
          80
        ),
        legalName: sanitizeText(String(body.legalName ?? current.branding.legalName), 140),
        legalEntity: requestedEntity,
        taxId: sanitizeText(String(body.taxId ?? current.branding.taxId), 40),
        slogan: sanitizeText(String(body.slogan ?? current.branding.slogan), 140),
        serviceArea: sanitizeText(
          String(body.serviceArea ?? current.branding.serviceArea),
          120
        ),
      },
      contact: {
        ...current.contact,
        phone: sanitizeText(String(body.phone ?? current.contact.phone), 25),
        phoneDisplay: sanitizeText(
          String(body.phoneDisplay ?? current.contact.phoneDisplay),
          30
        ),
        whatsappNumber: sanitizeText(
          String(body.whatsappNumber ?? current.contact.whatsappNumber),
          25
        ).replace(/[^0-9]/g, ''),
        email: sanitizeText(String(body.email ?? current.contact.email), 120),
        registeredAddress: sanitizeText(
          String(body.registeredAddress ?? current.contact.registeredAddress),
          180
        ),
        operatingHours: {
          regular: sanitizeText(
            String(body.regularHours ?? current.contact.operatingHours.regular),
            120
          ),
          emergencies: sanitizeText(
            String(body.emergencyHours ?? current.contact.operatingHours.emergencies),
            160
          ),
          is24HoursActive: Boolean(
            body.is24HoursActive ?? current.contact.operatingHours.is24HoursActive
          ),
        },
      },
      design: {
        themePreset: requestedTheme,
        roundedStyle: requestedRounded,
      },
    });

    return new Response(JSON.stringify({ ok: true, settings: updated }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch {
    return new Response(
      JSON.stringify({ ok: false, error: 'No se pudo guardar la configuración.' }),
      { status: 400, headers: { 'Content-Type': 'application/json' } }
    );
  }
};
