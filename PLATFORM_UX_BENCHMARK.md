# Benchmark UX de Plataforma — International Travel Languages (`kplanvalle`)

> **Alcance:** Análisis del estado actual del repositorio y benchmark UX de 9 plataformas referentes del rubro de **estudios de idiomas en el extranjero y agencias de educación internacional**. Documento de alineación previo a cualquier cambio de código.

---

## Contexto del repositorio actual

Antes de definir la plataforma, este es el punto de partida real observado en el proyecto:

- **Negocio:** **International Travel Languages (ITL)** (`kaplanvalle.com`), agencia de estudios de idiomas en el extranjero con foco regional en **Valle del Cauca (Colombia)**.
- **Oferta actual en código:** 22 ciudades en 7 países (EE. UU., Reino Unido, Canadá, Malta, Francia, Alemania y Suiza), 3 idiomas (Inglés, Francés y Alemán), programas regulares y **30+**, guías PDF descargables por escuela/ciudad (`public/pdfs/`), folleto LATAM 2026 y asesoría gratuita.
- **Stack técnico:** Next.js 16 (App Router), React 19, Tailwind CSS v4, Lucide Icons y `@supabase/supabase-js` ya configurado (actualmente usado solo para insertar leads en la tabla `contacts`).
- **Identidad visual definida:** Azul marca (`#0a2351`), turquesa de acción (`#38b7b0`), azul claro (`#4c8bb8`), fondo cálido (`#f7f4ee`) y tipografía Geist.
- **Estado UX actual:** 100% *landing page* pública en una sola ruta (`app/page.jsx`) orientada a generar conversaciones de WhatsApp (`HeroSection`, `DestinationCard`) y registros básicos de contacto (`ContactFormSupabase`). **No existe separación entre adquisición pública y espacio autenticado del estudiante**, ni continuidad entre lo que el usuario explora/cotiza y el seguimiento posterior de su proceso (cotización formal, matrícula, documentos, visa, pagos y pre-viaje).

---

## 1. Conclusión rápida: cómo separar el sitio público/landing de la plataforma/app del cliente

En educación internacional el ciclo de decisión es **largo y de alta confianza** (semanas o meses entre la primera consulta y el viaje). Mezclar mensajes promocionales con trámites personales genera fricción y reduce credibilidad.

La regla observada en todos los líderes del rubro es una **separación estricta en dos entornos con objetivos, navegación y densidad visual distintos**, conectados por un **puente sin pérdida de contexto**:

| Dimensión | Sitio Público / Landing (`/`) | Plataforma / App del Cliente (`/portal` o `/app`) |
|---|---|---|
| **Objetivo principal** | Descubrir destinos, generar confianza local y convertir a cotización / lead. | Ejecutar el viaje paso a paso: revisar propuestas, subir documentos, ver pagos y prepararse antes de volar. |
| **Usuario** | Visitante anónimo o prospecto en exploración (y sus padres/patrocinadores). | Estudiante con cotización guardada, proceso activo o matrícula confirmada. |
| **Navegación** | Header de marketing (`Navbar`), anclas/páginas de destinos, SEO, CTA principal *Cotizar* + acceso secundario discreto *Ingresar / Mi Portal*. | **App Shell limpio** sin *announcement bar* promocional, sin *footer* de marketing ni popups comerciales. En móvil: barra superior compacta + *bottom navigation* de 4–5 secciones. |
| **Densidad y tono** | Inspiracional, fotográfico, persuasivo, rápido de escanear. | Operativo, tranquilo, basado en estados (*Pendiente / En revisión / Aprobado*), fechas límite y próxima acción clara. |
| **Canal humano (WhatsApp)** | Entrada rápida para dudas abiertas y primera cotización. | **Asistencia contextual** (botón de ayuda con referencia al trámite/cotización actual), nunca reemplazo del repositorio de documentos ni del historial de pagos. |
| **Arquitectura en Next.js (App Router)** | Route group `app/(marketing)/` con layout público (`AnnouncementBar`, `Navbar`, `Footer`), SSR/SEO y analítica (GTM/GA4). | Route group `app/(portal)/` (ej. `/portal/*` y `/acceso`) con layout autenticado (Supabase Auth), middleware de sesión, `robots: noindex` y diseño *mobile-first* tipo app (PWA-ready). |

