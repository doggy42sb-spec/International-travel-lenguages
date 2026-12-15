# Mobile UI Kit — International Travel Languages (`kplanvalle`)

> **Propósito:** Sistema de diseño y especificación de componentes *mobile-first* para evolucionar **International Travel Languages (ITL)** desde la landing actual hacia un ecosistema separado de **Sitio Público `(marketing)`** + **Plataforma del Cliente `(portal)`**, alineado con [PLATFORM_UX_BENCHMARK.md](./PLATFORM_UX_BENCHMARK.md) y la identidad vigente en `app/globals.css`.  
> **Estado:** Documento de revisión previa a implementación. No modifica código todavía.

---

## 1. Dirección de diseño

### Principios rectores

1. **Mobile-first real (`360–430 px` como diseño primario)**
   - Cada vista nace en **1 columna limpia**, pensada para operación con una mano (*thumb zone* en el tercio inferior).
   - Desktop (`>= 1024 px`) amplía densidad y estructura (sidebar en `/portal`, grilla de 2–3 columnas en catálogo), pero **nunca** fuerza tablas anchas, textos encogidos ni controles apretados en móvil.

2. **Sensación *app-like* en la plataforma, editorial limpia en el sitio público**
   - **En `/portal` (área autenticada):** interfaz serena, predecible, orientada a tareas y estados (*Pendiente · En revisión · Aprobado*), con barra de navegación inferior fija, *bottom sheets* para detalles y cero ruido promocional (sin marquesinas, sin popups comerciales, sin footer de marketing).
   - **En `/` y `/destinos` (sitio público):** inspiración fotográfica limpia, tarjetas escaneables con bordes nítidos (`1px`), filtros en chips táctiles y cotizador guiado sin fricción que conecta al portal.

3. **Superficies con intención (4 niveles, sin decoración gratuita)**
   - **Nivel 0 — Lienzo (`#f7f4ee`):** fondo cálido de marca que descansa la vista y separa tarjetas sin depender de sombras pesadas.
   - **Nivel 1 — Tarjeta / Contenedor (`#ffffff` + borde `#e5dfd3`):** alberga contenido accionable (destinos, cotizaciones, documentos, tareas).
   - **Nivel 2 — Superficie elevada (`#ffffff` + sombra controlada + backdrop):** reservada estrictamente para `DetailBottomSheet`, `StickyBottomSummary`, `BottomNav` y menús flotantes.
   - **Nivel 3 — Superficie de marca (`#0a2351`):** reservada para énfasis de alto nivel (tarjeta hero de estado/cuenta regresiva, encabezados de sección clave o footer público).
   - Se **descarta en la plataforma** el gradiente animado de fondo (`body::before` en `app/globals.css`), las animaciones decorativas continuas y las sombras exageradas.

4. **Un solo color principal de acción (`#38b7b0`)**
   - **Regla de oro:** existe **un único color de acción primaria** en todo el producto: **Turquesa ITL (`#38b7b0`) con texto en Azul Marca (`#0a2351`)** — contraste verificado **6.2:1 (WCAG AA/AAA)**.
   - **Límite por pantalla:** máximo **1 botón primario visible** por viewport o bloque de decisión (ej. *"Cotizar"*, *"Subir documento"*, *"Continuar"*).
   - **Rol de los demás colores:**
     - `#0a2351` (Azul Marca): estructura, títulos, iconos principales, estado activo de chips/tabs y botones secundarios de contorno (*outline*). **Nunca compite como segundo CTA lleno al lado del turquesa.**
     - `#4c8bb8` (Azul Claro): acento informativo secundario y estados neutros de apoyo.
     - Semánticos (verde, ámbar, rojo, gris): **exclusivos** para comunicar estado (confirmado, pendiente/atención, error, cerrado/agotado).

---

## 2. Tabla de componentes priorizados (P0, P1 y P2)

