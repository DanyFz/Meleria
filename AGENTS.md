# Meleria — Reglas Globales del Proyecto (AGENTS.md)

1. **Localización Instantánea vía RAG:** Antes de buscar manualmente por todo el repositorio, ejecuta `npm run rag:search -- "<consulta>"` para localizar el archivo y rango de líneas exacto. Tras crear o modificar componentes/rutas, ejecuta `npm run rag:index`.
2. **Identidad Corporativa y Sistema de Design Tokens Obligatorio:**
   - Respetar la identidad oficial de **Meleria Home Services**: Naranja oficial (`#e86400` / `--brand-500`), Negro carbón (`#141414` / `--slate-950`), Crema (`#f6f3ee` / `--slate-50`), Verde armónico (`--emerald-*`), tipografía `Poppins` y geometría arquitectónica (`border-radius: 2px`) definidos en `src/styles/design-tokens.css` y `tailwind.config.mjs`.
   - Usar siempre tokens semánticos (`brand-*`, `slate-*`, `emerald-*`, `emergency-*`) y los logotipos optimizados de `public/brand/`.
3. **Paridad Estricta Celular (375px) + Computador (1440px):**
   - Prohibido anidar sliders táctiles (`input[type="range"]`) dentro de contenedores con scroll horizontal (`overflow-x-auto`).
   - Áreas táctiles mínimas de `40px–44px` en móvil y cero desbordamientos horizontales de página (`overflow-x-hidden`).
   - Condensar jerarquía mediante revelación progresiva (pestañas, visores maestro-detalle y asistentes por pasos).
4. **Reglas Innegociables de Negocio, Serverless y Seguridad:**
   - Respetar `SHOW_PORTFOLIO_PUBLICLY` en `src/config/businessInfo.ts` (mantiene oculta la galería pública hasta disponer de fotos reales sin eliminar el módulo) y `is24HoursActive` (no prometer guardia nocturna 24/7 mientras esté en `false`).
   - Mantener desacoplados los datos fiscales (`Autónomo` -> `Sociedad Limitada`) en `getSiteSettings()` con persistencia híbrida (`@vercel/blob` en producción Vercel y `storage/` en local).
   - Procesar adjuntos de clientes 100% en memoria (`processUploadInMemory` con validación de *magic bytes* y recodificación `sharp` WebP) enviándolos directo por correo (`src/lib/mailer.ts` vía SMTP Gmail / Resend) sin almacenar PII de leads en disco.
