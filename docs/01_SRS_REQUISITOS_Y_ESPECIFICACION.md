# ESPECIFICACIÓN DE REQUISITOS DE SOFTWARE (SRS)
## PROYECTO: PLATAFORMA WEB INTEGRAL - REFORMAS, INSTALACIONES Y MANTENIMIENTO
**Marca / Nombre Comercial:** Meleria (Evolutivo a Sociedad Limitada)  
**Zona de Cobertura Principal:** Barcelona y Área Metropolitana  
**Lema:** *«Un solo equipo, todas las soluciones»*  
**Estado del Documento:** Versión 1.0 - Aprobado para Planificación y Desarrollo Funcional  

---

## 1. INTRODUCCIÓN Y VISIÓN DEL PRODUCTO

### 1.1 Propósito
El propósito de este documento es definir de forma rigurosa los requisitos funcionales, no funcionales, reglas de negocio, arquitectura de seguridad y datos requeridos para el desarrollo de la plataforma web de captación comercial y servicios para la marca.

### 1.2 Visión del Negocio
La web no es un folleto estático corporativo; es una **herramienta comercial de alta conversión (Inbound & Direct Contact)** orientada a:
1. Posicionarse en Barcelona y municipios limítrofes como el contacto único de confianza para cualquier necesidad de hogar o negocio.
2. Captar leads calificados mediante tres canales directos: WhatsApp con mensaje contextualizado, llamada telefónica con click-to-call y formulario estructurado para solicitud de presupuestos (con capacidad de adjuntar fotos).
3. Transmitir credibilidad técnica, seriedad y respaldo legal inmediato: visibilidad de **Seguro de Responsabilidad Civil (RC)**, **Garantía legal conforme a normativa vigente** y capacidad de atención tanto a particulares como a comunidades de vecinos y empresas.

### 1.3 Escalabilidad y Transición Societaria
- **Fase Actual:** Explotación bajo persona física / trabajador autónomo con nombre comercial registrado.
- **Fase Futura (Pre-diseñada en código):** Migración a Sociedad Limitada (S.L.) sin necesidad de rehacer la web, rediseñar o alterar el SEO. Toda la capa de datos fiscales, razón social, CIF/NIF y política legal estará centralizada en un único módulo de configuración (`business.config.ts`).
- **Escalabilidad de Servicios:** La plataforma dispondrá de flags de activación/desactivación rápida para:
  - Servicio 24/7 (actualmente desactivado, operando en horario laboral prioritario).
  - Nuevas áreas geográficas fuera de Barcelona (expansión metropolitana/Cataluña).
  - Portal de contratos de mantenimiento preventivo para empresas y administradores de fincas.

---

## 2. PÚBLICO OBJETIVO Y SEGMENTACIÓN (BUYER PERSONAS)

1. **Particular / Propietario de Vivienda:** Busca solucionar una avería urgente (fuga de agua, cortocircuito) o emprender una reforma parcial o integral sin el estrés de gestionar múltiples gremios.
2. **Comunidad de Propietarios y Administradores de Fincas:** Requieren rapidez de respuesta, facturación formal, seguro de RC en regla, mantenimiento preventivo de bajantes, cuadros eléctricos comunitarios, pintura de porterías y escaleras.
3. **Propietarios de Negocios, Locales y Oficinas:** Necesitan acondicionamiento rápido, climatización, reformas para licencias de apertura o mantenimiento correctivo sin interrumpir su actividad comercial.

---

## 3. CATÁLOGO ESTRUCTURADO DE SERVICIOS

La arquitectura de servicios se divide en 7 categorías principales, con una taxonomía modular:

| Código | Categoría | Servicios Principales Incluidos |
|---|---|---|
| **SERV-01** | **Reformas y Construcción** | Reformas integrales de viviendas y locales, reformas parciales (baños, cocinas), albañilería general, tabiquería, rehabilitación de espacios. |
| **SERV-02** | **Electricidad** | Instalaciones eléctricas en baja tensión, cuadros eléctricos, boletines, reparación de averías, detección de cortocircuitos, iluminación LED, mantenimiento para comunidades y locales. |
| **SERV-03** | **Fontanería** | Reparación urgente de fugas y reventones, humedades, cambio de grifería y sanitarios, bajantes, acometidas y redes de suministro. |
| **SERV-04** | **Pintura** | Pintura interior y exterior, eliminación de gotelé, alisado de paredes, impermeabilizaciones, pintura técnica para locales y comunidades. |
| **SERV-05** | **Carpintería** | Puertas de paso, puertas blindadas/acorazadas, armarios empotrados, tarimas flotantes y suelos laminados, carpintería metálica y de aluminio. |
| **SERV-06** | **Climatización** | Instalación de splits y conductos de aire acondicionado, mantenimiento de bombas de calor, reparación de averías térmicas. |
| **SERV-07** | **Mantenimiento Integral** | Planes de mantenimiento para comunidades de propietarios, oficinas y locales comerciales, reparaciones generales multioficio. |