| Prioridad | Componente | Ámbito | Rol dentro del producto ITL |
|---|---|---|---|
| **P0** | **1. App Shell + Barra Inferior (`PortalAppShell` + `BottomNav`)** | **Solo `/portal/*` (autenticado)** | Marco móvil tipo app: header compacto (`56 px`) + barra fija inferior con **máximo 4 destinos** (`Inicio`, `Mi Plan`, `Documentos`, `Perfil`). Nunca aparece en la landing pública. |
| **P0** | **2. Tarjeta de Estado / Tarea Principal (`PrimaryStatusCard`)** | `/portal` (Inicio) | Bloque protagonista arriba del pliegue: fase actual del viaje (1–5), fecha meta/cuenta regresiva y **1 única tarea prioritaria** con CTA directo. |
| **P0** | **3. Tarjeta de Ítem con Acción Separada (`SplitActionItemCard`)** | Público (`/destinos`) y `/portal` (cotizaciones, documentos) | Muestra resumen de un destino, propuesta o documento. Tocar el cuerpo abre el **detalle**, mientras la **acción directa** (*Cotizar*, *Subir*, *Descargar*) vive en un control independiente y bien separado. |
| **P0** | **4. Filtros en Chips (`FilterChipBar`)** | Público (`/destinos`) y `/portal` (`/documentos`, `/plan`) | Filtros rápidos de una pulsación en fila desplazable con *peek* (o *wrap* controlado): idioma, perfil (`16+`, `30+`), país o estado de trámite. |
| **P0** | **5. Resumen Fijo Inferior (`StickyBottomSummary`)** | Cotizador guiado, selección de plan y confirmación de envío | Barra fija sobre el *safe-area* inferior que mantiene visible lo elegido (ciudad, semanas, total o archivos listos) junto al **CTA principal único**, evitando perder contexto entre pasos. |
| **P0** | **6. Bottom Sheet / Modal de Detalle (`DetailBottomSheet`)** | Público y `/portal` | Hoja deslizable desde abajo en móvil (`max-h-[88dvh]`, modal centrado en desktop) para fichas de ciudad/escuela, desglose de propuesta, instrucciones de documento y carga de archivos sin perder el scroll. |
| **P0** | **7. Controles Base + Feedback (`ActionButton`, `FormField`, `InlineFeedback`)** | Global | Botones (primario, secundario, terciario, destructivo), inputs `>= 16 px` sin auto-zoom iOS y banners inline para validación/errores (reemplazando `alert()`). |
| **P1** | **8. Stepper de Progreso (`JourneyStepper`)** | `/portal` y Cotizador | Indicador compacto de progreso por etapas (5 hitos del viaje o 4 pasos del cotizador) legible en `360 px` sin etiquetas cortadas. |
| **P1** | **9. Tarjeta de Asesor + WhatsApp Contextual (`AdvisorContactCard`)** | `/portal` | Presenta al asesor asignado (horario Cali/Valle) con botón a WhatsApp que prellena el contexto de la pantalla/cotización actual. |
| **P1** | **10. Header Público Compactable (`PublicNavbar`)** | Solo `(marketing)` | Header único (sin doble barra `sticky`): arriba muestra logo completo; al scrollear en móvil compacta al isotipo ITL dejando visibles `Cotizar`, `Mi Portal` y menú. |
| **P1** | **11. Tarjeta de Plan de Pagos (`PaymentScheduleCard`)** | `/portal/plan` o `/portal/pagos` | Muestra cuota, divisa (USD/GBP/EUR/CAD), fecha límite, estado de pago y descarga de comprobante. |
| **P1** | **12. Toast / Snackbar (`StatusToast`)** | Global | Confirmación ligera no bloqueante (sobre la `BottomNav`) para acciones completadas (*"Borrador guardado"*, *"Documento enviado"*). |
| **P2** | **13. Guía Móvil por Destino (`CityGuideAccordion`)** | `/destinos/[slug]` y `/portal` | Convierte los PDFs de `public/pdfs/` en bloques escaneables en móvil (aeropuerto, transporte, escuela, `30+`) + botón de descarga del PDF completo. |
| **P2** | **14. Carrusel con *Peek* (`PeekCarousel`)** | Público (`/`) | Carrusel horizontal táctil para destinos destacados mostrando ~1.25 tarjetas en `360–390 px` para invitar al desplazamiento natural. |
| **P2** | **15. Comparador Segmentado (`QuoteCompareSwitch`)** | `/portal/plan` | Compara 2 propuestas (ej. Londres vs. Toronto) mediante control segmentado en 1 columna móvil en vez de tablas horizontales. |
| **P2** | **16. Tarjeta de Activación Regional (`RegionalEventCard`)** | Público y `/portal/perfil` | Eventos presenciales/virtuales y sesiones pre-viaje para estudiantes del Valle del Cauca (sin gifs ni ruido promocional dentro del portal). |

---

## 3. Especificación visual, orden de lectura y estados mínimos

> Todos los componentes deben soportar explícitamente los **5 estados mínimos**: `Cargando`, `Vacío`, `Error`, `Agotado / Cerrado` y `Confirmado`.

### 3.1 App Shell + Barra Inferior (`PortalAppShell` + `BottomNav`) — P0

