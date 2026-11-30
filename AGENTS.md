# Meleria — Reglas Globales del Proyecto (AGENTS.md)

1. **Localización Instantánea vía RAG:** Antes de buscar manualmente por todo el repositorio, ejecuta `npm run rag:search -- "<consulta>"` para localizar el archivo y rango de líneas exacto. Tras crear o modificar componentes/rutas, ejecuta `npm run rag:index`.
2. **Sistema de Design Tokens Obligatorio:** Nunca uses colores corporativos rígidos fuera de `brand-*`, `slate-*`, `emerald-*` o `emergency-*` definidos en `src/styles/design-tokens.css` y `tailwind.config.mjs`, garantizando que el selector de temas en vivo funcione en el 100% de la interfaz.
3. **Paridad Estricta Celular (375px) + Computador (1440px):**
   - Prohibido anidar sliders táctiles (`input[type="range"]`) dentro de contenedores con scroll horizontal (`overflow-x-auto`).
   - Áreas táctiles mínimas de `40px–44px` en móvil y cero desbordamientos horizontales de página (`overflow-x-hidden`).
   - Condensar jerarquía mediante revelación progresiva (pestañas, visores maestro-detalle y asistentes por pasos).
4. **Reglas Innegociables de Negocio y Seguridad:**
   - Respetar el interruptor dinámico `is24HoursActive` (no prometer guardia nocturna 24/7 mientras esté en `false`).
   - Mantener desacoplados los datos fiscales (`Autónomo` -> `Sociedad Limitada`) en `getSiteSettings()`.
   - Validar toda subida de archivos por *magic bytes* y recodificación `sharp` WebP en `src/lib/security.ts`.