---

## 4. REQUISITOS FUNCIONALES (RF)

### 4.1 Módulo de Navegación y Estructura (RF-NAV)
- **RF-NAV-01:** La cabecera (Header) debe ser responsiva y "sticky" (fijada al scroll), con acceso directo a:
  - Inicio
  - Quiénes Somos
  - Servicios (con submenú desplegable por categoría)
  - Urgencias y Reparaciones (con destacado visual de alta prioridad)
  - Empresas y Comunidades
  - Garantías y Seguro RC
  - Trabajos Realizados (Galería)
  - Contacto / Pedir Presupuesto
- **RF-NAV-02:** Botón de acción rápida (CTA) en el header: Botón destacado para llamada telefónica y botón para solicitar presupuesto.
- **RF-NAV-03:** Widget flotante permanente de WhatsApp:
  - Ubicado en la esquina inferior derecha.
  - No intrusivo, accesible y con pre-configuración de mensaje: *"Hola, me pongo en contacto desde la web de Meleria. Necesito información sobre [urgencia/reforma/mantenimiento]"*.
- **RF-NAV-04:** Enrutamiento modular limpio: URLs amigables preparadas para indexación (`/servicios/reformas-barcelona`, `/servicios/electricistas-barcelona`, `/urgencias-reparaciones`, `/presupuesto`).

### 4.2 Módulo de Urgencias y Reparaciones Prioritarias (RF-URG)
- **RF-URG-01:** Banner / Hero prioritario específico para incidencias graves (fugas, cortocircuitos, roturas).
- **RF-URG-02:** Desglose transparente de condiciones de servicio:
  - Mensaje explícito: *«Atención prioritaria de averías dentro de nuestro horario operativo y según disponibilidad técnica. No disponemos de guardia nocturna 24h»*.
  - Desacoplador estructural: flag `ENABLE_24H_EMERGENCY = false` en la configuración para permitir activar el servicio 24h a futuro sin rehacer la interfaz.
- **RF-URG-03:** Acceso a contacto directo en 1 clic: Teléfono de urgencias y WhatsApp directo con saludo tipificado "Tengo una avería urgente".

### 4.3 Módulo de Solicitud de Presupuesto y Contacto (RF-PRE)
- **RF-PRE-01:** Formulario de presupuesto multi-paso o agrupado por secciones claras:
  - Datos de contacto: Nombre completo, Teléfono (validación de formato España), Correo electrónico.
  - Ubicación: Localidad / Código Postal (con selector prioritario de distritos de Barcelona y municipios del área metropolitana: Hospitalet, Badalona, Cornellà, Sant Cugat, etc.).
  - Tipo de Servicio: Selector múltiple/único categorizado (Reforma Integral, Fontanería, Electricidad, Pintura, Climatización, Avería/Reparación, Mantenimiento Comunidad/Empresa).
  - Descripción de la necesidad: Campo de texto con límite prudencial y placeholder orientativo.
  - Adjuntos multimedia: Capacidad de subir hasta 3 fotografías o documentos (formatos `.jpg`, `.jpeg`, `.png`, `.pdf`, tamaño máximo 5MB por archivo).
  - Casilla obligatoria de aceptación de Política de Privacidad y RGPD.
- **RF-PRE-02:** Validación de datos en tiempo real en frontend (formato de email, teléfono de 9 dígitos, archivos permitidos) y validación estricta en servidor/backend.
- **RF-PRE-03:** Notificación y procesamiento:
  - Envío automático de correo con los datos estructurados al email corporativo de la empresa.
  - Mensaje de confirmación en pantalla al usuario con número de referencia o confirmación de recepción.
  - Copia de confirmación opcional al solicitante.

### 4.4 Módulo de Confianza: Seguro RC y Garantías (RF-CONF)
- **RF-CONF-01:** Sección destacada en Home y página propia sobre **Seguro de Responsabilidad Civil**:
  - Exposición de la cobertura para tranquilidad de particulares y administradores de fincas.
  - Texto base aprobado incorporado.
- **RF-CONF-02:** Bloque de **Garantías Legales y Compromiso de Calidad**:
  - Especificación clara de cobertura de garantías conforme a la Ley de Ordenación de la Edificación (LOE) y normativa civil/consumo española según la tipología del trabajo.

