# ESPECIFICACIÓN DETALLADA DE CASOS DE USO (USE CASES)
## PROYECTO: PLATAFORMA WEB INTEGRAL - REFORMAS Y MANTENIMIENTO BARCELONA

---

## 1. ACTORES DEL SISTEMA

| Actor | Tipo | Descripción |
|---|---|---|
| **ACT-01: Propietario / Particular** | Humano (Externo) | Persona que busca solucionar una avería urgente o solicitar un presupuesto de reforma para su vivienda habitual, segunda residencia o inmueble en alquiler. |
| **ACT-02: Administrador de Fincas / Presidente de Comunidad** | Humano (Externo) | Profesional o particular que gestiona una comunidad de vecinos y requiere atención rápida para averías comunitarias o presupuestos de mantenimiento. |
| **ACT-03: Responsable de Empresa / Local Comercial** | Humano (Externo) | Dueño de comercio o encargado de oficina que precisa adecuación de local, reformas comerciales o contratos de mantenimiento continuo. |
| **ACT-04: Administrador del Negocio (Meleria)** | Humano (Interno) | Profesional autónomo o equipo que recibe solicitudes, responde llamadas/WhatsApp, emite presupuestos y actualiza información en la web. |
| **ACT-05: Sistema de Correo / Notificación (SMTP/API)** | Automatizado | Servicio transaccional encargado de transportar los formularios validados hacia la bandeja de entrada del negocio y emitir respuestas automáticas. |
| **ACT-06: Rastreador de Buscadores (Google Bot)** | Automatizado | Motor de búsqueda que indexa el contenido, schemas estructurados de negocio local y sitemaps. |

---

## 2. MATRIZ DE CASOS DE USO

| ID | Nombre del Caso de Uso | Actores Primarios | Prioridad |
|---|---|---|---|
| **CU-01** | Notificación y Contacto Rápido por Urgencia / Avería | Particular, Admin Fincas, Empresa | Alta |
| **CU-02** | Solicitud Estructurada de Presupuesto con Adjuntos | Particular, Empresa, Admin Fincas | Alta |
| **CU-03** | Exploración y Filtrado del Catálogo de Servicios | Particular, Empresa, Admin Fincas | Alta |
| **CU-04** | Verificación de Respaldo Legal: Seguro RC y Garantías | Particular, Admin Fincas, Empresa | Media-Alta |
| **CU-05** | Visualización de Galería y Comparativa Antes/Después | Particular, Empresa | Media |
| **CU-06** | Parametrización y Transición Fiscal (Autónomo a S.L.) | Administrador del Negocio | Alta (Estructural) |
| **CU-07** | Validación Anti-Spam y Envío Seguro de Formularios | Sistema, Todos los visitantes | Alta (Técnica) |
| **CU-08** | Gestión de Preferencias de Privacidad y Cookies RGPD | Todos los visitantes | Obligatoria (Legal) |

---

## 3. ESPECIFICACIÓN DETALLADA DE CASOS DE USO

---

### CASO DE USO CU-01: Notificación y Contacto Rápido por Urgencia / Avería
- **Objetivo:** Permitir que un usuario con una incidencia crítica (fuga de agua, fallo eléctrico, rotura) establezca contacto inmediato mediante llamada directa o WhatsApp con mensaje autocompletado.
- **Actores:** ACT-01 (Particular), ACT-02 (Admin Fincas), ACT-03 (Empresa).
- **Precondiciones:** El visitante accede a la página de inicio o a la sección de urgencias.
- **Disparador:** El usuario hace clic en el botón «Tengo una avería / Necesito una reparación», en el botón de llamada directa o en el widget de WhatsApp.

#### Flujo Principal (Vía WhatsApp Contextualizado):
1. El usuario visualiza el bloque destacado de «URGENCIAS Y REPARACIONES» o el widget flotante.
2. El usuario observa el aviso de horario de atención y disponibilidad técnica.
3. El usuario pulsa en el botón «WhatsApp Urgencias».
4. El sistema abre la API de WhatsApp (`https://wa.me/...`) con un mensaje estructurado y codificado en URL:
   *«Hola Meleria, tengo una avería urgente en [Barcelona/Alrededores] sobre [Fontanería/Electricidad/Otro]. ¿Tenéis disponibilidad para atenderla?»*
5. El usuario envía el mensaje en su aplicación de mensajería.
6. El caso de uso finaliza con la conversación abierta en el canal directo.

#### Flujo Alternativo (Vía Teléfono - Click-to-Call):
- 4a. El usuario pulsa el botón «Llamar ahora».
- 4b. El sistema invoca el manejador telefónico del dispositivo (`tel:+34...`).
- 4c. Se inicia la marcación directa.

