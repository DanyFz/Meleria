import nodemailer from 'nodemailer';

export interface EmailAttachmentPayload {
  filename: string;
  mimeType: string;
  buffer: Buffer;
}

export interface BudgetEmailInput {
  referenceCode: string;
  fullName: string;
  phoneNumber: string;
  email?: string;
  clientType: 'particular' | 'comunidad' | 'empresa';
  locationCity: string;
  serviceCategory: string;
  isUrgent: boolean;
  projectDescription: string;
  attachments: EmailAttachmentPayload[];
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function envVal(key: string): string {
  const metaEnv = (import.meta as unknown as { env?: Record<string, string | undefined> }).env;
  return (process.env[key] || metaEnv?.[key] || '').trim();
}

function normalizePhoneForWhatsApp(phone: string): string {
  const digits = phone.replace(/[^0-9]/g, '');
  if (digits.length === 9 && /^[6789]/.test(digits)) {
    return `34${digits}`;
  }
  return digits;
}

export async function sendBudgetEmail(input: BudgetEmailInput): Promise<void> {
  const recipient = envVal('SMTP_RECIPIENT_EMAIL') || 'meleriahomeservices@gmail.com';
  const smtpPass = envVal('SMTP_PASS').replace(/\s+/g, '');
  const resendKey = envVal('RESEND_API_KEY');

  const isPriority =
    input.isUrgent || input.serviceCategory.toLowerCase().includes('avería');

  const clientTypeLabels: Record<BudgetEmailInput['clientType'], string> = {
    particular: 'Particular / Vivienda',
    comunidad: 'Comunidad de propietarios',
    empresa: 'Empresa / Local comercial',
  };

  const subject = `[Meleria Grup ${input.referenceCode}] ${
    isPriority ? 'AVERÍA PRIORITARIA — ' : ''
  }${input.serviceCategory} (${input.locationCity}) — ${input.fullName}`;

  const waDigits = normalizePhoneForWhatsApp(input.phoneNumber);
  const waText = `Hola ${input.fullName}, te contactamos de Meleria Grup sobre tu solicitud (${input.referenceCode}) de ${input.serviceCategory} en ${input.locationCity}.`;
  const waUrl =
    waDigits.length >= 9
      ? `https://wa.me/${waDigits}?text=${encodeURIComponent(waText)}`
      : '';

  const timestampStr = new Date().toLocaleString('es-ES', {
    timeZone: 'Europe/Madrid',
  });

  const html = `
  <div style="font-family: 'Segoe UI', Arial, sans-serif; background-color: #f6f3ee; padding: 24px; color: #141414;">
    <div style="max-width: 640px; margin: 0 auto; background-color: #ffffff; border: 1px solid #d0c7b9;">
      <div style="background-color: #141414; color: #f6f3ee; padding: 22px 28px; border-bottom: 4px solid #e86400;">
        <div style="font-size: 11px; letter-spacing: 2.5px; text-transform: uppercase; color: #f1a05e; margin-bottom: 4px;">
          MELERIA GRUP
        </div>
        <h1 style="margin: 0; font-size: 20px; font-weight: 800; color: #f6f3ee;">
          ${isPriority ? 'SOLICITUD DE AVERÍA PRIORITARIA' : 'NUEVA SOLICITUD DE PRESUPUESTO'}
        </h1>
      </div>

      <div style="padding: 26px 28px;">
        <p style="margin: 0 0 18px; font-size: 13px; color: #5e574f;">
          Referencia: <strong style="color: #141414;">${escapeHtml(input.referenceCode)}</strong> &nbsp;•&nbsp; Fecha: ${escapeHtml(timestampStr)}
        </p>

        <table style="width: 100%; border-collapse: collapse; font-size: 14px; margin-bottom: 22px;">
          <tr>
            <td style="padding: 10px 12px; background: #f6f3ee; border: 1px solid #e9e3d8; width: 36%; font-weight: 700;">Cliente</td>
            <td style="padding: 10px 12px; border: 1px solid #e9e3d8;">${escapeHtml(input.fullName)}</td>
          </tr>
          <tr>
            <td style="padding: 10px 12px; background: #f6f3ee; border: 1px solid #e9e3d8; font-weight: 700;">Teléfono</td>
            <td style="padding: 10px 12px; border: 1px solid #e9e3d8;">
              <a href="tel:${escapeHtml(input.phoneNumber)}" style="color: #e86400; font-weight: 700; text-decoration: none;">
                ${escapeHtml(input.phoneNumber)}
              </a>
            </td>
          </tr>
          ${
            input.email
              ? `<tr>
            <td style="padding: 10px 12px; background: #f6f3ee; border: 1px solid #e9e3d8; font-weight: 700;">Correo</td>
            <td style="padding: 10px 12px; border: 1px solid #e9e3d8;">${escapeHtml(input.email)}</td>
          </tr>`
              : ''
          }
          <tr>
            <td style="padding: 10px 12px; background: #f6f3ee; border: 1px solid #e9e3d8; font-weight: 700;">Tipo de inmueble</td>
            <td style="padding: 10px 12px; border: 1px solid #e9e3d8;">${escapeHtml(clientTypeLabels[input.clientType])}</td>
          </tr>
          <tr>
            <td style="padding: 10px 12px; background: #f6f3ee; border: 1px solid #e9e3d8; font-weight: 700;">Municipio / Zona</td>
            <td style="padding: 10px 12px; border: 1px solid #e9e3d8;">${escapeHtml(input.locationCity)}</td>
          </tr>
          <tr>
            <td style="padding: 10px 12px; background: #f6f3ee; border: 1px solid #e9e3d8; font-weight: 700;">Especialidad</td>
            <td style="padding: 10px 12px; border: 1px solid #e9e3d8; font-weight: 700;">${escapeHtml(input.serviceCategory)}</td>
          </tr>
        </table>

        <div style="margin-bottom: 22px;">
          <div style="font-size: 12px; font-weight: 700; text-transform: uppercase; letter-spacing: 1px; color: #5e574f; margin-bottom: 8px;">
            Descripción del trabajo o avería
          </div>
          <div style="padding: 14px 16px; background: #f6f3ee; border-left: 4px solid #e86400; font-size: 14px; line-height: 1.6; white-space: pre-wrap;">${escapeHtml(input.projectDescription)}</div>
        </div>

        ${
          input.attachments.length > 0
            ? `<p style="font-size: 13px; color: #423d38; margin-bottom: 20px;">
                <strong>Archivos adjuntos en este correo:</strong> ${input.attachments.length} archivo(s) verificado(s).
              </p>`
            : ''
        }

        ${
          waUrl
            ? `<div style="margin-top: 18px;">
                <a href="${waUrl}" style="display: inline-block; background-color: #e86400; color: #ffffff; padding: 12px 22px; font-size: 13px; font-weight: 700; text-decoration: none;">
                  Responder al cliente por WhatsApp →
                </a>
              </div>`
            : ''
        }
      </div>
    </div>
  </div>`;

  const plainText = [
    `${isPriority ? 'AVERÍA PRIORITARIA' : 'NUEVA SOLICITUD DE PRESUPUESTO'} — ${input.referenceCode}`,
    `Fecha: ${timestampStr}`,
    `Cliente: ${input.fullName} (${clientTypeLabels[input.clientType]})`,
    `Teléfono: ${input.phoneNumber}`,
    input.email ? `Email: ${input.email}` : '',
    `Zona: ${input.locationCity}`,
    `Especialidad: ${input.serviceCategory}`,
    '',
    'Descripción:',
    input.projectDescription,
  ]
    .filter(Boolean)
    .join('\n');

  // 1. Envío vía SMTP (Gmail Contraseña de Aplicación o SMTP de hosting)
  if (smtpPass) {
    const smtpHost = envVal('SMTP_HOST') || 'smtp.gmail.com';
    const smtpPort = Number(envVal('SMTP_PORT') || 465);
    const smtpUser = envVal('SMTP_USER') || recipient;

    const mailPayload = {
      from: `"Meleria Grup Web" <${smtpUser}>`,
      to: recipient,
      replyTo: input.email || undefined,
      subject,
      text: plainText,
      html,
      attachments: input.attachments.map((att) => ({
        filename: att.filename,
        content: att.buffer,
        contentType: att.mimeType,
      })),
    };

    const sendViaPort = async (port: number) => {
      const transporter = nodemailer.createTransport({
        host: smtpHost,
        port,
        secure: port === 465,
        connectionTimeout: 8000,
        greetingTimeout: 8000,
        socketTimeout: 10000,
        auth: {
          user: smtpUser,
          pass: smtpPass,
        },
      });
      await transporter.sendMail(mailPayload);
    };

    try {
      await sendViaPort(smtpPort);
    } catch (err) {
      // Si el proveedor bloquea puerto 465 o caduca la conexión, reintentar por STARTTLS 587
      const msg = err instanceof Error ? err.message : '';
      const isAuthError = /535|Username and Password not accepted|Invalid login/i.test(msg);
      if (smtpPort === 465 && !isAuthError) {
        await sendViaPort(587);
      } else {
        throw err;
      }
    }
    return;
  }

  // 2. Respaldo vía API HTTP Resend (ideal para entornos Serverless como Vercel/Cloudflare/Netlify)
  if (resendKey) {
    const fromAddr = envVal('RESEND_FROM_EMAIL') || 'Meleria Grup Web <onboarding@resend.dev>';
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${resendKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: fromAddr,
        to: [recipient],
        reply_to: input.email || undefined,
        subject,
        text: plainText,
        html,
        attachments: input.attachments.map((att) => ({
          filename: att.filename,
          content: att.buffer.toString('base64'),
        })),
      }),
      signal: AbortSignal.timeout(12000),
    });

    if (!res.ok) {
      const errBody = await res.text().catch(() => '');
      throw new Error(`Error al enviar correo vía Resend (${res.status}): ${errBody}`);
    }
    return;
  }

  throw new Error(
    'El envío por correo aún requiere configurar SMTP_PASS (contraseña de aplicación de Gmail) o RESEND_API_KEY en las variables de entorno (.env).'
  );
}
