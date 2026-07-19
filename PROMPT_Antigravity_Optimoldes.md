# PROMPT — Aplicación web corporativa Optimoldes S.A.S. (Antigravity)

> Pegar completo como instrucción inicial del proyecto en Antigravity.
> Si el sitio de referencia ya existe como archivo HTML, adjuntarlo junto a este prompt: sirve como especificación visual literal.

---

## 1. OBJETIVO

Construye la aplicación web corporativa de **Optimoldes S.A.S.**: una **one-page bilingüe español/inglés**, orientada a generar solicitudes de cotización B2B y a sostener la credibilidad institucional de la compañía ante compradores industriales nacionales e internacionales.

No es un sitio informativo pasivo. Cada sección debe empujar hacia el formulario de cotización.

## 2. STACK Y ARQUITECTURA

- **React + Vite + TailwindCSS.** Componentes funcionales, sin librerías de UI pesadas.
- Componentización por sección: `Header`, `Hero`, `StatsStrip`, `BusinessLines`, `MoldsLine`, `ContractMolding`, `PlantEquipment`, `OptiferrosCard`, `ProcessJourney`, `Sectors`, `Faq`, `ContactForm`, `Footer`, `WhatsAppFab`.
- **Internacionalización propia y ligera**: un objeto `translations = { es: {...}, en: {...} }` y un `LanguageContext` con `useContext`. Nada de i18next. El idioma por defecto es español y la selección persiste en `sessionStorage`.
- Todas las ilustraciones son **SVG inline como componentes React**, no archivos de imagen. Deben heredar color mediante `currentColor` y variables CSS para adaptarse a fondos claros y oscuros.
- Un único archivo de tokens (`theme` en `tailwind.config`) con la paleta y tipografías definidas abajo.
- Sin dependencias de bancos de imágenes ni fotografías de terceros.

## 3. IDENTIDAD VISUAL

**Paleta**
| Rol | Hex |
|---|---|
| Navy principal | `#0B1E3F` |
| Navy medio | `#0B2E5C` |
| Navy claro | `#0B4FA0` |
| Cian acento | `#1B9CD9` |
| Cian suave | `#5AB4D2` |
| Dorado (solo CTA y destacados) | `#F5A623` |
| Texto | `#2B2B2B` |
| Gris fondo | `#F4F6F9` |
| Gris borde | `#E4E9F0` |

**Tipografía**
- Títulos y cuerpo: **Plus Jakarta Sans** (400/500/600/700/800), `letter-spacing:-.02em` en titulares.
- Datos, etiquetas técnicas, numeración y cotas: **IBM Plex Mono**, en mayúsculas con `letter-spacing:.14em` y tamaño pequeño.

**Dirección de diseño**
El lenguaje visual es el del **taller de ingeniería**: dibujo técnico, no ilustración decorativa. Trazo limpio, relleno translúcido, líneas de cota, etiquetas en monoespaciada, hexágono del logo como marcador recurrente en lugar de viñetas genéricas. Mucho espacio en blanco, bordes de 1 px, radios de 10 px, sombras mínimas. Nada de degradados llamativos ni estética de startup.

**Animación**
Sobria y con propósito: aparición al hacer scroll (`IntersectionObserver`, desplazamiento de 16 px, 600 ms), transiciones de 200–300 ms en hover, y las animaciones específicas del recorrido de proceso descritas en la sección 5. Todo debe respetar `prefers-reduced-motion`.

## 4. ESTRUCTURA DE LA PÁGINA

### 4.1 Header fijo
Marca tipográfica con hexágono, menú ancla (Empresa · Moldes · Maquila · Planta · Optiferros · Contacto), selector ES/EN tipo píldora, y CTA dorado "Cotizar". En móvil, menú hamburguesa.

### 4.2 Hero
Fondo navy con degradado diagonal y patrón hexagonal de baja opacidad. A la izquierda: eyebrow ("Medellín, Colombia · Más de 20 años"), titular **"Diseñamos el molde. Fabricamos tu producto."** con la segunda frase en cian, párrafo de apoyo y dos CTA.
A la derecha: **ilustración SVG de una inyectora horizontal completa** — unidad de cierre con placas, barras guía y rodillera; molde entre placas; boquilla, barril con bandas de calefacción, tolva con granulado, motor y tablero de control. Acotada con líneas de cota y etiquetas: `UNIDAD DE CIERRE · 300 t`, `UNIDAD DE INYECCIÓN`, `MOLDE`.

