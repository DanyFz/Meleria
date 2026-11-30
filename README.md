# MELERIA — PLATAFORMA WEB COMERCIAL, GALERÍA ANTES/DESPUÉS Y PANEL CMS SEGURO

> **Zona Geográfica:** Barcelona y Área Metropolitana  
> **Lema Oficial:** *«Un solo equipo, todas las soluciones»*  
> **Stack:** Astro 5 SSR (`@astrojs/node`) + TypeScript + Tailwind CSS + Design Tokens + `sharp` + `zod` + Motor RAG Vectorial Local.

---

## 🚀 COMANDOS RÁPIDOS

```bash
# Iniciar servidor de desarrollo (http://localhost:4321)
npm run dev

# Compilar para producción
npm run build

# Ejecutar servidor standalone de producción
npm run start

# Reindexar código en el almacén vectorial RAG (docs/rag/vector_store.json)
npm run rag:index

# Buscar instantáneamente qué archivo y líneas tocar para cualquier cambio
npm run rag:search -- "cambiar colores y tema visual"
npm run rag:search -- "subir fotos antes y despues admin"
```

---

## 🔐 PANEL DE ADMINISTRACIÓN (`/admin`)

Accede en `http://localhost:4321/admin` (credenciales locales configurables en `.env`):
- **Usuario por defecto (local):** `admin`
- **Contraseña por defecto (local):** `MeleriaAdmin2026!`

Desde `/admin` puedes gestionar sin tocar código:
1. **📸 Subir Fotos y Galería:** Sube trabajos realizados (con opción de imagen **Antes + Después** para activar automáticamente el comparador interactivo). Todas las fotos se validan por *magic bytes*, eliminan metadatos EXIF y se convierten automáticamente a `.webp` optimizado con `sharp`.
2. **📋 Solicitudes de Presupuesto (CRM):** Consulta las peticiones recibidas desde la web, descarga de forma privada las fotos de averías enviadas por los clientes, cambia el estado (`Nuevo`, `Contactado`, `Presupuestado`, `Cerrado`) y responde en 1 clic por WhatsApp.
3. **⚙️ Datos del Negocio, 24h y Transición a S.L.:** Actualiza teléfonos, WhatsApp, horarios, activa Urgencias 24h cuando dispongáis de guardia nocturna o cambia de **Autónomo** a **Sociedad Limitada (S.L.)** propagando los datos automáticamente a toda la web y páginas legales.
4. **🎨 Estudio de Diseño y Temas:** Previsualiza y cambia en vivo entre 4 paletas estéticas (`corporate-slate`, `mediterranean-navy`, `warm-architect`, `industrial-amber`) y geometrías de bordes.

---

## 📚 DOCUMENTACIÓN Y RAG VECTORIAL

1. [Especificación de Requisitos (SRS)](file:///c:/Users/felip/Desktop/Meleria/docs/01_SRS_REQUISITOS_Y_ESPECIFICACION.md)
2. [Casos de Uso Detallados](file:///c:/Users/felip/Desktop/Meleria/docs/02_CASOS_DE_USO.md)
3. [Diagramas de Arquitectura en PlantUML](file:///c:/Users/felip/Desktop/Meleria/docs/03_DIAGRAMAS_PLANTUML.puml)
4. [Índice Vectorizado y Guía RAG](file:///c:/Users/felip/Desktop/Meleria/docs/04_INDICE_CONOCIMIENTO_VECTORIAL.md) y [Vector Store JSON](file:///c:/Users/felip/Desktop/Meleria/docs/rag/vector_store.json)
5. [Plan de Implementación](file:///c:/Users/felip/Desktop/Meleria/docs/05_PLAN_DE_IMPLEMENTACION_FUNCIONAL.md)