### El puente clave entre ambos mundos
No obligar al usuario a "crear cuenta" para cotizar ni empezar de cero cuando entra al portal:
1. En el sitio público el usuario **explora y pre-cotiza sin fricción** (idioma, destino, duración estimada, mes de inicio, modalidad 30+).
2. Al pedir su cotización o recibir una propuesta del asesor, se crea/envía un **enlace mágico o acceso OTP por correo/WhatsApp** que abre `/portal` **con su selección ya guardada** (patrón *quote-to-portal*).
3. Si un usuario autenticado visita el sitio público, el botón del `Navbar` cambia de *"Mi Portal"* a *"Ir a mi viaje"* para volver en un toque.

---

## 2. Tabla comparativa de referentes reales (9 plataformas del rubro)

> Enfoque: extraer patrones de interacción y arquitectura transferibles a ITL, **sin replicar identidad visual, nombres ni propuestas exclusivas de terceros**.

| # | Referente y tipo | Separación Público vs. Plataforma | Patrón UX que vale la pena adaptar | Qué evitar |
|---|---|---|---|---|
| **1** | **EF Education First** (`ef.com` + app *EF Campus Connect*) — *Escuela global de idiomas* | Web editorial/comercial separada de la app móvil exclusiva para estudiantes en proceso o inscritos. | **Home orientada al hito:** cuenta regresiva al viaje, checklist pre-salida, carga/verificación de documentos de viaje y pagos en un solo panel. | Exigir descarga de app nativa desde el día 1 (para ITL, una web app móvil responsive/PWA reduce fricción de entrada). |
| **2** | **Kaplan International** (`kaplaninternational.com` + *MyKaplan / Student Account*) — *Red de escuelas aliadas* | Sitio público de destinos y cotización separado del acceso único (SSO) para trámites pre-llegada, alojamiento y orientación. | **Bloques claros por etapa:** formularios pre-llegada, detalles de alojamiento/traslados y guías de primer día organizados en un solo acceso. | Fragmentar la experiencia en múltiples sub-portales o logins separados (ventas vs. trámites vs. material). |
| **3** | **EC English** (`ecenglish.com` + *MyEC*) — *Escuelas de inglés* | Portal activado apenas se confirma reserva/proceso, enfocado en preparación previa al viaje. | **Lista "To-Do" pre-llegada** (datos personales, análisis de necesidades, nivel de idioma) que reduce la ansiedad del primer día. | Mostrar tareas académicas avanzadas cuando el estudiante aún está comparando destinos o esperando visa. |
| **4** | **ILSC** (`ilsc.com` + *myILSC / CONNECT*) — *Escuelas y college* | Web comercial separada de app de acompañamiento pre-llegada + portal de solicitudes. | **Guías prácticas por ciudad de destino** dentro del portal (aeropuerto, transporte, SIM, banca, barrio) adaptadas al destino elegido por el alumno. | Dependencia excesiva de PDFs largos y estáticos en móvil cuando el estudiante busca un dato puntual (ej. llegada al aeropuerto). |
| **5** | **GrowPro Experience** (`growproexperience.com` + *GrowPro App* y portal de trámites) — *Agencia hispana / LATAM* | Landing inspiracional + asesoría cercana, separada del portal de trámites de visa y de la app de comunidad/soporte. | **Híbrido cercano para LATAM:** portal centralizado para trámites/documentos que elimina el caos de correos y chats, combinado con soporte cercano y comunidad/eventos (en ITL: activaciones locales en Valle del Cauca + comunidad de viajeros). | Desconectar la app de comunidad del gestor de trámites obligando al estudiante a saltar entre dos plataformas distintas. |
| **6** | **Edvisor** (*Quote Builder + Student Portal*) — *SaaS estándar para agencias de estudio* | Convierte una cotización interactiva enviada por el asesor en un enlace de portal personalizado al aceptar la propuesta. | **Flujo *Cotización → Portal*:** propuestas comparables lado a lado, desglose transparente de pagos/cuotas y bóveda de documentos sincronizada con el asesor. | Interfaz genérica tipo ERP o fría; para ITL conviene mantener la calidez de asesoría local y acompañamiento humano. |
| **7** | **LanguageCourse.net** — *Marketplace / cotizador de cursos* | Motor público de búsqueda/comparación y cotización instantánea + cuenta post-reserva para pagos, confirmaciones y grupos. | **Transparencia de costos y reserva progresiva:** desglose claro (curso, matrícula, alojamiento, temporada) y respaldo de asesor humano visible en todo momento. | **Sobrecarga visual y tablas densas en móvil:** demasiados enlaces, badges y texto por tarjeta generan parálisis de decisión. |
| **8** | **ApplyBoard** — *Plataforma de admisiones internacionales* | Sitio informativo separado de un *dashboard* de tareas, carga documental y línea de tiempo de aplicación. | **Gestor de tareas + carga segura en 2 pasos:** barra de progreso, validación inmediata de formato/tamaño, acción separada de *Subir* vs. *Enviar a revisión* y línea de tiempo con descarga de cartas oficiales. | Onboarding largo y rígido que bloquea toda vista hasta llenar formularios extensos de historial académico (en cursos de idiomas el alta debe ser mucho más ligera). |
| **9** | **ESL – Idiomas en el Extranjero** (`esl-idiomas.com`) — *Agencia multi-destino en español* | Descubrimiento y cotizador público guiado + seguimiento personalizado con asesor para formalizar matrícula. | **Filtros orientados a intención real** (idioma, país/ciudad, edad/perfil 30+, duración) que aterrizan en una cotización clara antes de pedir datos extensos. | Dejar el proceso post-cotización completamente fuera de la web (dependiendo solo de PDFs por correo). |

