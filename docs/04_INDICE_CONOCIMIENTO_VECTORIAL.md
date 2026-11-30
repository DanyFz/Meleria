# ÍNDICE DE CONOCIMIENTO VECTORIZADO Y MOTOR RAG LOCAL
## LOCALIZADOR INSTANTÁNEO DE IMPACTO DE CAMBIOS

> **Motor RAG Ejecutable Integrado:**  
> Además de esta tabla semántica, el proyecto cuenta con un motor vectorial TF-IDF + Similitud Coseno en [`scripts/rag-engine.mjs`](file:///c:/Users/felip/Desktop/Meleria/scripts/rag-engine.mjs) con índice persistido en [`docs/rag/vector_store.json`](file:///c:/Users/felip/Desktop/Meleria/docs/rag/vector_store.json).  
> - Reindexar tras nuevos archivos: `npm run rag:index`  
> - Buscar dónde hacer un cambio sin leer todo el proyecto: `npm run rag:search -- "cambiar colores y diseño"`

---

### TABLA SEMÁNTICA DE NÓDULOS ARQUITECTÓNICOS (v2.0)

| ID Nódulo | Dominio | Triggers / Consultas Típicas | Archivos Exactos | Notas de Optimización |
|---|---|---|---|---|
| **VEC-DESIGN-001** | **Design Tokens y Temas Visuales** | `colores`, `paleta`, `diseño`, `tema`, `bordes`, `fuentes`, `tailwind` | `src/styles/design-tokens.css`<br>`tailwind.config.mjs`<br>`src/pages/admin/index.astro` (Tab Diseño) | 4 paletas listas (`corporate-slate`, `mediterranean-navy`, `warm-architect`, `industrial-amber`) + cambio en vivo desde `/admin`. |
| **VEC-ADMIN-002** | **Panel de Administración CMS** | `admin`, `panel`, `subir fotos`, `gestionar proyectos`, `ver presupuestos` | `src/pages/admin/index.astro`<br>`src/pages/admin/login.astro`<br>`src/pages/api/admin/*` | Permite subir fotos Antes/Después, gestionar solicitudes de clientes y editar datos del negocio sin tocar código. |
| **VEC-SECURITY-003** | **Seguridad, Sesiones y Subidas** | `seguridad`, `login`, `password`, `hmac`, `magic bytes`, `sharp`, `webp`, `antispam` | `src/lib/security.ts`<br>`src/middleware.ts`<br>`.env` | Cabeceras HTTP CSP/OWASP, cookies `HttpOnly` + `SameSite=Strict`, CSRF, rate-limit por IP y recodificación WebP con limpieza EXIF. |
| **VEC-GALLERY-004** | **Galería y Antes / Después** | `galería`, `trabajos realizados`, `antes y después`, `slider`, `obras` | `src/components/home/PortfolioSection.astro`<br>`src/pages/trabajos.astro`<br>`src/pages/media/projects/[filename].ts` | Comparador interactivo accesible por ratón/táctil/teclado alimentado desde `storage/projects.json`. |
| **VEC-STORE-005** | **Datos Dinámicos, 24h y S.L.** | `teléfono`, `whatsapp`, `autónomo`, `sociedad limitada`, `SL`, `CIF`, `24 horas` | `src/lib/store.ts`<br>`src/config/businessInfo.ts`<br>`storage/settings.json` | Escritura atómica JSON. Cambiar de Autónomo a S.L. o activar 24h actualiza toda la web y textos legales al instante. |
| **VEC-BUDGET-006** | **Formulario y API Presupuestos** | `formulario`, `presupuesto`, `adjuntar fotos`, `PDF`, `código referencia` | `src/components/home/BudgetForm.astro`<br>`src/pages/api/presupuesto.ts`<br>`src/pages/api/admin/lead-file/[filename].ts` | Validación Zod + Honeypot + custodia privada de fotos de clientes fuera de `public/`. |
| **VEC-SEO-007** | **SEO Local Barcelona y FAQs** | `seo`, `barcelona`, `schema.org`, `sitemap`, `preguntas frecuentes`, `servicios` | `src/pages/servicios/[slug].astro`<br>`src/components/home/FaqSection.astro`<br>`src/layouts/Layout.astro` | 7 landing pages individuales por oficio + `HomeAndConstructionBusiness`, `FAQPage`, `BreadcrumbList` y `@astrojs/sitemap`. |
