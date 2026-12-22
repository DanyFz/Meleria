# PLAN DE IMPLEMENTACIÓN Y ESTADO ACTUAL DEL PROYECTO
## SINCRONIZADO CON REPOSITORIO GIT (`origin/main`)

---

## 1. STACK TECNOLÓGICO EN PRODUCCIÓN

| Capa | Tecnología Activa en Git | Propósito |
|---|---|---|
| **Framework & SSR** | Astro 5 (`output: 'server'`) + `@astrojs/vercel` | Renderizado SSR ultrarrápido desplegable en Vercel Serverless. |
| **Identidad y Estilos** | Tailwind CSS + `src/styles/design-tokens.css` | Paleta oficial Meleria: Naranja (`#e86400`), Carbón (`#141414`), Crema (`#f6f3ee`), Verde WhatsApp (`#1f9d55`), fuente `Poppins` y logotipos WebP/PNG en `public/brand/`. |
| **Almacenamiento CMS** | `@vercel/blob` + fallback local `storage/` | Persistencia en la nube para fotografías de proyectos y configuración editable desde `/admin`. |
| **Correo y Privacidad** | `src/lib/mailer.ts` (`nodemailer` SMTP + Resend API) | Desinfección en memoria (`sharp` WebP / PDF) y envío directo a `meleriahomeservices@gmail.com` sin almacenar PII de clientes en el servidor. |
| **Seguridad** | `src/middleware.ts` + `src/lib/security.ts` + `zod` | Cabeceras OWASP CSP, validación de origen Vercel/dominio, sesiones HMAC-SHA256 `HttpOnly`, CSRF, Honeypot, Rate-Limiting y verificación de *magic bytes*. |
| **Localización IA / RAG** | `scripts/rag-engine.mjs` -> `docs/rag/vector_store.json` | Búsqueda vectorial local por similitud coseno TF-IDF para mantenimiento instantáneo. |

---

## 2. ESTADO DE LAS FASES DE EJECUCIÓN

### FASE 1: Documentación, Arquitectura y RAG
- [x] Especificación de Requisitos (SRS), Casos de Uso y Diagramas PlantUML.
- [x] Configuración central desacoplada (`src/config/businessInfo.ts` y `src/lib/store.ts`) lista para transición de Autónomo a Sociedad Limitada (S.L.).
- [x] Catálogo estructurado de las 7 especialidades (`src/data/servicesData.ts`) y diccionario semántico/fonético (`src/data/quickSearchIndex.ts`).
- [x] Motor RAG vectorial ejecutable (`npm run rag:index` / `npm run rag:search`) y suite de 4 Skills en `.agents/skills/`.

### FASE 2: Funcionalidad Comercial y UX Mobile-First + Desktop
- [x] Cabecera ejecutiva con logotipo oficial + barra inferior móvil tipo App (`MobileBottomNav.astro`).
- [x] Hero con buscador instantáneo tolerante a errores ortográficos y modismos de Barcelona.
- [x] Consola interactiva de Urgencias y Reparaciones (6 síntomas con mensaje dinámico a WhatsApp `+34 631 38 59 76` y aviso transparente de horario sin prometer 24/7 nocturno).
- [x] Explorador Maestro-Detalle de las 7 especialidades + Configurador Multioficio interactivo.
- [x] Hub corporativo por pestañas: Seguro de Responsabilidad Civil, Garantía Legal, Comunidades/Empresas, Método en 4 pasos, Mapa de 10 distritos de Barcelona y Quiénes Somos.
- [x] Asistente de Presupuesto en 2 pasos con adjuntos verificados en memoria y envío directo por email (`meleriahomeservices@gmail.com`).

### FASE 3: Identidad Corporativa y Diseño Visual
- [x] Integración de logotipos oficiales HD en `Logos/` y versiones optimizadas WebP/PNG en `public/brand/` + `og-cover.jpg`.
- [x] Aplicación de la paleta oficial Meleria Home Services (`#e86400`, `#141414`, `#f6f3ee`) y tipografía `Poppins` con geometría arquitectónica (`2px`).
- [x] Visor Antes / Después construido y preparado tras el interruptor `SHOW_PORTFOLIO_PUBLICLY = false` hasta cargar fotografías reales de obras.

### FASE 4: Puesta en Marcha Final en Producción (Vercel)
- [x] Adaptador `@astrojs/vercel` y soporte `@vercel/blob` integrados.
- [ ] Configurar en el panel de Vercel las variables de entorno de producción (`ADMIN_PASSWORD`, `SESSION_SECRET`, `SMTP_PASS` o `RESEND_API_KEY`, y conectar `BLOB_READ_WRITE_TOKEN`).
- [ ] Cambiar `SHOW_PORTFOLIO_PUBLICLY = true` en `src/config/businessInfo.ts` cuando se suban las primeras fotos reales de trabajos desde `/admin`.
- [ ] Conectar el dominio definitivo y vincular ficha de Google Business Profile / Search Console.