---

## 3. Patrones que se repiten aplicados a nuestro producto (ITL)

Al cruzar los 9 referentes con la realidad de **International Travel Languages**, emergen **7 patrones transversales** que debemos adoptar con criterio propio:

### 1. Progresión por etapas visibles (*Journey Stepper*)
En casi todas las plataformas exitosas, el estudiante sabe en 2 segundos **en qué fase está y qué falta**.
- **Aplicación a ITL:** Definir un flujo de 5 estados comprensibles para el estudiante y su familia:
  1. `Exploración / Cotización` (elige idioma, ciudad, semanas, 30+ o estándar)
  2. `Propuesta aprobada y matrícula` (selección de escuela y plan de pagos)
  3. `Documentación y visa` (pasaporte, cartas, requisitos según país destino)
  4. `Preparación pre-viaje` (alojamiento, vuelos, seguro, guía de ciudad)
  5. `En destino` (datos de escuela, contactos de emergencia, soporte ITL)

### 2. Transición *Cotización → Portal* sin re-capturar datos
Las agencias que pierden menos leads son las que convierten la consulta inicial en un **objeto persistente** (propuesta guardada) en lugar de un mensaje efímero.
- **Aplicación a ITL:** Hoy `HeroSection.jsx` arma un texto y lo manda directo a `wa.me`, y `ContactFormSupabase.jsx` solo guarda `name/email/message`. Al evolucionar a plataforma, cada cotización debe poder guardarse en Supabase vinculada al perfil del estudiante (y seguir ofreciendo WhatsApp como canal rápido **con el ID/resumen de su cotización**).

### 3. Bóveda documental con estados y validación clara
El mayor punto de fricción y ansiedad en estudios en el exterior es saber qué documentos faltan y si los enviados sirven.
- **Aplicación a ITL:** Checklist dinámico según el país elegido (ej. requisitos distintos para EE. UU., Reino Unido, Canadá, Malta o espacio Schengen), con tarjetas por documento que muestren:
  - Formato aceptado y peso máximo (PDF/JPG/PNG).
  - Estado visual inequívoco: `Pendiente` · `Subido` · `En revisión` · `Aprobado` · `Requiere corrección` (con comentario del asesor).
  - Separación entre subir borrador y confirmar envío, más descarga de documentos emitidos por ITL/escuela (carta de aceptación, recibos, guía de la escuela).

### 4. Desglose transparente de cotizaciones y plan de pagos
Los usuarios en Colombia suelen cotizar en divisas extranjeras (USD, GBP, EUR, CAD) y pagar por cuotas o abonos (reserva + saldo antes del viaje).
- **Aplicación a ITL:** En vez de depender únicamente de PDFs sueltos por WhatsApp, el portal muestra **propuestas comparables** (ej. Opción A: Londres 12 semanas vs. Opción B: Toronto 12 semanas) y un **cronograma de abonos/pagos** con monto, fecha sugerida, moneda y comprobante descargable.