- **Especificación visual:**
  - **Solo en área autenticada (`/portal/*`)**. Prohibido renderizar `AnnouncementBar`, `Footer` comercial o popups promocionales aquí.
  - **Header superior (`56 px` + `safe-area-top`):** superficie `#ffffff` con borde inferior `1px solid #e5dfd3`; izquierda: isotipo ITL o botón atrás (`48×48 px`) en sub-vistas; centro/izquierda: título de sección (`18 px` semibold); derecha: acceso contextual de ayuda/notificaciones (`48×48 px`).
  - **Barra inferior (`BottomNav`, `64 px` + `safe-area-bottom`):** superficie `#ffffff`, borde superior `1px solid #e5dfd3`, sombra superior sutil. **Exactamente 4 destinos fijos:**
    1. `Inicio` (`/portal`)
    2. `Mi Plan` (`/portal/plan` — cotizaciones, programa y pagos)
    3. `Docs` (`/portal/documentos` — checklist y guías)
    4. `Perfil` (`/portal/perfil` — datos, asesor y soporte)
  - Cada ítem ocupa `25%` del ancho (`>= 72×56 px`), ícono `22 px` + etiqueta `12 px` siempre visible. Estado activo: píldora sutil de fondo `#0a2351/10` detrás del ícono + tinta `#0a2351` semibold (nunca depender solo del color). Badge numérico discreto (máx. `9+`) solo cuando hay acciones pendientes reales.
  - **Contenido principal:** `padding-bottom` dinámico que reserva espacio para `BottomNav` + `safe-area-bottom` (y para `StickyBottomSummary` cuando aplique; nunca apilar dos barras fijas simultáneas — en sub-flujos con `StickyBottomSummary`, la `BottomNav` se oculta y aparece botón atrás en el header).
- **Orden de lectura:** `1. Título / contexto en Header` → `2. Contenido principal (<main>)` → `3. Navegación persistente (<nav aria-label="Navegación principal">)`.
- **Estados mínimos:**
  - **Cargando:** shell visible de inmediato (header + `BottomNav` sin parpadeo) con *skeleton* solo dentro de `<main>` para mantener orientación.
  - **Vacío:** shell normal + vista vacía centrada en `<main>` con mensaje claro y 1 CTA de inicio (ej. *"Crear mi primera cotización"*).
  - **Error:** si falla la carga de sesión o datos globales, banner persistente bajo el header con botón *"Reintentar"* y enlace de ayuda sin romper la navegación.
  - **Agotado / Cerrado:** si el viaje finalizó o la cuenta pasó a estado archivado/cerrado, banner superior informativo (*"Programa finalizado — modo solo lectura"*) manteniendo acceso a historial y recibos descargables.
  - **Confirmado:** badge de pendientes en `BottomNav` desaparece o cambia a check sutil al completarse una sección; confirmación breve vía `StatusToast` anclado `12 px` por encima de la barra.

---

### 3.2 Tarjeta de Estado / Tarea Principal (`PrimaryStatusCard`) — P0

- **Especificación visual:**
  - Superficie de marca `#0a2351` (Nivel 3) con radio `16 px`, padding `20 px`, texto `#ffffff` y barra de progreso en `#38b7b0` sobre pista `rgba(255,255,255,0.18)`.
  - Encabezado con etiqueta de etapa (`Etapa 3 de 5 · Documentación`) + píldora opcional de fecha meta (`Faltan 48 días` o `Inicio: Jul 2026`).
  - Bloque destacado de la **siguiente acción única** (título corto + 1 línea de motivo/fecha límite) y **1 botón primario** ancho completo (`min-h-[48px]`, fondo `#38b7b0`, texto `#0a2351`).
- **Orden de lectura:** `1. Etapa y progreso` → `2. Título de la tarea principal` → `3. Contexto / fecha límite` → `4. Botón de acción principal`.
- **Estados mínimos:**
  - **Cargando:** bloque `#0a2351/15` con 3 líneas *skeleton* y caja de botón reservando la misma altura (`~196 px`) para evitar saltos de layout.
  - **Vacío:** variante orientativa (*"Aún no tienes un viaje en curso"*) + descripción breve + CTA *"Explorar destinos y cotizar"*.
  - **Error:** borde de alerta ámbar/rojo suave sobre superficie clara con mensaje *"No pudimos actualizar el estado de tu trámite"* + CTA *"Reintentar"*.
  - **Agotado / Cerrado:** cuando el plazo de una entrega venció o la convocatoria/cohorte cerró, cambia la píldora a estado `Cerrado / Vencido` (gris/rojo accesible), deshabilita la acción vencida y ofrece CTA alternativo *"Hablar con mi asesor para reprogramar"*.
  - **Confirmado:** variante de hito completado (ícono check en `#38b7b0`, texto *"¡Todo al día para esta etapa!"* + resumen de lo confirmado y enlace secundario al resumen del viaje).

---

### 3.3 Tarjeta de Ítem con Acción Separada del Detalle (`SplitActionItemCard`) — P0

