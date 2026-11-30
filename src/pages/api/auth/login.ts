import type { APIRoute } from 'astro';
import {
  ADMIN_COOKIE_NAME,
  checkRateLimit,
  createAdminSessionToken,
  getClientIp,
  verifyAdminCredentials,
} from '@/lib/security';

export const POST: APIRoute = async ({ request, cookies, clientAddress }) => {
  const ip = getClientIp(request, clientAddress);
  const rate = checkRateLimit(`login:${ip}`, 5, 15 * 60 * 1000);

  if (!rate.allowed) {
    return new Response(
      JSON.stringify({
        ok: false,
        error: `Demasiados intentos fallidos. Espera ${Math.ceil(
          rate.retryAfterSec / 60
        )} minutos.`,
      }),
      { status: 429, headers: { 'Content-Type': 'application/json' } }
    );
  }

  try {
    const body = await request.json();
    const username = String(body.username || '');
    const password = String(body.password || '');

    if (!verifyAdminCredentials(username, password)) {
      return new Response(
        JSON.stringify({ ok: false, error: 'Usuario o contraseña incorrectos.' }),
        { status: 401, headers: { 'Content-Type': 'application/json' } }
      );
    }

    const session = createAdminSessionToken(username.trim());
    const isSecure = new URL(request.url).protocol === 'https:';

    cookies.set(ADMIN_COOKIE_NAME, session.token, {
      path: '/',
      httpOnly: true,
      sameSite: 'strict',
      secure: isSecure,
      maxAge: session.maxAgeSec,
    });

    return new Response(JSON.stringify({ ok: true }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch {
    return new Response(JSON.stringify({ ok: false, error: 'Petición inválida.' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    });
  }
};