### 5. Guías por destino convertidas en acompañamiento vivo
ITL ya cuenta con un activo valioso en `public/pdfs/` (22 guías de escuelas + versiones 30+ + catálogo LATAM 2026). Hoy son enlaces PDF en tarjetas públicas.
- **Aplicación a ITL:** Mantener una vista resumida/ficha rica en la web pública para SEO y conversión, y dentro del portal presentar la **guía específica del destino elegido** como módulos escaneables en móvil (qué empacar, llegada, escuela, transporte) + botón para descargar el PDF oficial.

### 6. WhatsApp + Asesor asignado como red de seguridad contextual
En el mercado colombiano y del Valle del Cauca, WhatsApp es indispensable para cerrar confianza, pero pésimo como sistema de registro.
- **Aplicación a ITL:** Mostrar dentro del portal la **tarjeta de tu asesor asignado** (nombre, horario de atención en Cali/Valle, botón contextual *"Escribir por WhatsApp sobre este paso"*), mientras las cotizaciones, documentos y acuerdos oficiales quedan registrados en el portal.

### 7. Identidad regional sin ruido promocional en la plataforma
`ValleActivations.jsx` aporta cercanía local y diferenciación en el sitio público, pero elementos decorativos como el banner marquesina (`AnnouncementBar`), el gato animado o popups tipo `BlackFridayPopup` no deben contaminar el espacio autenticado.
- **Aplicación a ITL:** Mantener la cercanía regional en la landing y traducirla dentro del portal en **beneficios claros para estudiantes del Valle** (eventos presenciales/virtuales de orientación, sesiones pre-viaje, descuentos aplicados en su cotización).

---

## 4. Flujo móvil recomendado (alta inicial + uso recurrente autenticado)

En Colombia y LATAM, la mayoría del tráfico inicial (desde Instagram, Facebook y WhatsApp) y las consultas diarias de seguimiento ocurren desde el celular. El diseño debe ser **mobile-first real** (áreas táctiles mínimas de 44–48 px, acciones principales en la zona del pulgar, formularios cortos de 1 paso por pantalla).

### A. Flujo de alta inicial (Onboarding móvil)

Existen dos puertas de entrada reales para un cliente de ITL: **auto-registro desde la landing** o **invitación directa de un asesor** (después de hablar por WhatsApp o en una activación en el Valle).

```mermaid
flowchart TD
    A["1. Landing móvil (/)<br/>Explora destinos o inicia cotizador rápido"] --> B["2. Pre-cotización sin cuenta<br/>Idioma · Destino · Mes · Duración/Edad"]
    B --> C{"¿Cómo quiere continuar?"}
    C -->|Guardar y ver en portal| D["3. Acceso sin fricción<br/>Correo o celular + Código OTP / Magic Link"]
    C -->|Hablar ya por WhatsApp| W["WhatsApp con resumen prellenado<br/>+ Asesor envía enlace al portal"]
    W --> D
    D --> E["4. Perfil mínimo progresivo (2 pantallas)<br/>Nombre, ciudad (ej. Cali/Valle), objetivo y nivel estimado"]
    E --> F["5. Primer valor inmediato (/portal)<br/>Resumen de su borrador/propuesta + checklist inicial + asesor asignado"]
```

**Principios clave del alta inicial en móvil:**
- **Cero contraseñas obligatorias al inicio:** usar Magic Link o código OTP de 6 dígitos (soportado nativamente por Supabase Auth) para reducir abandono móvil.
- **Preservar contexto:** si el usuario seleccionó `Inglés + Londres + Julio` en el hero o en una tarjeta de destino, esos datos viajan por estado/URL hacia el onboarding para que no vuelva a seleccionarlos.
- **Máximo 3–4 campos por pantalla** con chips seleccionables (en lugar de `<select>` nativos largos y rígidos).
- **Soporte para "invitado por asesor":** si el asesor ya creó una cotización en el backoffice/Supabase, el estudiante entra por un enlace y ve su propuesta lista inmediatamente tras validar su correo.

### B. Flujo de uso recurrente autenticado (App móvil del cliente)