Aplica con la misma anatomía consistente a **Destinos**, **Propuestas de cotización** y **Requisitos documentales**.

- **Especificación visual:**
  - Superficie `#ffffff`, borde `1px solid #e5dfd3`, radio `14 px`, sin sombra pesada en reposo.
  - **Separación estricta en 2 zonas (cero botones anidados):**
    - **Zona A — Cuerpo clicable de detalle (`>= 48 px` altura):** en Destinos lleva foto `16:10` o `4:3` (nunca `4:5` excesiva en móvil), badge de perfil (`30+`, idioma) o badge de estado (en Documentos/Cotizaciones), título (`16–18 px` bold `#0a2351`), máximo 2 líneas de subtítulo/metadatos y affordance explícita (`Ver detalle ›`). Tocar Zona A abre `DetailBottomSheet` o `/destinos/[slug]`.
    - **Divisor horizontal (`1px solid #f1ede4`) + Zona B — Barra de acción independiente:** contiene la acción directa del ítem (ej. *"Cotizar"* en Destinos, *"Subir archivo"* en Documentos, *"Elegir plan"* en Cotizaciones) con altura mínima `48 px` y separación `>= 8 px` si hay una acción secundaria de texto/ícono (ej. descargar PDF).
- **Orden de lectura:** `1. Etiqueta de categoría o estado` → `2. Título del ítem` → `3. Metadatos clave (país/idioma, precio/semanas o requisito)` → `4. Acceso a detalle` → `5. Acción directa`.
- **Estados mínimos:**
  - **Cargando:** tarjeta con miniatura/icono *skeleton*, 2 barras de texto y placeholder del área de acción manteniendo la altura final.
  - **Vacío:** (en listas filtradas sin resultados) tarjeta dashed `#c8c0b0` sobre `#f1ede4` con texto *"No hay destinos que coincidan con tus filtros"* + botón *"Limpiar filtros"*.
  - **Error:** (ej. fallo al subir documento o cargar tarifa) borde `#fecaca`, fondo de aviso `#fef2f2` dentro de la Zona B con explicación exacta (*"El archivo supera 10 MB o no es PDF/JPG"*) + acción *"Intentar de nuevo"*.
  - **Agotado / Cerrado:** badge explícito `Sin cupos` / `Cerrado` / `Solo lectura` en `#f1f5f9` con texto `#475569` (contraste `>= 4.5:1`), Zona A **sigue permitiendo ver el detalle**, y Zona B reemplaza la acción primaria por estado informativo o *"Consultar fechas alternativas"*.
  - **Confirmado:** badge verde accesible `Aprobado` / `Seleccionado` / `Cotización activa` (`#15803d` sobre `#ecfdf3`), borde sutil `#bbf7d0`, y Zona B cambia a acción post-confirmación (*"Ver comprobante"* o *"Ver archivo"*).

---

### 3.4 Filtros en Chips (`FilterChipBar`) — P0

- **Especificación visual:**
  - Fila horizontal desplazable con *scroll-snap* suave y *fade/peek* derecho que deja ver el siguiente chip cortado para comunicar desplazamiento sin flechas diminutas.
  - Cada chip es un `<button type="button" aria-pressed="...">` con radio `9999px`, altura visual `40 px` dentro de un objetivo táctil efectivo de **`48 px`** (vía padding vertical/hit area), separación horizontal **`8 px`**, texto `14 px` medium.
  - **Inactivo:** fondo `#ffffff`, borde `1px solid #c8c0b0`, texto `#0a2351`.
  - **Activo:** fondo `#0a2351`, borde `1px solid #0a2351`, texto `#ffffff` + check/ícono de `14 px` (no depender solo del color).
  - Opcional: contador inline `(6)` y chip de *"Limpiar"* al final cuando haya filtros activos.
- **Orden de lectura:** `1. Etiqueta de grupo (sr-only o visible: "Filtrar por perfil")` → `2. Chips en orden de frecuencia (Todos → 16+ → 30+ → Idioma/País)` → `3. Contador de resultados en vivo (aria-live="polite")`.
- **Estados mínimos:**
  - **Cargando:** fila de 4 píldoras *skeleton* de anchos variados (`72–112 px`).
  - **Vacío:** si un filtro produce `0` elementos, se muestra el chip igualmente con `(0)` o estado deshabilitado claro y la lista inferior ofrece *"Mostrar todos"*.
  - **Error:** si falla la carga de facetas dinámicas, se mantienen las opciones base locales o se muestra aviso inline sin bloquear la lista.
  - **Agotado / Cerrado:** chip con oferta cerrada temporalmente (ej. temporada cerrada) muestra etiqueta explícita o estado `aria-disabled="true"` con fondo `#f1f5f9` y texto `#475569` (sin confundirlo con un filtro roto).
  - **Confirmado:** selección reflejada instantáneamente en el chip activo (`aria-pressed="true"`) + actualización del contador (*"Mostrando 6 destinos 30+"*).