### 4.3 Franja de credibilidad
Cinco datos sobre fondo navy: `+20` años de experiencia · `7` inyectoras en planta · `300 t` capacidad máxima de cierre · `24/6` operación de planta · `ICONTEC` NTC 1339 (línea Optiferros).

### 4.4 Empresa — "Tres líneas, una misma planta"
Texto: Optimoldes es un fabricante colombiano de plásticos por inyección; construye los moldes, produce para terceros y sostiene una marca propia. La marca propia es la prueba de que el resto funciona.
Tres tarjetas, cada una con su propio ícono SVG técnico:
1. **Diseño y fabricación de moldes** *(prioritaria)*
2. **Maquila de productos plásticos** *(prioritaria)*
3. **Optiferros** *(marca propia, secundaria)*

### 4.5 Línea 01 — Diseño y fabricación de moldes
Fondo gris claro. Columna de texto con lista numerada:
- **Inyección con colada caliente** — menos desperdicio y ciclos más cortos en volumen.
- **Inyección con colada fría** — menor inversión inicial para series medianas.
- **Moldes para soplado** — envases y piezas huecas.
- **Sin limitación dimensional** — a la medida del proyecto, no del catálogo.

Columna visual: **SVG de molde en despiece** (FIG. 01) con lado cavidad y lado núcleo separados, bebedero, canales de refrigeración en línea punteada animada, expulsores, guías, flechas de cierre y la pieza resultante al centro.

### 4.6 Línea 02 — Maquila de productos plásticos
Columna visual a la izquierda: **SVG del ciclo de inyección en cuatro cuadrantes** (FIG. 02) — cierre, inyección, enfriamiento, expulsión — separados por ejes de cruz.
Columna de texto: molde propio o del cliente · confidencialidad firmada antes de recibir diseños · control de calidad en línea durante la corrida · volumen escalable de piloto a producción sostenida.

### 4.7 Planta y equipos
Sección de fondo navy. Dos ilustraciones lado a lado:
- **FIG. 03 — Centro de mecanizado CNC**: pórtico, columnas, carro, husillo y herramienta fresando un bloque de acero; viruta, trayectoria de herramienta en línea punteada animada y triedro de ejes X/Y/Z.
- **FIG. 04 — Parque de inyección**: cuatro máquinas esquematizadas en dos filas, con pie de dibujo `7 EQUIPOS EN OPERACIÓN · 24 H / 6 DÍAS`.

Debajo, panel con los números grandes (7 inyectoras / 300 toneladas) y las píldoras de materiales: polipropileno, polietileno, ABS, poliestireno, PVC.

### 4.8 Optiferros
Tarjeta con borde izquierdo cian: descripción breve de la marca (accesorios y válvulas de PVC SCH-40 para agua potable, y protección visual y facial industrial y doméstica; distribución vía ferreterías, distribuidores y grandes superficies en Colombia y América Latina), sello `ICONTEC · NTC 1339` y botón "Visitar optiferros.com →" que abre en pestaña nueva.

### 4.9 Proceso — componente interactivo *(ver sección 5)*

### 4.10 Sectores que atendemos
Nota explícita: por acuerdos de confidencialidad no se publican nombres de clientes. Cinco tarjetas con ícono SVG: **Hogar · Alimentos · Juguetería · Salud · Otros** (construcción, aseo, agro e industria).

### 4.11 Preguntas frecuentes
Acordeón de seis preguntas: propiedad del molde una vez fabricado (es del cliente que lo paga) · acuerdos de confidencialidad (se firman antes de recibir planos o herramental) · volumen mínimo para maquila (depende de pieza, material y ciclo) · producción con molde existente del cliente (sí, previa evaluación) · atención fuera de Colombia (sí, con logística de exportación según incoterm) · tiempo de fabricación de un molde (se define en la cotización).

### 4.12 Contacto
Fondo navy. Formulario con: **línea de interés** (moldes / maquila / Optiferros), nombre, empresa, país, teléfono, correo y descripción del proyecto.
**Comportamiento clave:** al cambiar la línea de interés, aparece un texto de ayuda distinto en dorado —
- Moldes: pedir plano, modelo 3D o muestra de referencia.
- Maquila: pedir material, volumen mensual y si ya tiene molde.
- Optiferros: remitir a optiferros.com para catálogo y precios.