Cuando el estudiante ya tiene cuenta y regresa desde su celular (semanas de preparación), la pantalla inicial debe responder tres preguntas sin hacer scroll excesivo: **¿En qué estado va mi proceso? ¿Qué tengo que hacer hoy? ¿Cómo hablo con mi asesor?**

```mermaid
flowchart LR
    H["Inicio (/portal)<br/>• Estado del viaje (Stepper)<br/>• 1 Acción prioritaria hoy<br/>• Cuenta regresiva / fecha meta<br/>• Acceso rápido a asesor"] --> T["Mi Plan (/portal/plan)<br/>• Propuestas y cotizaciones<br/>• Comparador simple<br/>• Escuela, fechas y guía 30+"]
    H --> D["Documentos (/portal/documentos)<br/>• Checklist por país<br/>• Subir foto/PDF desde cámara o archivos<br/>• Estados: Pendiente / Revisión / Aprobado"]
    H --> P["Pagos (/portal/pagos)<br/>• Resumen total vs. abonado<br/>• Próximo vencimiento<br/>• Comprobantes y recibos"]
    H --> M["Perfil y Ayuda (/portal/perfil)<br/>• Datos del estudiante y acudiente<br/>• Eventos Valle / Pre-viaje<br/>• WhatsApp contextual y FAQs"]
```

**Reglas de UX para la experiencia móvil recurrente:**
- **Bottom Navigation Bar fija (4 ítems principales + Perfil en header o 5.º ítem):** `Inicio`, `Mi Plan`, `Documentos`, `Pagos`, `Perfil`. Etiquetas de 1–2 palabras + ícono claro + badge numérico discreto cuando haya documentos pendientes o propuestas nuevas.
- **Tarjeta única de "Siguiente paso" arriba del pliegue (*above the fold*):** en lugar de 10 tarjetas con el mismo peso visual, destacar la acción más urgente (ej. *"Sube copia de tu pasaporte"* o *"Revisa tu cotización de Toronto"*).
- **Carga móvil nativa de documentos:** permitir tomar foto directa con la cámara o adjuntar PDF desde el teléfono, mostrar vista previa inmediata, peso/formato permitido y botón explícito de confirmación.
- **Acceso rápido a guías sin fricción:** mostrar la ficha resumida del destino elegido y botón de descarga directa al PDF correspondiente de `public/pdfs/` (incluyendo guía 30+ si aplica al perfil del estudiante).
- **Estados vacíos útiles:** si el usuario recién se registró y aún no tiene propuesta formal, mostrar un estado claro (*"Tu asesor está preparando tu propuesta — tiempo estimado < 24h"*) junto con acciones útiles mientras espera (explorar la guía de su ciudad favorita o completar su nivel de idioma).

---

## 5. Lista de componentes a adaptar primero

Plan priorizado para evolucionar el repositorio actual sin reescribir todo de golpe y manteniendo la landing operativa mientras nace la plataforma.

### Prioridad 1 — Higiene de la landing y puente hacia la plataforma (adaptación de existentes)