---

### 3.5 Resumen Fijo Inferior (`StickyBottomSummary`) — P0

- **Especificación visual:**
  - Contenedor fijo abajo (`position: sticky` o `fixed bottom-0 inset-x-0`), superficie `#ffffff`, borde superior `1px solid #e5dfd3`, sombra ascendente suave, padding `12px 16px calc(12px + env(safe-area-inset-bottom))`.
  - **Layout en 2 bloques horizontales** (o apilado compacto si el texto supera 2 líneas):
    - Izquierda: resumen escaneable en máx. 2 líneas (ej. línea 1: `Londres · 30+ · 12 sem` en `14 px` bold `#0a2351`; línea 2: `Desde USD 4.200 est.` o `2 de 3 pasos` + enlace *"Ver detalle"* que abre `DetailBottomSheet`).
    - Derecha: **único botón primario** (`min-h-[48px]`, `min-w-[132px]`, fondo `#38b7b0`, texto `#0a2351`).
  - **Regla anti-solapamiento:** nunca coexiste con `BottomNav` en la misma vista. Solo vive en flujos enfocados (cotizador, selección de extras, revisión antes de enviar documentos).
- **Orden de lectura:** `1. Resumen de selección actual` → `2. Enlace opcional "Ver desglose"` → `3. Acción principal para avanzar o confirmar`.
- **Estados mínimos:**
  - **Cargando:** botón en estado `aria-busy="true"` con spinner inline + texto *"Guardando..."* (manteniendo el ancho del botón); cifras de resumen en *skeleton* si recalculan.
  - **Vacío:** cuando todavía falta una selección obligatoria en el paso actual, muestra micro-guía izquierda (*"Elige un destino para continuar"*) y botón en estado deshabilitado legible con explicación visible (nunca un botón gris mudo).
  - **Error:** franja compacta superior dentro del propio resumen (`#fef2f2`, texto `#b91c1c`) indicando qué campo corregir o permitiendo *"Reintentar envío"*.
  - **Agotado / Cerrado:** si la fecha o cupo seleccionado dejó de estar disponible, la franja muestra *"Cupo cerrado para esta fecha"* y el botón cambia a *"Cambiar fecha"* o *"Consultar asesor"*.
  - **Confirmado:** transición breve a estado confirmado (`#ecfdf3`, check `#15803d`, *"Cotización guardada"*) antes de navegar al siguiente paso o a `/portal/plan`.

---

### 3.6 Bottom Sheet / Modal de Detalle (`DetailBottomSheet`) — P0

- **Especificación visual:**
  - **Móvil (`< 768 px`):** hoja anclada al borde inferior, superficie `#ffffff`, radio superior `24 px` (`rounded-t-3xl`), altura máxima `88dvh`, backdrop `#0a2351/52`.
  - **Desktop (`>= 768 px`):** se adapta automáticamente a modal centrado (`max-w-[540px]`, radio `16 px`) manteniendo el mismo contenido y acciones.
  - **Anatomía fija en 3 zonas:**
    1. **Cabecera fija:** tirador decorativo (`36×4 px`, `#c8c0b0`), título (`18 px` bold `#0a2351`) y botón cerrar explícito **`48×48 px`** (`aria-label="Cerrar detalle"`) en la esquina superior derecha.
    2. **Cuerpo con scroll interno:** contenido ordenado (foto/estado, puntos clave, desglose, instrucciones de archivo o guía resumida).
    3. **Pie fijo con *safe-area*:** máximo 1 CTA primario (`#38b7b0`) + 1 acción secundaria opcional (*outline* o enlace) separadas `>= 12 px`.
- **Orden de lectura:** `1. Título del diálogo (aria-labelledby)` → `2. Botón cerrar` → `3. Resumen / estado` → `4. Cuerpo detallado` → `5. Acción principal en pie fijo`.
- **Estados mínimos:**
  - **Cargando:** abre la hoja de inmediato con título conocido + *skeleton* en el cuerpo y botón del pie deshabilitado hasta terminar de cargar.
  - **Vacío:** (ej. documento sin archivos subidos todavía) zona de carga clara con formatos permitidos (`PDF, JPG, PNG · Máx. 10 MB`), botón *"Tomar foto o elegir archivo"* y ejemplo de qué debe verse legible.
  - **Error:** alerta inline en la parte superior del cuerpo con ícono + explicación puntual + botón de recuperación sin cerrar la hoja ni borrar lo que el usuario ya seleccionó.
  - **Agotado / Cerrado:** banner de estado en el cuerpo (*"Documento aprobado — bloqueado para cambios"* o *"Programa sin cupo para el mes elegido"*), manteniendo la vista de lectura/descarga y ofreciendo alternativa (*"Solicitar cambio al asesor"*).
  - **Confirmado:** estado de confirmación dentro de la hoja (ícono check, resumen de lo guardado/subido, marca de hora) + botón *"Listo"* o *"Ir a mi portal"*.