#### Reglas de Negocio Asociadas:
- **RN-01:** La interfaz debe advertir expresamente que el servicio no cuenta con retén nocturno 24/7 permanente, evitando falsas expectativas legales y operativas.
- **RN-02:** Los enlaces deben tener eventos de analítica asociados (Google Analytics 4 / Tag Manager) para medir la tasa de conversión de clics a llamada/WhatsApp.

---

### CASO DE USO CU-02: Solicitud Estructurada de Presupuesto con Adjuntos
- **Objetivo:** Captar todos los datos necesarios para que el profesional de Meleria pueda evaluar el trabajo y elaborar una propuesta económica precisa sin idas y venidas innecesarias.
- **Actores:** ACT-01 (Particular), ACT-02 (Admin Fincas), ACT-03 (Empresa), ACT-05 (Sistema Notificación).
- **Precondiciones:** El usuario accede al formulario de solicitud de presupuesto.

#### Flujo Principal:
1. El usuario accede a la sección o página `/presupuesto`.
2. El usuario selecciona la categoría de su proyecto (Reforma Integral, Reforma Baño/Cocina, Electricidad, Fontanería, Pintura, Carpintería, Climatización, Mantenimiento Empresa/Comunidad).
3. El usuario introduce sus datos de contacto:
   - Nombre completo.
   - Teléfono de contacto (9 dígitos).
   - Correo electrónico.
   - Población o código postal (Barcelona capital o municipios periféricos).
4. El usuario redacta una descripción de la reforma o avería.
5. (Opcional) El usuario adjunta de 1 a 3 fotos del estado actual del espacio o avería (arrastrar y soltar o explorador de archivos).
6. El sistema valida en frontend que las imágenes pesen menos de 5MB y cumplan con los formatos permitidos (.jpg, .jpeg, .png, .pdf).
7. El usuario marca la casilla obligatoria de aceptación de la Política de Privacidad.
8. El usuario pulsa el botón «Enviar Solicitud de Presupuesto».
9. El sistema ejecuta la validación anti-spam (honeypot y token) y envía la petición vía API/Servidor.
10. El sistema procesa los archivos adjuntos y genera un correo electrónico estructurado hacia la bandeja de Meleria.
11. El usuario visualiza una pantalla o modal de éxito con el mensaje:
    *«¡Solicitud recibida correctamente! Nuestro equipo técnico revisará los detalles y se pondrá en contacto contigo a la mayor brevedad posible»*.
12. Se genera un resguardo o email automático de cortesía para el cliente confirmando la recepción.

#### Flujos Alternativos y de Excepción:
- **3a. Error en formato de teléfono o email:** El sistema resalta el campo en rojo con un mensaje descriptivo y previene el envío.
- **5a. Archivo demasiado pesado (>5MB) o formato no permitido (.exe, .zip):** El sistema rechaza el archivo de inmediato antes de la subida e informa al usuario.
- **7a. Casilla de privacidad no marcada:** El botón permanece inhabilitado o muestra una alerta requiriendo el consentimiento explícito según RGPD.
- **9a. Detección de bot/spam (Honeypot activado):** La solicitud se descarta silenciosamente con respuesta HTTP 200/400 sin saturar la bandeja de entrada del profesional.
- **10a. Fallo en el servicio SMTP/API:** El sistema muestra una alerta de reintento con alternativa directa: *«Ocurrió un error temporal al enviar el formulario. Por favor, pulsa aquí para escribirnos directamente por WhatsApp o llámanos»*.

---

### CASO DE USO CU-03: Exploración y Filtrado del Catálogo de Servicios
- **Objetivo:** Presentar de manera clara y visual las capacidades de la empresa, demostrando que cubren cualquier tipo de oficio sin necesidad de contratar múltiples proveedores.
- **Actores:** ACT-01, ACT-02, ACT-03, ACT-06 (Google Bot).
- **Flujo Principal:**
1. El usuario navega al menú «Servicios».
2. El usuario puede ver todas las áreas de servicio o pulsar sobre filtros de categoría:
   - Todo
   - Reformas y Obra
   - Instalaciones (Electricidad, Climatización, Fontanería)
   - Acabados (Pintura, Carpintería)
   - Mantenimiento a Empresas y Comunidades
3. Al hacer clic en un servicio específico (ej. "Instalaciones Eléctricas"):
   - Se despliega una ficha técnica con los trabajos incluidos (cuadros, boletines, reparaciones).
   - Se muestra información sobre garantías aplicables y personal cualificado.
   - Se presenta un botón contextual directo: «Pedir presupuesto para Electricidad».