### 4.5 Módulo de Trabajos Realizados y Galería (RF-GAL)
- **RF-GAL-01:** Galería filtrable por categoría (Reformas, Electricidad, Fontanería, Pintura, Climatización).
- **RF-GAL-02:** Componente interactivo de comparativa "Antes / Después" con slider para apreciar transformaciones de reformas.
- **RF-GAL-03:** Lazy-loading de imágenes con placeholders y optimización moderna (formatos WebP / AVIF con fallback).

### 4.6 Módulo de Información Legal y Transición Societaria (RF-LEG)
- **RF-LEG-01:** Archivo maestro de configuración `src/config/businessInfo.ts` con campos parametrizados:
  - `commercialName`: Nombre comercial ("Meleria")
  - `legalName`: Razón social actual (Nombre del autónomo) y propiedad para futura S.L.
  - `taxId`: NIF actual / Futuro CIF
  - `registeredAddress`: Dirección legal / Zona de operaciones Barcelona
  - `insurancePolicy`: Datos de póliza de Responsabilidad Civil (Aseguradora, Cobertura)
  - `contactPhone`, `contactWhatsapp`, `contactEmail`
  - `operatingHours`: Horario regular y de atención prioritaria
- **RF-LEG-02:** Generación dinámica de Aviso Legal, Política de Privacidad y Política de Cookies utilizando las variables centralizadas de `businessInfo.ts`.

---

## 5. REQUISITOS NO FUNCIONALES (RNF)

### 5.1 Seguridad y Protección de Datos (RNF-SEC)
- **RNF-SEC-01 (Conexión Segura):** Todo el tráfico debe ser forzado por HTTPS con certificado SSL/TLS (mínimo TLS 1.3 recomendado).
- **RNF-SEC-02 (Protección contra Spam):** Implementación de mecanismo anti-spam sin fricción en los formularios (honeypot field oculto + rate-limiting por IP o Cloudflare Turnstile / reCAPTCHA v3 invisible).
- **RNF-SEC-03 (Sanitización y Validación):** Sanitización estricta de todos los inputs para mitigar inyecciones XSS, SQLi (en caso de DB) y path traversal en la subida de archivos adjuntos.
- **RNF-SEC-04 (Seguridad en Subida de Archivos):** Validación de extensiones en servidor y verificación del MIME-type real de los archivos subidos. Prohibición absoluta de ejecutables (`.exe`, `.sh`, `.php`, `.js`, etc.).
- **RNF-SEC-05 (Cumplimiento RGPD y LOPDGDD):**
  - Banner de cookies modular (Consent Mode v2) con bloqueo previo de scripts de analítica hasta el consentimiento explícito.
  - Checkbox de consentimiento explícito no pre-marcado en todos los formularios con enlace a la Política de Privacidad.
  - Registro de marca de tiempo (timestamp) del consentimiento.

### 5.2 Rendimiento y Core Web Vitals (RNF-PERF)
- **RNF-PERF-01:** Calificación Lighthouse > 90 en Performance, Accesibilidad, Mejores Prácticas y SEO en dispositivos móviles.
- **RNF-PERF-02:** First Contentful Paint (FCP) < 1.2 segundos; Largest Contentful Paint (LCP) < 2.2 segundos; Cumulative Layout Shift (CLS) < 0.05.
- **RNF-PERF-03:** Optimización y compresión automática de assets (CSS/JS minificado, compresión Gzip/Brotli, imágenes en WebP/AVIF con responsive `srcset`).

### 5.3 SEO Local y Posicionamiento en Buscadores (RNF-SEO)
- **RNF-SEO-01:** Marcado de datos estructurados Schema.org (`HomeAndConstructionBusiness`, `LocalBusiness`, `FAQPage`, `BreadcrumbList`).
- **RNF-SEO-02:** Meta tags dinámicos optimizados con enfoque geolocalizado en Barcelona: títulos semánticos `<h1>`, meta descripciones persuasivas con llamadas a la acción, etiquetas OpenGraph y Twitter Cards.
- **RNF-SEO-03:** Generación automática de `sitemap.xml` canónico y archivo `robots.txt` directivo.
- **RNF-SEO-04:** Preparado para vinculación inmediata con Google Business Profile (Google Maps) con reseñas y mapa embebido optimizado con carga diferida.

### 5.4 Arquitectura y Mantenibilidad del Código (RNF-ARQ)
- **RNF-ARQ-01 (Desacoplamiento Funcional / Diseño):** La capa lógica (componentes funcionales, hooks de validación, controladores de formularios y modelos de datos) debe estar completamente separada de los tokens visuales y estilos cosméticos.
- **RNF-ARQ-02 (Modularidad de Componentes):** Arquitectura basada en componentes reutilizables y tipados con TypeScript.
- **RNF-ARQ-03 (Mobile First & Accesibilidad WCAG 2.1 AA):** Diseño accesible, navegación por teclado, contrastes de color validados y atributos ARIA en todos los componentes interactivos.
