# Informe Técnico Integral y Guía de Sustentación — Plataforma Web Meleria Home Services

**Proyecto:** Plataforma Web Comercial Inbound, Panel CMS Híbrido y Motor RAG Vectorial  
**Marca:** Meleria Home Services (*«Un solo equipo, todas las soluciones»*)  
**Ámbito Operativo:** Barcelona y Área Metropolitana  
**Repositorio:** `main` sincronizado (`Astro 5 SSR` + `@astrojs/vercel` + `@vercel/blob` + `TypeScript` + `Tailwind CSS` + `Sharp` + `Zod` + `Nodemailer/Resend`)

---

## 1. Resumen Ejecutivo y Problema que Resuelve

El sector de reformas, reparaciones del hogar y mantenimiento en grandes áreas urbanas como Barcelona presenta dos fricciones críticas:
1. **Para el cliente (particular, comunidad de propietarios o empresa):** La dificultad de coordinar múltiples gremios por separado (fontanero, electricista, albañil, pintor, carpintero, climatización) y la desconfianza frente a servicios informales sin seguro ni garantía.
2. **Para el negocio en crecimiento:** La necesidad de proyectar desde el día uno una imagen corporativa sólida (operando inicialmente como **Autónomo** pero preparado para evolucionar a **Sociedad Limitada S.L.** y activar servicios **24/7** a futuro sin rehacer el software).

**Tesis central de diseño e ingeniería:** La web de Meleria no se concibió como un folleto estático informativo, sino como un **sistema comercial transaccional de captación (Inbound Lead Engine)** con seguridad de grado empresarial (OWASP), cumplimiento estricto de privacidad europea (**RGPD Zero-PII en disco**) y administración autónoma en la nube.

---

## 2. Arquitectura General del Sistema

La plataforma implementa una **Arquitectura Híbrida Serverless SSR (Server-Side Rendering)** sobre **Astro 5** y **Vercel**, separando estrictamente la presentación, las reglas de negocio, la seguridad perimetral y la persistencia.

### Justificación del Stack Tecnológico

| Decisión Tecnológica | Alternativa Descartada | Argumento Técnico de Sustentación |
|---|---|---|
| **Astro 5 SSR** (`astro.config.mjs`) | SPA tradicional (React puro) o WordPress | Entrega **HTML limpio con casi cero JavaScript** al cliente, logrando cargas instantáneas en redes móviles 4G y SEO nativo, sin los riesgos de plugins vulnerables de WordPress. |
| **Vercel Serverless + Vercel Blob** (`src/lib/store.ts`) | Servidor VPS rígido o disco efímero sin nube | Las funciones serverless escalan automáticamente a coste mínimo, mientras que `@vercel/blob` resuelve la persistencia de fotos WebP y ajustes del `/admin` en la nube con respaldo automático a disco local en desarrollo. |
| **TypeScript + Zod** (`src/pages/api/presupuesto.ts`) | JavaScript sin tipado | Garantiza integridad de extremo a extremo entre formularios, configuración fiscal y validaciones de servidor. |
| **Design Tokens CSS + Tailwind** (`src/styles/design-tokens.css`) | Estilos acoplados en cada componente | Desacopla al 100% la estructura funcional de la capa visual, permitiendo cambiar paletas y geometrías en tiempo real. |

---

## 3. Ingeniería UX/UI: Revelación Progresiva y Paridad Móvil / PC

