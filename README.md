# MELERIA HOME SERVICES — PLATAFORMA WEB COMERCIAL Y PANEL CMS SERVERLESS

> **Zona Geográfica:** Barcelona y Área Metropolitana  
> **Lema Oficial:** *«Un solo equipo, todas las soluciones»*  
> **Contacto Oficial:** `+34 631 38 59 76` • `meleriahomeservices@gmail.com`  
> **Stack:** Astro 5 SSR (`@astrojs/vercel`) + TypeScript + Tailwind CSS + Design Tokens (`#e86400` / `#141414` / `#f6f3ee` / `Poppins`) + `@vercel/blob` + `nodemailer` / Resend + `sharp` + `zod` + Motor RAG Vectorial Local.

---

## 🚀 COMANDOS RÁPIDOS

```bash
# Iniciar servidor de desarrollo en red local (http://localhost:4321)
npm run dev

# Compilar para producción (Vercel Serverless / SSR)
npm run build

# Previsualizar compilación local
npm run preview

# Reindexar código en el almacén vectorial RAG (docs/rag/vector_store.json)
npm run rag:index

# Buscar instantáneamente qué archivo y líneas tocar para cualquier cambio
npm run rag:search -- "cambiar colores y tema visual"
npm run rag:search -- "envio de correos presupuesto smtp resend"
npm run rag:search -- "subir fotos vercel blob admin"
```

---

## ⚙️ VARIABLES DE ENTORNO (`.env` / Vercel)

Configura tus variables basándote en [`.env.example`](file:///c:/Users/felip/Desktop/Meleria/.env.example):
- `ADMIN_USERNAME` y `ADMIN_PASSWORD`: Credenciales del panel `/admin`.
- `SESSION_SECRET`: Clave secreta HMAC-SHA256 para firmar cookies `HttpOnly`.
- `SMTP_RECIPIENT_EMAIL`: Correo receptor de solicitudes (`meleriahomeservices@gmail.com`).
- `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`: Envío mediante contraseña de aplicación de Gmail (puerto 465 con respaldo automático a STARTTLS 587).
- `RESEND_API_KEY`: Alternativa API HTTP para envío de correos en entornos serverless.
- `BLOB_READ_WRITE_TOKEN`: Token de **Vercel Blob** para persistir en la nube las fotografías de proyectos y los ajustes guardados desde `/admin` (en local usa `storage/`).

---

## 🔐 PANEL DE ADMINISTRACIÓN (`/admin`)

Accede en `/admin` para gestionar en vivo sin tocar código:
1. **📸 Subir Fotos y Galería:** Sube trabajos realizados (con opción de imagen **Antes + Después**). Las fotos se validan por *magic bytes*, limpian EXIF con `sharp` a `.webp` y se guardan en **Vercel Blob** (o `storage/` en local). *(Nota: la visibilidad pública de la galería se controla con `SHOW_PORTFOLIO_PUBLICLY` en [`src/config/businessInfo.ts`](file:///c:/Users/felip/Desktop/Meleria/src/config/businessInfo.ts)).*
2. **⚙️ Datos del Negocio, 24h y Transición a S.L.:** Actualiza teléfonos, WhatsApp, correo, horarios, activa Urgencias 24h o cambia de **Autónomo** a **Sociedad Limitada (S.L.)**, propagando los datos automáticamente a toda la web y páginas legales.
3. **🎨 Estudio de Diseño y Temas:** Cambia entre las 4 paletas arquitectónicas (encabezadas por la identidad oficial Naranja/Carbón/Crema) y geometrías de bordes.

*(Las solicitudes de presupuesto y sus fotos adjuntas se desinfectan 100% en memoria y se envían directamente al correo corporativo sin almacenar datos personales sensibles en el servidor).*

---

## 📚 DOCUMENTACIÓN TÉCNICA Y RAG VECTORIAL

1. [Especificación de Requisitos (SRS)](file:///c:/Users/felip/Desktop/Meleria/docs/01_SRS_REQUISITOS_Y_ESPECIFICACION.md)
2. [Casos de Uso Detallados](file:///c:/Users/felip/Desktop/Meleria/docs/02_CASOS_DE_USO.md)
3. [Diagramas de Arquitectura en PlantUML](file:///c:/Users/felip/Desktop/Meleria/docs/03_DIAGRAMAS_PLANTUML.puml)
4. [Índice Vectorizado y Guía RAG](file:///c:/Users/felip/Desktop/Meleria/docs/04_INDICE_CONOCIMIENTO_VECTORIAL.md) y [Vector Store JSON](file:///c:/Users/felip/Desktop/Meleria/docs/rag/vector_store.json)
5. [Plan de Implementación y Estado Actual](file:///c:/Users/felip/Desktop/Meleria/docs/05_PLAN_DE_IMPLEMENTACION_FUNCIONAL.md)