Validación en cliente antes de enviar (correo válido, campos obligatorios). Estado de envío con confirmación visible. Al costado, bloque de datos de contacto: WhatsApp +57 301 692 5140, administracion@optimoldessas.com, Medellín (Antioquia, Colombia), horario de planta 24 h / 6 días, y enlace a la marca propia.

### 4.13 Footer y botón flotante
Footer navy oscuro con marca, navegación, enlace a Optiferros y aviso de derechos. Botón flotante de WhatsApp fijo abajo a la derecha en toda la página.

## 5. COMPONENTE DESTACADO: `ProcessJourney`

Es el elemento memorable del sitio. Título: **"Del concepto a la pieza terminada"**.

**Estructura**
1. **Riel superior** de cinco nodos clicables con barra de progreso que se llena al avanzar. El nodo activo se resalta con halo cian; los anteriores quedan marcados como completados.
2. **Escenario ilustrado** que cambia según la etapa seleccionada, con transición de opacidad de 450 ms. Cinco escenas SVG:
   - **01 Diagnóstico** — plano técnico de la pieza con cotas sin definir (`Ø ? mm`), lupa sobre el detalle y lista de incógnitas: material, volumen, tolerancias.
   - **02 Diseño e ingeniería** — molde abierto con cavidad y núcleo, línea de partición señalada, circuito de refrigeración punteado animado y entrada de colada.
   - **03 Fabricación del molde** — centro CNC con el cabezal en movimiento vertical continuo, fresando la placa; trayectoria de herramienta punteada.
   - **04 Producción** — inyectora en operación con banda transportadora cuyas piezas se desplazan en bucle; etiqueta `CONTROL EN LÍNEA`.
   - **05 Entrega y soporte** — caja de despacho isométrica junto al molde con símbolo de mantenimiento.
3. **Panel de detalle** sobre fondo navy, con número de etapa en dorado, título, descripción ampliada y —clave— un bloque **"Qué recibes"** que convierte cada etapa en un entregable concreto:
   - 01 → Viabilidad técnica y alcance del proyecto por escrito.
   - 02 → Diseño del molde aprobado, con número de cavidades definido.
   - 03 → Molde terminado y muestra física aprobada antes de producir.
   - 04 → Lote producido con su reporte de control dimensional.
   - 05 → Producto despachado y plan de mantenimiento del molde.
4. **Botones Anterior / Siguiente** dentro del panel, con avance circular.

**Comportamiento**
- Avance automático cada 6 segundos, activo solo mientras la sección está visible en pantalla.
- El avance automático se detiene de forma permanente en cuanto el visitante interactúa con cualquier nodo o botón.
- Navegable con flechas izquierda y derecha del teclado.
- Desactivado por completo si el sistema declara `prefers-reduced-motion`.
- Los textos del panel deben actualizarse también al cambiar de idioma.

## 6. REQUISITOS TRANSVERSALES

- **Responsive** de 360 px a 1920 px. En móvil: menú colapsado, riel de proceso reducido a los números de etapa, secciones apiladas con la ilustración antes del texto.
- **Accesibilidad**: contraste AA, foco visible en todos los elementos interactivos, `role="tablist"` y `aria-selected` en el riel de proceso, `<title>` descriptivo dentro de cada SVG, etiquetas asociadas a cada campo del formulario.
- **SEO**: metaetiquetas y Open Graph, encabezados jerárquicos correctos, datos estructurados JSON-LD de tipo `Organization` con nombre, teléfono, correo y dirección en Medellín.
- **Rendimiento**: sin imágenes rasterizadas, fuentes con `preconnect`, animaciones únicamente sobre `transform` y `opacity`.
- **Contenido real en ambos idiomas**, nunca texto de relleno. El inglés debe ser comercial y natural, no traducción literal.

## 7. TONO DE LOS TEXTOS

Profesional, directo y técnico. Frases cortas, voz activa, cero lenguaje publicitario vacío. Cada sección responde a la pregunta implícita del comprador: *¿pueden hacer lo que necesito, con qué respaldo y en cuánto tiempo?*. Los botones dicen exactamente lo que ocurre al pulsarlos.

## 8. PENDIENTES DE INTEGRACIÓN

Deja estos puntos preparados y claramente señalados en el código:
- **Logo oficial de Optimoldes** — actualmente sustituido por marca tipográfica con hexágono.
- **Envío real del formulario** — dejar la función de envío aislada y documentada para conectarla luego a correo, CRM o servicio de formularios.
- **Espacios opcionales para fotografía de planta** — previstos en Hero y en la sección Planta, activables sin romper la maquetación.