1. **Identidad Corporativa Aplicada:** Naranja oficial Meleria (`#e86400`), Negro Carbón (`#141414`), Crema cálido (`#f6f3ee`), Piedra (`#e9e3d8`), Verde WhatsApp armónico (`#1f9d55`), tipografía `Poppins`, radio arquitectónico de `2px` y logotipos WebP/PNG en `public/brand/`.
2. **Buscador Inteligente con Tolerancia Fonética y Ortográfica (`Hero.astro` + `quickSearchIndex.ts`):** Normalización fonética española (`b/v`, `c/s/z`, `ll/y`, `h` muda, sin tildes) + distancia **Damerau-Levenshtein** (tolera letras invertidas como `auga` o `refroma`) + vocabulario local de Barcelona (*lampista, paleta, racholas, fuster*).
3. **Barra Inferior Tipo App en Móvil (`MobileBottomNav.astro`):** 4 accesos permanentes en la zona del pulgar (*Servicios, Avería, WhatsApp, Presupuesto*).
4. **Consola Interactiva de Urgencias (`EmergencySection.astro`):** 6 síntomas que generan recomendaciones inmediatas y enlaces dinámicos a WhatsApp sin prometer falsamente guardia 24/7.
5. **Explorador Maestro-Detalle + Configurador Multioficio (`ServicesSection.astro`):** Permite explorar las 7 especialidades sin scroll largo o combinar múltiples oficios en un paquete único.
6. **Visor Antes / Después sin Conflicto Táctil (`PortfolioSection.astro`):** Barra de control dedicada fuera de la imagen y flag `SHOW_PORTFOLIO_PUBLICLY` para activar la galería al disponer de fotografías reales.
7. **Asistente de Presupuesto en 2 Pasos + FAQs Lado a Lado (`BudgetForm.astro`).**

---

## 4. Los 7 Anillos de Seguridad (OWASP) y Privacidad Zero-PII

1. **Cabeceras HTTP OWASP (`src/middleware.ts`):** `Content-Security-Policy`, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy` y `HSTS`.
2. **Origin Guard + CSRF:** Validación de origen compatible con proxies de Vercel y token `X-CSRF-Token` obligatorio en mutaciones de `/api/admin/*`.
3. **Autenticación en Tiempo Constante + Sesiones Firmadas (`src/lib/security.ts`):** `crypto.timingSafeEqual` y cookies `HttpOnly; SameSite=Strict` firmadas con `HMAC-SHA256`.
4. **Rate-Limiting por IP:** Ventana deslizante en memoria contra fuerza bruta en login y spam en formularios.
5. **Anti-Bot Invisible:** Campo *honeypot* + verificación de tiempo mínimo de interacción humana (`> 1.2 s`).
6. **Inspección Binaria de *Magic Bytes* + Recodificación `Sharp`:** Verificación hexadecimal real del archivo y reconstrucción completa a `.webp` eliminando metadatos EXIF/GPS.
7. **Despacho *Zero-PII* en Memoria (`processUploadInMemory` + `src/lib/mailer.ts`):** Los adjuntos de clientes jamás se escriben en disco; viajan desde RAM por SMTP Gmail (`465`/`587`) o API de **Resend** hacia `meleriahomeservices@gmail.com`.

---

## 5. SEO Local Técnico e Innovación con Motor RAG Vectorial

* **SEO Local Barcelona:** 7 landing pages dinámicas (`/servicios/[slug]`), `sitemap-index.xml` automático y marcado estructurado JSON-LD (`HomeAndConstructionBusiness`, `FAQPage`, `BreadcrumbList`).
* **Motor RAG Vectorial Local (`scripts/rag-engine.mjs`):** Fragmenta código y anclas arquitectónicas (`135 fragmentos`, `4.433 términos`), aplica *stemming* y expansión de sinónimos, y calcula vectores TF-IDF normalizados ($L_2$) con similitud coseno para localizar en milisegundos qué archivo y líneas modificar (`npm run rag:search`).

---

## 6. Preguntas Clave de Sustentación y Respuestas

1. **¿Por qué no almacenar los leads de clientes en base de datos web?** Por minimización de datos RGPD (*Zero-PII Storage*): procesarlos en RAM y despacharlos directo al correo corporativo elimina el riesgo de exposición de datos personales y fotos privadas en la nube.
2. **¿Cómo se previene la subida de malware disfrazado de imagen?** Doble barrera: validación hexadecimal de *magic bytes* y re-codificación completa de píxeles a WebP mediante `sharp`, destruyendo cualquier payload oculto o EXIF.
3. **¿Cómo persisten las fotos del catálogo en Vercel si es serverless?** Mediante almacenamiento híbrido en `src/lib/store.ts` que conecta transparentemente con `@vercel/blob` en producción y con escritura atómica local en desarrollo.
4. **¿Cómo escala el software cuando la empresa pase de Autónomo a Sociedad Limitada o active urgencias 24h?** Desde `/admin` sin tocar código: `getSiteSettings()` propaga instantáneamente la nueva forma jurídica, CIF y horario 24/7 a toda la interfaz, páginas legales y Schema.org.