| Orden | Archivo / Componente actual | Qué adaptar primero | Por qué va primero |
|---|---|---|---|
| **1** | `app/layout.jsx` + `app/page.jsx` (y creación de grupos `(marketing)` / `(portal)`) | Separar el layout público del futuro layout autenticado; limpiar logs de diagnóstico de `HomePage` y preparar rutas base (`/acceso`, `/portal`). | Es el cimiento arquitectónico: evita que `AnnouncementBar`, `Navbar` de marketing y `Footer` se filtren dentro de la plataforma del cliente. |
| **2** | `components/Navbar.jsx` | Agregar punto de entrada claro pero secundario a la plataforma (**"Mi Portal / Ingresar"** en desktop y menú móvil), diferenciándolo visualmente del CTA principal **"Cotiza"**. | Establece desde el día 1 la existencia de dos espacios (público vs. cliente) sin competir con la conversión principal. |
| **3** | `components/HeroSection.jsx` | Reemplazar meses hardcodeados (`Diciembre 2025`–`Agosto 2026`) por generación dinámica, reemplazar `alert()` por validación inline y convertir el envío en un **flujo dual**: guardar pre-cotización (hacia `/acceso` o `/portal`) o continuar a WhatsApp conservando la selección. | Hoy el cotizador del hero se desactualiza solo y pierde los datos del lead al saltar directo a WhatsApp. |
| **4** | `components/DestinationCard.jsx` | Separar datos de los 22 destinos a un módulo compartido (`lib/destinations.js`), corregir semántica (hoy renderiza un segundo `<header>` y `<h1>` dentro de la página), agregar filtro por **idioma** y **programa 30+**, y añadir acción *"Cotizar este destino"* que pre-cargue el destino en el flujo de alta/cotización. | Permite reutilizar el mismo catálogo de destinos y guías PDF tanto en la landing pública como dentro del portal del estudiante. |
| **5** | `components/ContactFormSupabase.jsx` | Enriquecer el formulario con campos opcionales pre-rellenables (destino/idioma de interés, teléfono/WhatsApp, ciudad) y ofrecer como siguiente paso tras el envío **"Crear mi acceso al portal para seguir mi cotización"**. | Aprovecha la integración de Supabase ya existente y transforma un formulario pasivo en puerta de entrada a la plataforma. |
| **6** | `components/AnnouncementBar.jsx`, `components/Footer.jsx`, `components/ValleActivations.jsx` y limpieza | Corregir anclas rotas (`#oferta` en `AnnouncementBar`, `#contacto` en `Footer`), añadir enlace al portal en el footer, evaluar retiro/limpieza de archivos huérfanos (`AnnouncementBar.js`, `HeroSection.js`, `BlackFridayPopup.jsx`, `CatCompanion.jsx`) y mantener `ValleActivations` exclusivo del sitio público. | Elimina fricción y enlaces rotos en la cara pública antes de atraer usuarios al portal. |

### Prioridad 2 — Primeros componentes nuevos del Shell de la plataforma (`/portal`)

Una vez lista la separación de layouts y datos compartidos, estos son los **5 bloques mínimos** para una v1 sólida y usable en móvil:

1. **`PortalShell` (`PortalHeader` + `MobileBottomNav` + `DesktopSidebar`):** contenedor limpio autenticado, sin elementos de marketing, usando la paleta ITL (`#0a2351`, `#38b7b0`, `#f7f4ee`) con foco en contraste y legibilidad.
2. **`AuthEntryCard` (`/acceso`):** pantalla móvil de ingreso/alta sin fricción (correo + Magic Link / OTP con Supabase Auth) que conserva parámetros de cotización previa (`?destino=london&idioma=Inglés`).
3. **`JourneyStepper` + `NextActionCard`:** resumen superior en `/portal` con la etapa actual del proceso (1 a 5) y una sola tarjeta destacada con la siguiente acción del estudiante.
4. **`QuoteSummaryCard` (`/portal/plan`):** visualización clara de la(s) cotización(es) del estudiante (idioma, ciudad, semanas, modalidad 30+, desglose estimado y botón de aprobar o consultar al asesor).
5. **`DocumentChecklistItem` (`/portal/documentos`) + `AdvisorContactCard`:** lista de requisitos con estados (`Pendiente`, `En revisión`, `Aprobado`, `Corregir`), carga móvil a Supabase Storage y tarjeta fija del asesor asignado con enlace contextual a WhatsApp.

---

## Decisiones recomendadas para revisar juntos antes de escribir código

1. **Ruta de la plataforma:** ¿Prefieres vivir la plataforma bajo `/portal` en el mismo dominio (`kaplanvalle.com/portal`) para compartir sesión, catálogo y despliegue en Next.js/Vercel, o proyectarla en subdominio (`app.kaplanvalle.com`)?
2. **Alcance del MVP del portal (v1):** ¿Empezamos por **Pre-cotización guardada + Acceso cliente + Checklist documental + Guías de destino**, dejando el módulo de **Pagos/cuotas** y **Panel de asesor (backoffice)** para la fase 2?
3. **Método de acceso preferido:** ¿Magic Link / OTP por correo con Supabase Auth (menor fricción móvil) o correo + contraseña clásica?
4. **Identidad y dominio:** El proyecto mezcla referencias de marca `International Travel Languages (ITL)` con el dominio/archivos `kaplanvalle`. Conviene confirmar si el portal irá 100% bajo marca **International Travel Languages** (manteniendo las escuelas aliadas como destinos/programas).