---

### 3.7 Resumen rápido de especificaciones P1 y P2

- **`ActionButton` / `FormField` / `InlineFeedback` (P0):** botones de altura `>= 48 px` (primario `#38b7b0` + `#0a2351`, secundario borde `#0a2351` + fondo transparente, terciario texto `#136f6a` subrayado); inputs con altura `48–52 px`, fuente `16 px`, etiqueta siempre visible arriba (nunca depender solo del *placeholder*) y mensaje de error vinculado por `aria-describedby`.
- **`JourneyStepper` (P1):** en móvil muestra barra continua + etiqueta del paso actual + selector desplegable/sheet para ver las 5 etapas completas (completado con check, actual en `#0a2351`, futuro en `#c8c0b0`, cerrado/bloqueado con candado e indicación clara).
- **`AdvisorContactCard` (P1):** avatar/iniciales del asesor, nombre, horario local (`Lun–Vie 8:30–18:00 COT`), estado de disponibilidad y botón secundario de WhatsApp con contexto precargado.
- **`PublicNavbar` (P1):** `56 px` en móvil; 1 sola barra fija (`AnnouncementBar` se queda estático arriba sin `sticky`). Al hacer scroll, reemplaza el logo horizontal por el isotipo ITL para conservar `Cotizar`, `Mi Portal` y menú hamburguesa en una fila limpia.
- **`PaymentScheduleCard` (P1):** cifra en `Geist Mono` (`tabular-nums`), estado (`Pendiente`, `Vencido/Cerrado`, `Confirmado`), desglose en `DetailBottomSheet` y descarga de recibo.
- **`CityGuideAccordion` / `PeekCarousel` / `QuoteCompareSwitch` / `RegionalEventCard` (P2):** comparten los mismos tokens de superficie `#ffffff`, borde `#e5dfd3`, chips de estado y áreas táctiles `>= 48 px`.

---

## 4. Tokens iniciales

Tokens base pensados para integrarse directamente en `app/globals.css` (`@theme inline` de Tailwind v4) cuando pasemos a código.

### 4.1 Colores de marca y acción

| Token | Valor | Contraste verificado | Uso permitido |
|---|---|---|---|
| `--brand-blue` | `#0a2351` | `14.5:1` sobre `#ffffff` | Estructura, títulos, navegación activa, botones secundarios, superficie Nivel 3 |
| `--action-primary` | `#38b7b0` | `6.2:1` con `--action-on-primary` | **Único color principal de acción** (CTA primario y barra de progreso en oscuro) |
| `--action-primary-hover` | `#2da39c` | `5.1:1` con `#0a2351` | Hover en dispositivos con puntero fino |
| `--action-primary-active` | `#248e88` | `4.5:1+` con `#0a2351` | Estado `:active` / pulsación táctil |
| `--action-on-primary` | `#0a2351` | `6.2:1` sobre `#38b7b0` | Texto e íconos dentro del CTA primario (**nunca usar `#ffffff` sobre `#38b7b0`**) |
| `--brand-teal-ink` | `#136f6a` | `5.7:1` sobre `#ffffff` / `5.2:1` sobre `#f7f4ee` | Enlaces inline, íconos de acento y botones terciarios sobre fondos claros |
| `--brand-blue-light` | `#4c8bb8` | Uso decorativo / badge info | Acento secundario suave, ilustraciones o indicadores no críticos |

### 4.2 Superficies, bordes y texto

| Token | Valor | Uso |
|---|---|---|
| `--surface-canvas` | `#f7f4ee` | Fondo base del sitio y de la app (Nivel 0) |
| `--surface-card` | `#ffffff` | Tarjetas, barras fijas, inputs y bottom sheets (Nivel 1 y 2) |
| `--surface-subtle` | `#f1ede4` | Estados vacíos, bloques internos de resumen, pistas de progreso |
| `--surface-brand` | `#0a2351` | `PrimaryStatusCard`, encabezados de marca y footer público (Nivel 3) |
| `--surface-overlay` | `rgba(10, 35, 81, 0.52)` | Backdrop de `DetailBottomSheet` y modales |
| `--border-subtle` | `#e5dfd3` | Borde estándar `1px` de tarjetas y barras |
| `--border-strong` | `#c8c0b0` | Borde de inputs en reposo, chips inactivos y estados vacíos |
| `--ink-primary` | `#0a2351` | Títulos, labels clave y acciones secundarias |
| `--ink-body` | `#1f2937` | Párrafos y texto de lectura continua |
| `--ink-muted` | `#526071` | Metadatos, ayudas de formulario y subtítulos (`>= 5.8:1` sobre `#ffffff`) |
| `--ink-inverse` | `#ffffff` | Texto sobre `--surface-brand` |