4. El usuario puede volver al índice o solicitar información inmediata.

---

### CASO DE USO CU-04: Verificación de Respaldo Legal, Seguro RC y Garantías
- **Objetivo:** Generar máxima tranquilidad en el cliente particular y cumplir los requisitos de contratación de administradores de fincas y empresas.
- **Actores:** ACT-01, ACT-02, ACT-03.
- **Flujo Principal:**
1. El usuario accede al bloque o página «Garantías y Compromiso».
2. El sistema muestra de forma transparente:
   - Póliza de Seguro de Responsabilidad Civil vigente que cubre posibles daños en obras, reparaciones o instalaciones.
   - Declaración de garantía legal por escrito conforme a la normativa de consumo y edificación española.
   - Compromiso de cumplimiento de plazos y atención personalizada.
3. El usuario puede pulsar en un botón para solicitar presupuesto sabiendo que la intervención está protegida.

---

### CASO DE USO CU-05: Visualización de Galería y Comparativa Antes/Después
- **Objetivo:** Mostrar evidencia de trabajos reales terminados y acabados de calidad.
- **Actores:** ACT-01, ACT-03.
- **Flujo Principal:**
1. El usuario entra en la sección «Trabajos Realizados».
2. Selecciona un proyecto de la lista (ej. "Reforma integral de piso en Eixample, Barcelona").
3. El usuario interactúa con el visor "Antes / Después", deslizando el cursor o dedo para comparar la fotografía del estado inicial vs la remodelación terminada.
4. El usuario observa los detalles de la obra (tiempo de ejecución, materiales, servicios involucrados).
5. Se ofrece un CTA inferior: *«¿Quieres renovar tu espacio con un resultado similar? Solicita tu estudio sin compromiso»*.

---

### CASO DE USO CU-06: Parametrización y Transición Fiscal (Autónomo a Sociedad Limitada)
- **Objetivo:** Permitir que el Administrador cambie la razón social, NIF a CIF, domicilio y términos fiscales en una sola línea de código/configuración sin romper la web ni los textos legales.
- **Actores:** ACT-04 (Administrador de Meleria / Desarrollador).
- **Flujo Principal:**
1. El administrador accede al archivo de configuración central (`businessInfo.ts`).
2. Actualiza los valores:
   ```typescript
   export const BUSINESS_CONFIG = {
     legalEntity: "Sociedad Limitada", // Antes "Autónomo"
     legalName: "MELERIA SERVICIOS INTEGRALES S.L.", // Antes nombre personal
     taxId: "B-XXXXXXXX", // Antes DNI/NIE
     // Resto de datos...
   };
   ```
3. El sistema propaga automáticamente estos valores a:
   - Pie de página (Footer).
   - Página de Aviso Legal.
   - Política de Privacidad y Cláusulas de Información RGPD.
   - Plantillas de correo electrónico generadas para los clientes.
4. El despliegue se efectúa en segundos sin requerir cambios visuales ni de diseño.

---

### CASO DE USO CU-07: Validación Anti-Spam y Envío Seguro
- **Objetivo:** Evitar que bots maliciosos envíen spam, scripts inyectados o saturan el correo corporativo.
- **Actores:** ACT-05 (Sistema de Seguridad Frontend/Backend).
- **Flujo Principal:**
1. Se carga el formulario con un campo oculto por CSS (`display: none; opacity: 0; position: absolute; pointer-events: none`) denominado `website_url` o `honeypot_field`.
2. Si un bot rellena dicho campo o envía la petición en menos de 2 segundos desde la carga de la página, el backend detecta el patrón automatizado y cancela el procesamiento.
3. Se verifica un token CSRF y se aplica límite de tasa (rate limiting: máximo 5 solicitudes por IP cada 10 minutos).
4. El mensaje legítimo se sanea y se despacha de forma segura.

---

### CASO DE USO CU-08: Gestión de Cookies y RGPD
- **Objetivo:** Cumplir con la Ley de Servicios de la Sociedad de la Información (LSSI-CE) y la normativa europea RGPD.
- **Actores:** Visitantes, Sistema.
- **Flujo Principal:**
1. En la primera visita, el usuario ve el banner de cookies en la zona inferior con opciones claras: «Aceptar todas», «Rechazar no esenciales» y «Configurar preferencias».
2. Hasta que no se pulsa «Aceptar», los scripts de medición (Google Analytics, Pixels) permanecen bloqueados en el DOM.
3. Las preferencias se guardan en `localStorage` o cookie técnica durante 12 meses.
4. El usuario puede cambiar su decisión en cualquier momento desde el enlace permanente en el footer: «Configurar Cookies».
