# PLAN DE IMPLEMENTACIÓN FUNCIONAL
## ENFOQUE: «FUNCIONALIDAD PRIMERO, DISEÑO ESTÉTICO DESPUÉS»

---

## 1. FILOSOFÍA DE DESARROLLO

Siguiendo la directriz del proyecto:
1. **Fase Funcional Inicial:** Desarrollaremos todos los flujos interactivos, validación de formularios, subida y comprobación de archivos, llamadas a WhatsApp con textos parametrizados, visualización del catálogo de servicios, banners de urgencias y páginas legales con una maquetación clara, limpia y accesible (wireframe funcional interactivo).
2. **Revisión y Aprobación del Cliente:** Se prueba la funcionalidad con el cliente (que los botones llamen donde deben, que el formulario pida lo que se necesita, que las advertencias de no-24h y seguro de RC estén claras, que la navegación sea intuitiva).
3. **Capa Estética y Look & Feel:** Una vez aprobada la lógica, se integran los colores corporativos definitivos, el logotipo en alta resolución, las fotografías seleccionadas (reales y de apoyo) y las micro-animaciones.

---

## 2. STACK TECNOLÓGICO RECOMENDADO

| Capa | Tecnología | Justificación Técnica |
|---|---|---|
| **Framework Frontend** | React / Next.js (App Router) o Astro / Vite + React | Excelente rendimiento, soporte SEO nativo (SSR/SSG), arquitectura de componentes limpia y tipada con TypeScript. |
| **Lenguaje** | TypeScript | Tipado estricto para evitar errores en producción, especialmente en la configuración fiscal y esquemas de formularios. |
| **Estilos y Layout** | Tailwind CSS | Permite cambiar colores globales, tipografías y bordes en minutos a través de `tailwind.config.js` sin tocar el código funcional. |
| **Validación de Formularios** | Zod + React Hook Form | Validación rigurosa de teléfonos de España, correos, sanitización de caracteres y comprobación de tamaño/tipo de fotos. |
| **Seguridad de Envío** | Honeypot Token + API Route Serverless / Resend SMTP | Protección anti-spam sin necesidad de captchas invasivos que arruinen la conversión comercial. |
| **SEO y Metadatos** | Schema.org JSON-LD | Máxima visibilidad en búsquedas locales de Google en Barcelona. |

---

## 3. FASES DE EJECUCIÓN

### FASE 1: Estructuración de Datos y Configuración Desacoplada
- [x] Documento de Requisitos de Software (SRS) completo.
- [x] Casos de Uso y Matriz de Actores.
- [x] Diagramas de Sistema en PlantUML (Casos de uso, Secuencia de presupuestos, Secuencia de urgencias, Arquitectura, Sitemap).
- [x] Índice Semántico / Vectorizado (`KNOWLEDGE_INDEX_VECTORIAL.json` y `.md`).
- [ ] Creación del archivo de configuración central: `src/config/businessInfo.ts`.
- [ ] Creación de la base de datos de servicios: `src/data/servicesData.ts`.

### FASE 2: Prototipo Funcional Interactivo
- [ ] Implementación de navegación y cabecera fija con accesos rápidos.
- [ ] Módulo Hero con doble llamada a la acción: «Tengo una Avería» vs «Solicitar Presupuesto».
- [ ] Catálogo interactivo de 7 categorías de servicios con filtros.
- [ ] Sección de Urgencias y Averías con aviso de disponibilidad (no 24h) y enlace a WhatsApp tipificado.
- [ ] Formulario de Presupuesto con validación de teléfono, selección de servicio y selector de archivos (máx 3 fotos < 5MB).
- [ ] Bloque de Confianza: Seguro de Responsabilidad Civil y Garantía Legal conforme a normativa.
- [ ] Banner de consentimiento de cookies conforme al RGPD.

### FASE 3: Presentación, Prueba y Validación con el Cliente
- [ ] Demostración del funcionamiento de los formularios y envíos.
- [ ] Prueba de llamadas directas y enlaces a WhatsApp en dispositivos móviles y ordenadores.
- [ ] Confirmación de los textos legales, seguros y advertencias de horarios.
- [ ] Recopilación de feedback y ajustes funcionales.

### FASE 4: Capa de Diseño, Branding y Acabados Visuales
- [ ] Integración del logotipo final y paleta cromática acordada.
- [ ] Sustitución de marcadores de posición por fotografías reales de trabajos y banco de imágenes profesional de alta resolución.
- [ ] Slider interactivo de «Antes y Después» para proyectos de reformas finalizados.
- [ ] Pulido de microinteracciones, transiciones suaves y estados hover/focus.

### FASE 5: Optimización, Seguridad Final y Puesta en Producción
- [ ] Configuración del dominio definitivo y certificado SSL Let's Encrypt / Cloudflare.
- [ ] Auditoría de seguridad (cabeceras HTTP seguras, sanitización de archivos, rate limiting).
- [ ] Auditoría de rendimiento Google Lighthouse (objetivo >90 en móvil y desktop).
- [ ] Conexión y optimización con Google Business Profile (Google Maps) y envío de sitemap a Google Search Console.