### 4.3 Estados semánticos

| Estado | Texto / Ícono | Fondo | Borde | Ejemplos ITL |
|---|---|---|---|---|
| **Confirmado (`success`)** | `#15803d` | `#ecfdf3` | `#bbf7d0` | Documento aprobado, pago confirmado, cotización guardada |
| **Atención / Revisión (`warning`)** | `#92400e` | `#fefce8` | `#fde68a` | Documento en revisión, fecha límite cercana |
| **Error / Corregir (`danger`)** | `#b91c1c` | `#fef2f2` | `#fecaca` | Archivo inválido, documento rechazado para corrección, error de red |
| **Informativo (`info`)** | `#1e40af` | `#eff6ff` | `#bfdbfe` | Programa `30+`, nuevo mensaje del asesor, guía disponible |
| **Cerrado / Agotado (`closed`)** | `#475569` | `#f1f5f9` | `#cbd5e1` | Cupo agotado, fecha cerrada, etapa finalizada solo lectura |

### 4.4 Tipografía (escala móvil)

Familias existentes en `app/layout.jsx`: `--font-sans` (`Geist Sans`) y `--font-mono` (`Geist Mono` con `font-variant-numeric: tabular-nums` para precios, códigos de cotización y cuentas regresivas).

| Token | Tamaño / Line-height | Peso | Uso |
|---|---|---|---|
| `--text-display` | `28 px / 1.15` (`36–44 px` desktop) | `800` | H1 en landing pública |
| `--text-h1` | `22 px / 1.2` | `700` | Título principal de vista en `/portal` |
| `--text-h2` | `18 px / 1.25` | `700` | Títulos de sección y cabecera de `DetailBottomSheet` |
| `--text-title` | `16 px / 1.35` | `600` | Títulos de tarjeta (`SplitActionItemCard`, `PrimaryStatusCard`) |
| `--text-body` | `15 px / 1.5` (`16 px` en inputs) | `400` | Texto general e instrucciones |
| `--text-sm` | `14 px / 1.45` | `500` | Chips, metadatos, botones secundarios y subtítulos |
| `--text-caption` | `12 px / 1.35` | `600` | Etiquetas de `BottomNav`, badges de estado y fechas (piso mínimo: nunca `< 12 px`) |

### 4.5 Radios, spacing y capas (`z-index`)

| Categoría | Tokens iniciales |
|---|---|
| **Radios** | `--radius-sm: 8px` (inputs, alertas) · `--radius-md: 12px` (botones estándar) · `--radius-lg: 16px` (tarjetas) · `--radius-sheet: 24px` (esquinas superiores del bottom sheet) · `--radius-pill: 9999px` (chips, badges, CTA pill) |
| **Spacing (base 4 px)** | `--space-1: 4px` · `--space-2: 8px` (gap mínimo entre botones/chips) · `--space-3: 12px` (padding compacto / separación entre acciones) · `--space-4: 16px` (gutter lateral móvil y padding de tarjeta) · `--space-5: 20px` (padding de tarjeta hero) · `--space-6: 24px` (separación entre secciones en portal) · `--space-8: 32px` (secciones públicas) |
| **Alturas clave móvil** | `--header-h: 56px` · `--bottom-nav-h: 64px` · `--touch-min: 48px` |
| **Sombras** | `--shadow-card: 0 1px 2px rgba(10,35,81,0.05)` · `--shadow-bar: 0 -4px 16px rgba(10,35,81,0.08)` · `--shadow-sheet: 0 -12px 32px rgba(10,35,81,0.16)` |
| **Z-index** | `--z-base: 1` · `--z-sticky: 20` (header / filtros) · `--z-nav: 30` (`BottomNav` / `StickyBottomSummary`) · `--z-backdrop: 40` · `--z-sheet: 50` (`DetailBottomSheet`) · `--z-toast: 60` (`StatusToast`) |

---

## 5. Reglas de accesibilidad móvil y guía de qué adoptar vs. qué evitar

### 5.1 Reglas obligatorias de accesibilidad móvil

