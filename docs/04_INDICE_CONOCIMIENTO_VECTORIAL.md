# ÍNDICE DE CONOCIMIENTO VECTORIZADO Y MOTOR RAG LOCAL (v3.0 — Sincronizado con Git)
## LOCALIZADOR INSTANTÁNEO DE IMPACTO DE CAMBIOS

> **Motor RAG Ejecutable Integrado:**  
> Código en [`scripts/rag-engine.mjs`](file:///c:/Users/felip/Desktop/Meleria/scripts/rag-engine.mjs) con almacén vectorial en [`docs/rag/vector_store.json`](file:///c:/Users/felip/Desktop/Meleria/docs/rag/vector_store.json).  
> - Reindexar tras cambios: `npm run rag:index`  
> - Buscar archivo y líneas exactas: `npm run rag:search -- "<consulta>"`

---

### TABLA SEMÁNTICA DE NÓDULOS ARQUITECTÓNICOS ACTUALIZADOS

| ID Nódulo | Dominio | Triggers / Consultas Típicas | Archivos Exactos | Estado Actual en Git |
|---|---|---|---|---|
| **VEC-DESIGN-001** | **Identidad Oficial, Logos y Design Tokens** | `colores`, `naranja`, `crema`, `carbón`, `poppins`, `logos`, `bordes`, `temas` | `src/styles/design-tokens.css`<br>`tailwind.config.mjs`<br>`public/brand/*` y `Logos/*`<br>`src/components/common/LiveThemeSwitcher.astro` | Identidad oficial aplicada: `#e86400` (Naranja), `#141414` (Carbón), `#f6f3ee` (Crema), `#1f9d55` (Verde WhatsApp), fuente `Poppins`, radio `2px` y logotipos WebP/PNG HD. |
| **VEC-ADMIN-002** | **Panel CMS (`/admin`)** | `admin`, `panel`, `subir fotos`, `datos negocio`, `temas`, `login` | `src/pages/admin/index.astro`<br>`src/pages/admin/login.astro`<br>`src/pages/api/admin/projects.ts`<br>`src/pages/api/admin/settings.ts` | 3 pestañas activas: Subir Fotos y Galería, Datos del Negocio/24h/S.L., y Estudio de Diseño. Detecta automáticamente si `Vercel Blob` está conectado. |
| **VEC-SECURITY-003** | **Seguridad OWASP, Sesiones y Sanitización en Memoria** | `seguridad`, `csp`, `csrf`, `hmac`, `magic bytes`, `sharp`, `webp`, `origen`, `vercel` | `src/lib/security.ts`<br>`src/middleware.ts`<br>`src/pages/api/auth/*` | Validación de origen proxy-aware (`isAllowedOrigin` para `.vercel.app` y `meleria.com`), CSP con `*.public.blob.vercel-storage.com`, sesiones HMAC `HttpOnly` y `processUploadInMemory`. |
| **VEC-MAILER-004** | **Motor de Correo y Presupuestos Zero-PII** | `correo`, `email`, `smtp`, `gmail`, `resend`, `nodemailer`, `presupuesto`, `adjuntos` | `src/lib/mailer.ts`<br>`src/pages/api/presupuesto.ts`<br>`src/components/home/BudgetForm.astro` | Desinfecta fotos/PDFs en memoria sin guardarlos en servidor y envía correo HTML corporativo a `meleriahomeservices@gmail.com` vía SMTP (465/587) o API de Resend, con botón directo a WhatsApp del cliente. |
| **VEC-STORE-005** | **Persistencia Híbrida (Vercel Blob + Local)** | `blob`, `vercel`, `storage`, `autónomo`, `sociedad limitada`, `SL`, `teléfono`, `24h` | `src/lib/store.ts`<br>`src/config/businessInfo.ts`<br>`storage/settings.json`<br>`astro.config.mjs` | Adaptador `@astrojs/vercel`. Si existe `BLOB_READ_WRITE_TOKEN` guarda ajustes e imágenes en Vercel Blob; en local usa `storage/`. Teléfono activo: `+34 631 38 59 76`. |
| **VEC-GALLERY-006** | **Galería Antes/Después e Interruptor Público** | `trabajos realizados`, `galería`, `antes y después`, `ocultar galería`, `SHOW_PORTFOLIO_PUBLICLY` | `src/config/businessInfo.ts` (`SHOW_PORTFOLIO_PUBLICLY`)<br>`src/components/home/PortfolioSection.astro`<br>`src/pages/trabajos.astro` | `SHOW_PORTFOLIO_PUBLICLY = false` mantiene oculta la galería públicamente hasta subir fotos reales de obras desde `/admin`, conservando todo el visor intacto. |
| **VEC-SEARCH-UX-007** | **Buscador Difuso, Urgencias, Multioficio y SEO BCN** | `acceso rápido`, `agua`, `errores ortográficos`, `urgencias`, `combinar oficios`, `barcelona`, `seo` | `src/data/quickSearchIndex.ts`<br>`src/components/home/Hero.astro`<br>`src/components/home/EmergencySection.astro`<br>`src/components/home/ServicesSection.astro`<br>`src/components/home/CompanyHubSection.astro`<br>`src/pages/servicios/[slug].astro` | Motor fonético/Damerau-Levenshtein en Hero, consola de 6 síntomas de urgencia, configurador multioficio, selector de 10 distritos de BCN y 7 páginas SEO por oficio. |
