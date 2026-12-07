import { defineMiddleware } from 'astro:middleware';
import { ADMIN_COOKIE_NAME, verifyAdminSessionToken } from '@/lib/security';

function isAllowedOrigin(request: Request): boolean {
  const originHeader = request.headers.get('origin');
  if (!originHeader) return true;

  try {
    const originHost = new URL(originHeader).host.toLowerCase();
    const requestHost = (
      request.headers.get('x-forwarded-host') ||
      request.headers.get('host') ||
      ''
    )
      .split(',')[0]
      .trim()
      .toLowerCase();

    if (requestHost && originHost === requestHost) return true;

    const originHostname = new URL(originHeader).hostname.toLowerCase();
    return (
      originHostname === 'localhost' ||
      originHostname === '127.0.0.1' ||
      originHostname.endsWith('.vercel.app') ||
      originHostname === 'meleria.com' ||
      originHostname.endsWith('.meleria.com')
    );
  } catch {
    return false;
  }
}

export const onRequest = defineMiddleware(async (context, next) => {
  const { url, cookies, locals, redirect, request } = context;

  // 0. Validar origen en peticiones mutadoras compatible con proxy/dominios de Vercel
  if (['POST', 'PUT', 'PATCH', 'DELETE'].includes(request.method) && !isAllowedOrigin(request)) {
    return new Response(
      JSON.stringify({ ok: false, error: 'Origen de petición no permitido.' }),
      { status: 403, headers: { 'Content-Type': 'application/json' } }
    );
  }

  // 1. Verificar sesión de administrador si existe cookie
  const rawToken = cookies.get(ADMIN_COOKIE_NAME)?.value;
  const session = verifyAdminSessionToken(rawToken);
  locals.adminSession = session;

  // 2. Proteger páginas /admin (excepto /admin/login)
  if (url.pathname.startsWith('/admin') && !url.pathname.startsWith('/admin/login')) {
    if (!session) {
      return redirect('/admin/login');
    }
  }

  // 3. Proteger endpoints /api/admin/* + validar token CSRF en mutaciones
  if (url.pathname.startsWith('/api/admin')) {
    if (!session) {
      return new Response(JSON.stringify({ ok: false, error: 'No autorizado.' }), {
        status: 401,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    if (['POST', 'PUT', 'PATCH', 'DELETE'].includes(request.method)) {
      const csrfHeader = request.headers.get('x-csrf-token');
      if (!csrfHeader || csrfHeader !== session.csrf) {
        return new Response(
          JSON.stringify({ ok: false, error: 'Token de seguridad CSRF inválido o expirado.' }),
          {
            status: 403,
            headers: { 'Content-Type': 'application/json' },
          }
        );
      }
    }
  }

  const response = await next();

  // 4. Inyectar cabeceras de seguridad HTTP (OWASP Hardening)
  response.headers.set('X-Content-Type-Options', 'nosniff');
  response.headers.set('X-Frame-Options', 'DENY');
  response.headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');
  response.headers.set(
    'Permissions-Policy',
    'camera=(), microphone=(), geolocation=(), payment=()'
  );
  response.headers.set(
    'Content-Security-Policy',
    [
      "default-src 'self'",
      "script-src 'self' 'unsafe-inline'",
      "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
      "font-src 'self' https://fonts.gstatic.com data:",
      "img-src 'self' data: blob: https://*.public.blob.vercel-storage.com",
      "connect-src 'self'",
      "frame-ancestors 'none'",
      "base-uri 'self'",
      "form-action 'self'",
      "object-src 'none'",
    ].join('; ')
  );

  if (url.protocol === 'https:') {
    response.headers.set(
      'Strict-Transport-Security',
      'max-age=63072000; includeSubDomains; preload'
    );
  }

  // Evitar caché en rutas de administración
  if (url.pathname.startsWith('/admin') || url.pathname.startsWith('/api/admin')) {
    response.headers.set('Cache-Control', 'no-store, no-cache, must-revalidate, private');
  }

  return response;
});