1. **Touch targets `>= 48×48 px`:** todo botón, chip, ítem de `BottomNav`, botón cerrar (`X`), enlace de fila o control de carga debe tener un área interactiva real de al menos `48×48 px` (si el ícono visual mide `20–24 px`, ampliar el área con padding o pseudo-elemento táctil).
2. **Separación `>= 8 px` entre objetivos táctiles:** mínimo `8 px` entre chips o botones en línea y `12 px` entre acciones primarias y secundarias para evitar errores de pulsación con el pulgar.
3. **Soporte de `safe-area` completo:** configurar `viewport-fit=cover` y aplicar `env(safe-area-inset-top)` en headers fijos y `env(safe-area-inset-bottom)` en `BottomNav`, `StickyBottomSummary`, `DetailBottomSheet` y `StatusToast` (evita choques con la barra de gestos de iOS/Android).
4. **Foco visible siempre (`:focus-visible`):** anillo de `2 px solid #0a2351` con `outline-offset: 2px` sobre fondos claros (y `2 px solid #38b7b0` sobre `#0a2351`). En `DetailBottomSheet`, atrapar foco al abrir, cerrar con `Escape` y devolver el foco al disparador al cerrar.
5. **Cero dependencia de `:hover`:**
   - Prohibido ocultar botones, tooltips críticos o etiquetas hasta pasar el cursor.
   - Todo elemento interactivo debe comunicar su estado en reposo (borde, ícono o subrayado) y responder a `:active` en móvil (cambio tonal o ligera compresión `scale(0.98)`).
6. **Respeto estricto a `prefers-reduced-motion: reduce`:**
   - Desactivar animaciones continuas (marquesina, gradientes, animaciones decorativas).
   - Cambiar la entrada de `DetailBottomSheet` y `StatusToast` a aparición directa sin desplazamiento largo (`transition-duration: 0.01ms` o *fade* mínimo).
7. **Legibilidad y formularios móviles sin fricción:**
   - Inputs, selects y textareas siempre con `font-size >= 16 px` para impedir zoom automático en iOS Safari.
   - Usar `inputMode` y `autoComplete` adecuados (`email`, `tel`, `numeric` para código OTP).
   - Contraste mínimo WCAG AA (`4.5:1` en texto, `3:1` en bordes/iconos interactivos) y **nunca comunicar estados solo por color** (siempre acompañar de texto e ícono).
   - Anunciar cambios dinámicos (conteo de filtros, errores de validación, subida de archivo) con `aria-live="polite"` o `role="alert"`.

### 5.2 Qué adoptar vs. qué evitar

| Qué SÍ adoptar | Qué EVITAR |
|---|---|
| **Separación estricta** entre `(marketing)` y `(portal)`: la `BottomNav` de máx. 4 destinos vive solo autenticado. | Mostrar la barra inferior de app en la landing pública o meter `AnnouncementBar` / `Footer` comercial dentro del portal. |
| **1 color principal de acción (`#38b7b0` + texto `#0a2351`)** con máximo 1 botón primario por pantalla. | Usar `#ffffff` sobre `#38b7b0` (falla contraste AA) o poner 2–3 botones llamativos compitiendo en la misma tarjeta. |
| **Tarjetas escaneables** con foto `4:3`/`16:10`, borde fino `1px` y acción separada de la zona de detalle. | Tarjetas excesivamente altas (`aspect-[4/5]`) con 3–4 botones apilados o botones anidados dentro de enlaces. |
| **Filtros en chips visibles** (incluyendo `30+` e idioma) y carrusel con *peek* en móvil. | Esconder programas `30+` como enlaces secundarios difíciles de encontrar o usar tablas anchas en móvil. |
| **Resumen fijo inferior (`StickyBottomSummary`)** que conserva la selección durante todos los pasos del cotizador. | Perder el resumen de lo seleccionado al pasar del paso 1 al paso 2/3, o apilar dos barras fijas abajo/arriba (doble `sticky` en móvil). |
| **Estados explícitos completos** (cargando con *skeleton*, vacío útil, error recuperable, cerrado/agotado claro, confirmado). | Usar `window.alert()`, dejar pantallas vacías sin guía, deshabilitar botones sin explicar por qué o activar *dark mode* automático parcial (`@media (prefers-color-scheme: dark)`) sobre componentes con `bg-white` fijo. |
| **Asesor asignado + WhatsApp contextual** como apoyo humano complementario al portal. | Usar WhatsApp como único repositorio de cotizaciones y documentos, o exigir crear contraseña larga antes de mostrar valor. |
| **Patrones estructurales de los referentes** (`positivelylanguages.com`, EF, ApplyBoard, Edvisor, GrowPro) traducidos a marca ITL. | Copiar colores, tipografías o recursos gráficos de escuelas proveedoras o terceros. |
