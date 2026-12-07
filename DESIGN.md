---
name: Rallusigence
description: El taller del kiwi. Bandas con trama, etiquetas cosidas, números desiguales, rótulos a mano y escenas de kiwis por capas, con un color profundo por servicio.
colors:
  turquesa-marca: "#20B4B1"
  turquesa-hover: "#198C76"
  turquesa-profundo: "#0F6E63"
  tinta-taller: "#0A4A43"
  tinte-taller: "#E6F5F4"
  brillo-taller: "#7DE8E6"
  svc-seo: "#1E5F90"
  svc-seo-soft: "#E7F0F8"
  svc-seo-ink: "#143F60"
  svc-seo-glow: "#9FD0F2"
  svc-tienda-online: "#B2401F"
  svc-tienda-online-soft: "#FBEDE7"
  svc-tienda-online-ink: "#7A2B14"
  svc-tienda-online-glow: "#FFC2A8"
  svc-anuncios: "#A8404A"
  svc-anuncios-soft: "#FAEBEC"
  svc-anuncios-ink: "#712A31"
  svc-anuncios-glow: "#FFC4C9"
  svc-automatizacion: "#2B378C"
  svc-automatizacion-soft: "#EAECF8"
  svc-automatizacion-ink: "#1C2460"
  svc-automatizacion-glow: "#B9C2FF"
  blanco: "#FFFFFF"
  texto: "#2C2C2C"
  texto-apagado: "#6B7280"
  borde: "#E5E5E5"
  borde-suave: "#F3F4F6"
  fondo-suave: "#F9FAFB"
  error: "#EF4444"
  exito-texto: "#047857"
typography:
  display:
    fontFamily: "'Playfair Display', Georgia, serif"
    fontSize: "68px"
    fontWeight: 700
    lineHeight: 1.02
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "'Playfair Display', Georgia, serif"
    fontSize: "52px"
    fontWeight: 700
    lineHeight: 1.06
    letterSpacing: "-0.02em"
  title:
    fontFamily: "'Playfair Display', Georgia, serif"
    fontSize: "36px"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "-0.01em"
  subtitle:
    fontFamily: "'Montserrat', system-ui, -apple-system, sans-serif"
    fontSize: "24px"
    fontWeight: 600
    lineHeight: 1.2
  body:
    fontFamily: "'Montserrat', system-ui, -apple-system, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "'Montserrat', system-ui, -apple-system, sans-serif"
    fontSize: "14px"
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: "0.02em"
  button:
    fontFamily: "'Montserrat', system-ui, -apple-system, sans-serif"
    fontSize: "16px"
    fontWeight: 600
    lineHeight: 1.2
  rotulo:
    fontFamily: "'Amatic SC', 'Marker Felt', cursive"
    fontSize: "40px"
    fontWeight: 700
    lineHeight: 0.98
    letterSpacing: "0.015em"
  nota:
    fontFamily: "'Patrick Hand', 'Comic Sans MS', cursive"
    fontSize: "19px"
    fontWeight: 400
    lineHeight: 1.25
  etiqueta:
    fontFamily: "'Patrick Hand', 'Comic Sans MS', cursive"
    fontSize: "27px"
    fontWeight: 400
    lineHeight: 1.1
    letterSpacing: "0.01em"
  numero:
    fontFamily: "'Playfair Display', Georgia, serif"
    fontSize: "49px"
    fontWeight: 700
    lineHeight: 1
rounded:
  sm: "4px"
  md: "8px"
  card: "12px"
  card-lg: "14px"
  pill: "28px"
  circle: "50%"
spacing:
  "1": "8px"
  "2": "16px"
  "3": "24px"
  "4": "48px"
  "5": "80px"
  gutter: "24px"
  gutter-mobile: "16px"
  section-tight: "56px"
  section-base: "80px"
  section-loose: "120px"
components:
  button-primary:
    backgroundColor: "{colors.turquesa-profundo}"
    textColor: "{colors.blanco}"
    typography: "{typography.button}"
    rounded: "{rounded.sm}"
    padding: "12px 24px"
    height: "48px"
  button-primary-hover:
    backgroundColor: "{colors.tinta-taller}"
    textColor: "{colors.blanco}"
  button-primary-lg:
    backgroundColor: "{colors.turquesa-profundo}"
    textColor: "{colors.blanco}"
    rounded: "{rounded.sm}"
    padding: "16px 32px"
    height: "56px"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.turquesa-profundo}"
    typography: "{typography.button}"
    rounded: "{rounded.sm}"
    padding: "12px 24px"
    height: "48px"
  button-sobre-banda:
    backgroundColor: "{colors.blanco}"
    textColor: "{colors.turquesa-profundo}"
    rounded: "{rounded.sm}"
    padding: "12px 24px"
    height: "48px"
  button-sobre-banda-hover:
    backgroundColor: "{colors.tinte-taller}"
    textColor: "{colors.tinta-taller}"
  cta-fijo-movil:
    backgroundColor: "{colors.turquesa-profundo}"
    textColor: "{colors.blanco}"
    rounded: "{rounded.pill}"
    padding: "16px 32px"
    height: "56px"
  banda:
    backgroundColor: "{colors.turquesa-profundo}"
    textColor: "{colors.blanco}"
  banda-soft:
    backgroundColor: "{colors.tinte-taller}"
    textColor: "{colors.texto}"
  etiqueta-cosida:
    backgroundColor: "{colors.turquesa-profundo}"
    textColor: "{colors.blanco}"
    typography: "{typography.etiqueta}"
    padding: "13px 30px 12px"
  etiqueta-cosida-claro:
    backgroundColor: "{colors.blanco}"
    textColor: "{colors.turquesa-profundo}"
    typography: "{typography.etiqueta}"
    padding: "13px 30px 12px"
  numero-grande:
    backgroundColor: "{colors.turquesa-profundo}"
    textColor: "{colors.blanco}"
    typography: "{typography.numero}"
    rounded: "{rounded.circle}"
    size: "88px"
  numero-grande-claro:
    backgroundColor: "{colors.blanco}"
    textColor: "{colors.turquesa-profundo}"
    rounded: "{rounded.circle}"
    size: "88px"
  input:
    backgroundColor: "{colors.blanco}"
    textColor: "{colors.texto}"
    rounded: "{rounded.sm}"
    padding: "12px 16px"
    height: "48px"
  peldano-paquete:
    backgroundColor: "{colors.blanco}"
    textColor: "{colors.texto}"
    rounded: "0px"
    padding: "30px 28px 28px"
  nav-link:
    textColor: "{colors.texto}"
    typography: "{typography.label}"
    height: "44px"
  nav-link-activo:
    textColor: "{colors.turquesa-profundo}"
---

# Design System: Rallusigence

Fuente de verdad: el código publicado en `desarrollo/rallusigence-web` (`app/design-system/tokens.css`, `app/design-system/taller.css`, `app/globals.css`, `components/`, módulos de `app/`). Los documentos de `Rallusigence Design System/` y `fase-4-design-system/` son anteriores al rediseño y no describen el sitio actual.

## Overview

**Creative North Star: "El taller del kiwi"**

Cada página es una escena dibujada donde el kiwi hace el trabajo. El sistema hereda la infografía ilustrada de los sitios Apterynet v2 de la propia agencia y la monta sobre los tokens de marca que ya existían: la familia turquesa, Montserrat con Playfair Display, las manuscritas Patrick Hand y Amatic SC, y las 49 ilustraciones del kiwi. La dirección la fijó el dueño de la marca; no salió de un sorteo de estilos.

La página alterna blanco con bandas a todo el ancho en un color profundo y trama de chevrones tono sobre tono. Entre dos secciones va una etiqueta cosida, girada un par de grados, montada justo sobre la costura. Los pasos se cuentan con números grandes en círculos de tamaño desigual, las notas se escriben a mano y las flechas son punteadas y curvas. La costura punteada (2px dashed) es el hilo que une todo: el pespunte de la etiqueta, el borde bajo la cabecera, el subrayado del menú, los renglones de las preguntas, la contrahuella entre paquetes, el filete entre citas.

El movimiento es de papel recortado: cada capa de una escena se desplaza a su propia profundidad con el scroll y, en escritorio, con el ratón. Nada depende de la animación para verse: no hay portada de entrada, el héroe está completo desde el primer cuadro, y con `prefers-reduced-motion` la página queda completa y quieta.

**Key Characteristics:**
- Bandas de color profundo con trama de chevrones, alternadas con blanco.
- Etiquetas cosidas giradas ±2°, sobre la costura entre secciones, cada una con un dato propio.
- Números en Playfair itálica dentro de círculos de tamaños distintos entre hermanos.
- Rótulos en Amatic SC y notas en Patrick Hand; titulares en Playfair; lectura en Montserrat.
- Escenas de kiwis por capas con parallax de scroll y de puntero.
- Un color profundo por servicio, que tiñe todas las piezas de su página.
- Costura punteada como separador universal en lugar de líneas sólidas o barras.

## Colors

Una familia turquesa de marca para todo el sitio y cuatro colores profundos más, uno por servicio; todos oscuros lo bastante para llevar texto blanco.

### Primary
- **Turquesa profundo** (`turquesa-profundo`): el color de trabajo. Fondo de bandas, etiquetas, números, botón principal, enlaces y texto de acento. Es el valor por defecto de `--svc` y el color del servicio Diseño web. Es el único turquesa que lleva texto blanco encima.
- **Turquesa de marca** (`turquesa-marca`): el color identitario, solo decorativo. Borde del botón fantasma, flechas punteadas sobre blanco, borde de foco de los campos. Nunca fondo de texto blanco ni color de texto de lectura.
- **Tinta del taller** (`tinta-taller`): un tono más oscuro que la banda. Fondo del pie de página (para que no se funda con una banda vecina) y, como `--svc-ink`, fondo del botón principal al pasar y al pulsar, y color de su contorno de foco.
- **Tinte del taller** (`tinte-taller`): fondo de la banda clara, del renglón abierto en preguntas y del hover de un botón blanco sobre banda.
- **Brillo del taller** (`brillo-taller`): acento de texto sobre banda oscura: la palabra en itálica del titular, el enlace actual del menú móvil, los títulos manuscritos del pie, la comilla grande de la cita destacada (al 35%).

### Secondary
Un color profundo por servicio. Cada uno llega como cuatro variables que las piezas leen sin saber qué servicio es: `--svc` (base), `--svc-soft` (tinte), `--svc-ink` (tinta), `--svc-glow` (brillo). Se activa con `data-svc` en un contenedor.

- **Azul SEO** (`svc-seo` y su familia): `data-svc="seo"`.
- **Ladrillo tienda** (`svc-tienda-online` y su familia): `data-svc="tienda-online"`.
- **Frambuesa anuncios** (`svc-anuncios` y su familia): `data-svc="anuncios"`.
- **Índigo automatización** (`svc-automatizacion` y su familia): `data-svc="automatizacion"`.
- Diseño web (`data-svc="diseno-web"`) usa la familia turquesa de Primary.

### Neutral
- **Blanco** (`blanco`): fondo de página y de la mitad de las secciones; texto sobre banda.
- **Texto** (`texto`): titulares y lectura sobre blanco.
- **Texto apagado** (`texto-apagado`): bajadas, descripciones, metadatos y placeholders.
- **Borde** (`borde`) y **Borde suave** (`borde-suave`): filete bajo la cabecera, contorno de campos, separadores de listas.
- **Fondo suave** (`fondo-suave`): fondo de filas de la comparativa y de bloques de código del blog.
- **Error** (`error`) y **Éxito texto** (`exito-texto`): solo en formularios (borde y mensaje de error, confirmación).

### Named Rules
**La Regla del Color de Servicio.** Las piezas del taller nunca llevan un color fijo: leen `--svc`, `--svc-soft`, `--svc-ink` y `--svc-glow`. Para cambiar de color se pone `data-svc` en el contenedor; no se reescribe la pieza.

**La Regla del Blanco sobre Profundo.** Texto blanco solo sobre `--svc` o `--svc-ink`. Nunca sobre el turquesa de marca, que no alcanza contraste AA.

**La Regla de la Trama.** Toda región de color lleva la trama de chevrones (56×44 px): blanca al 7% sobre color profundo (`--trama-clara`), verde muy oscuro al 5% sobre tinte (`--trama-oscura`). Un plano de color liso no es una banda.

## Typography

**Display Font:** Playfair Display (con Georgia, serif), pesos 400 y 700
**Body Font:** Montserrat (con system-ui, sans-serif), pesos 400 a 800
**Label/Mono Font:** Amatic SC 700 para rótulos y Patrick Hand 400 para notas y etiquetas; todas servidas en WOFF2 local con `font-display: swap`, recortadas al juego de caracteres latino y español

**Character:** Playfair da la voz de oficio con historia; Montserrat explica con claridad; las dos manuscritas son la mano del kiwi que anota sobre el plano. Cada una tiene un trabajo y no se pisan.

### Hierarchy
- **Display** (`.rs-display`, 700, 68px / 52px ≤1024 / 38px ≤767, 1.02, `text-wrap: balance`): un solo titular por página, el del héroe. La palabra en `<em>` va en itálica y en el color del servicio (o en el brillo, sobre banda).
- **Headline** (`.rs-h1`, 700, 52 / 42 / 34px, 1.06): titular de página interior.
- **Title** (`.rs-h2`, 700, 36 / 32 / 28px, 1.2): titular de sección.
- **Subtitle** (`.rs-h3`, Montserrat 600, 24px, 1.2): encabezado dentro de una sección.
- **Body** (Montserrat 400, 16px, 1.6): lectura. Bajadas de héroe a 18–19px. Medida de 36 a 46ch en bloques de escena y hasta 68ch en respuestas largas.
- **Label** (Montserrat 500, 14px, 0.02em): etiquetas de campos, enlaces del menú, metadatos. Mínimo usado: 12px.
- **Rótulo** (`.rs-hand`, Amatic SC 700, 40px / 33px en móvil, 0.98): título de un paso o de una pieza, enlaces del menú móvil, títulos de columna del pie.
- **Nota** (`.rs-note`, Patrick Hand, 19px / 17px en móvil, 1.25): apuntes junto a una flecha, plazos ("listo en 3 días"), pies de escena.
- **Etiqueta** (`.rs-tag`, Patrick Hand, 27px / 22px en móvil): el texto de la etiqueta cosida, corto y en una sola línea. En pantallas de 400px o menos baja a 20px y puede partirse en dos renglones para no ensanchar la página.
- **Número** (`.rs-num`, Playfair 700 itálica, 0.56 × el diámetro del círculo): cuando el contenido es largo ("50%", un año) baja a 0.33–0.36 × el diámetro.
- **Precio** (Playfair 700, 34–40px, cifras alineadas tabulares): el precio es el titular de su peldaño o de su héroe y nunca se parte en dos renglones (en el peldaño: 34px, 29px hasta 1180, 32px en móvil).
- **Cita** (Playfair, 21px / 19px en móvil, 1.35; una de cada tres en itálica 700 de 25px / 22px; la destacada en itálica 700 de 46 / 38 / 31px, 1.12, hasta 17ch): la voz del cliente. El nombre de quien la dijo va en Patrick Hand de 20–22px.

### Named Rules
**La Regla de la Mano.** Las manuscritas solo rotulan: etiquetas, títulos de paso, notas y apuntes. Nunca párrafos, nunca botones de acción (`.rs-btn`), nunca campos de formulario. Un control menor que es él mismo una etiqueta o un apunte (el "Cerrar" cosido de la vista grande, el "Ver los otros testimonios" subrayado con puntos) sí puede ir a mano, a 19–20px y con 44px de alto.

**La Regla del Titular Único.** Un solo `.rs-display` por página. Todo lo demás baja a `.rs-h1` o `.rs-h2`.

## Layout

El contenedor mide 1200px con 24px de margen lateral (20px hasta 1024, 16px en móvil). Las secciones son bandas a todo el ancho; el contenido vive dentro de `.section-wrapper`, que marca el ritmo vertical: ajustado 56px, base 80px, holgado 120px (en móvil 36, 48 y 64). El ritmo varía a propósito entre secciones vecinas.

La composición es asimétrica y escalonada. Los héroes parten en dos columnas desiguales (1.05fr / 0.95fr): texto a la izquierda, escena a la derecha, que en el Home se apoya en un panel diagonal de color con trama. Las secuencias (proceso, historia, paradas de un servicio) van en zigzag sobre una rejilla de 12 columnas, cada paso en un tramo distinto y a distinta altura, unidas por flechas punteadas. En móvil todo se apila en una columna, los pasos alternan izquierda y derecha, y las flechas punteadas se ocultan, salvo las que se marcan para quedarse (la del héroe).

Los cortes son dos: 1024px (tableta; la navegación pasa a menú a partir de 1023) y 767px (móvil). Espaciado base en múltiplos de 8 (8, 16, 24, 48, 80). Los objetivos táctiles miden al menos 44px.

**La Regla de la Costura.** Una sección que lleva etiqueta en su borde superior se marca con `.rs-seam` y no puede usar `overflow: hidden`; si necesita recortar, usa `overflow-x: clip`. Lo mismo vale para cualquier contenedor de una escena: `hidden` lo convierte en contenedor de scroll y apaga el parallax.

## Elevation & Depth

La profundidad se cuenta por capas, no por sombras. Lo que da volumen es el traslape (el número pisa al kiwi, la etiqueta pisa la costura, el kiwi se sienta sobre el borde de la banda) y el parallax de las escenas. Las sombras son pocas, siempre difusas y teñidas del verde del taller, y solo levantan lo que es un objeto: una etiqueta, la escalera de paquetes, una tarjeta de demo, un dispositivo.

### Shadow Vocabulary
- **Etiqueta** (`box-shadow: 0 10px 18px -12px rgba(8, 59, 54, 0.55)`): la sombra corta bajo una etiqueta cosida.
- **Escalera** (`filter: drop-shadow(0 26px 30px rgba(8, 59, 54, 0.16))`; en móvil `drop-shadow(0 16px 20px rgba(8, 59, 54, 0.14))`): una sola sombra para los tres peldaños juntos, puesta en la rejilla. Los peldaños no llevan sombra propia: la silueta escalonada es la que proyecta.
- **Tarjeta de demo** (`box-shadow: 0 1px 2px rgba(0,0,0,0.04), 0 10px 30px -12px rgba(15,110,99,0.18), 0 0 0 1px rgba(0,0,0,0.06)`; al pasar sube 3px y la sombra se abre a `0 22px 44px -14px rgba(15,110,99,0.28)`).
- **Dispositivo** (`box-shadow: 0 30px 60px -24px rgba(15, 110, 99, 0.35), 0 0 0 1px rgba(0,0,0,0.08)`): la laptop de la escena del héroe.
- **Formulario** (`--shadow-card`: `0 4px 24px rgba(0, 0, 0, 0.08)`) y **CTA fijo** (`--shadow-sticky`: `0 4px 16px rgba(0, 0, 0, 0.15)`).

### La gramática del parallax
Una escena es un `<KiwiScene>` (clase `.rs-scene`) con hijos `.rs-layer`. Cada capa declara su profundidad en `--depth`: 0.2 es fondo, 1.25 es primer plano, 0.4 es el valor por defecto.

- **Con el scroll** (CSS puro, `animation-timeline: view()`, de `entry 0%` a `exit 100%`): la capa recorre de `+depth × drift` a `−depth × drift` en vertical. `--drift` vale 54px en escritorio y 18px en móvil. Anima la propiedad `translate`.
- **Con el puntero** (solo `(hover: hover) and (pointer: fine)`): `KiwiScene` escribe `--mx` y `--my` entre −1 y 1; la capa se mueve `mx × depth × −44px` en horizontal y `my × depth × −28px` en vertical, con transición de 0.7s en la curva de marca. La escena mide su caja al entrar el puntero, no en cada cuadro. Anima `transform`, así que se suma al scroll. Al salir el puntero vuelve a cero.
- **Sin movimiento**: con `prefers-reduced-motion` no hay deriva ni seguimiento; donde el navegador no soporta `animation-timeline` la escena queda estática y completa.

**La Regla de la Capa.** Nunca es capa el elemento LCP (la demo del héroe queda fija) ni un texto de lectura. Las capas son kiwis, etiquetas, notas, dispositivos secundarios y números.

**La Regla de la Curva.** Toda transición de sección o microinteracción usa `--ease-signature` (`cubic-bezier(0.22, 1, 0.36, 1)`); los cambios de estado simples (color, borde) usan `ease-in-out` a 0.2s. Duraciones: 0.2s rápida, 0.3s normal, 0.4s lenta. Ninguna animación rebasa su valor final: no existe token de rebote, y la palomita y la confirmación de un formulario crecen hasta 1 sin pasarse.

## Shapes

Tres formas conviven y cada una significa algo. El rectángulo de esquina viva es tela o madera: girado, es etiqueta o el logo del pie (radio 0, rotación −2° o +2°); derecho y pegado a sus vecinos, es peldaño de la escalera de paquetes (radio 0, con una huella de 8px en `--svc` arriba). El círculo es cuenta: números y nudos de una línea de tiempo. La esquina suave es objeto de interfaz: botones y campos (4px), tarjeta de formulario (8px), tarjeta de demo (10px), paneles y dispositivos (12–14px), CTA fijo en píldora (28px).

La línea del sistema es la costura: `2px dashed`, en blanco al 85% dentro de una etiqueta (a 5px del borde), o en el color del servicio mezclado al 34–38% sobre blanco. Las flechas comparten el gesto: trazo de 2.5px con extremos redondos y guion `2 9`, punta sólida. Los cortes de color son rectos o en diagonal (`clip-path`), nunca en onda.

## Components

### Banda con trama (`.rs-band`, `.rs-band--soft`)
Sección a todo el ancho. La oscura lleva fondo `--svc`, trama clara y texto blanco; dentro de ella los titulares pasan a blanco y el `<em>` del display a `--svc-glow`. La clara (`.rs-band.rs-band--soft`) lleva `--svc-soft`, trama oscura y texto normal. El menú móvil y el pie de página son bandas.

### Etiqueta cosida (`.rs-tag`)
Bloque de color con pespunte punteado interior, girado −2°. Dice un dato que el titular no dice ("Desde $6,000 MXN", "4 pasos, todo por WhatsApp", "50% y 50%") o es el titular mismo.

**La Regla de la Etiqueta con Dato.** Una etiqueta cosida solo existe si trae su propio dato (un precio, un plazo, una cuenta, una fecha) o si es el titular real de la sección. Una etiqueta que solo repite el nombre de la sección se quita.
- **Variantes:** `.rs-tag--claro` (blanca con texto y pespunte en `--svc`, para ir sobre banda oscura), `.rs-tag--derecha` (gira +2°), `.rs-tag--recto` (sin giro).
- **En la costura:** la sección lleva `.rs-seam` y la etiqueta `.rs-tag--seam` como primer hijo; queda centrada en vertical sobre el borde superior, alineada al margen izquierdo del contenedor. `.rs-tag--fin` la manda a la derecha.
- **Como titular:** cuando la sección no tiene otro encabezado, la etiqueta es el `<h2>` (sin `aria-hidden`, con `margin: 0`) y da nombre a la sección.
- **Accesibilidad:** sobre la costura y junto a un titular es un apunte visual (`aria-hidden="true"`); el nombre de la sección lo da su titular.
- **Pantallas angostas:** hasta 400px baja a 20px, se limita al ancho de la pantalla menos 32px y puede partirse en dos renglones.

### Número grande (`.rs-num`)
Círculo en `--svc` con cifra en Playfair itálica blanca. El diámetro se fija por instancia con `--size` (88px por defecto; el sitio usa de 48 a 128). Entre hermanos los tamaños son distintos a propósito. `.rs-num--claro` lo invierte para ir sobre banda oscura. En móvil los de una secuencia se igualan hacia 64–72px.

### Rótulos (`.rs-hand`, `.rs-note`)
`.rs-hand` titula un paso o una pieza; `.rs-note` anota. Suelen ir con una flecha punteada que señala aquello de lo que hablan.

### Flecha punteada (`<DashArrow>`, `.rs-arrow`)
SVG con cuatro trazos: `baja`, `sube` (140×84) y `gancho`, `ganchoInv` (56×84, para apilar en móvil). Toma el color de `color` en CSS: `--svc` por defecto, blanco sobre banda, turquesa de marca entre pasos sobre blanco. Hasta 767px toda flecha se oculta, salvo la que lleva `.rs-arrow--siempre`.

### Escena por capas (`<KiwiScene>`, `.rs-scene`, `.rs-layer`)
El componente firma. Un contenedor con proporción fija (5/4 en el héroe del Home, 4/3 en móvil) y capas en posición absoluta, cada una con su `--depth`. Composición habitual: un objeto fijo (demo en laptop), un kiwi encima, una etiqueta girada, una nota con flecha. Comportamiento en "La gramática del parallax".

### Buttons (`.rs-btn`)
- **Shape:** esquina suave (4px), alto 48px, Montserrat 600 de 16px, una sola línea.
- **Primary** (`.rs-btn--primary`): fondo turquesa profundo, texto blanco. Al pasar el fondo oscurece a `--svc-ink` y se eleva 1px con sombra turquesa (`0 4px 12px rgba(32,180,177,0.15)`); al pulsar conserva `--svc-ink`, baja 1px y escala a 0.99. El foco es un contorno de 2px en `--svc-ink` a 3px. Todos los estados mantienen contraste AA con el texto blanco.
- **Ghost** (`.rs-btn--ghost`): transparente, texto turquesa profundo, borde de 1.5px en turquesa de marca; al pasar, un tinte del 5%; foco con el mismo contorno en `--svc-ink`.
- **Sobre banda:** principal blanco con texto `--svc` (hover: fondo `--svc-soft`, texto `--svc-ink`); secundario transparente con texto blanco y borde blanco al 85% (hover: blanco al 14%).
- **Tamaños:** `.rs-btn--sm` (36px), `.rs-btn--lg` (56px, texto 18px), `.rs-btn--full` (ancho completo en móvil).
- **Imán:** los dos botones del héroe van envueltos en `<Magnetic>` y se acercan al cursor (fuerza 0.25, solo puntero fino).
- **CTA fijo móvil** (`.btn-sticky`): píldora de 56px anclada abajo, aparece al hacer scroll, oscurece a `--svc-ink` al pasar y se oculta desde 1024px.

### Escalera de paquetes (`PackagesGrid` + `ServiceCard`)
Los tres paquetes son una sola pieza, no tres tarjetas: cada uno incluye al anterior, así que suben como peldaños de izquierda a derecha.
- **Forma:** rejilla de tres columnas iguales sin separación. Los peldaños comparten la base y arrancan a distinta altura (el primero 112px más abajo, el segundo 56px, el tercero arriba; 72 y 36px hasta 1024). Radio 0, fondo blanco, relleno 30px 28px 28px.
- **Huella y contrahuella:** cada peldaño lleva arriba una huella de 8px en `--svc`; entre un peldaño y el siguiente, una costura vertical de 2px punteada en el color de borde.
- **Kiwi:** de 92px, parado sobre la huella a 24px del borde izquierdo. Da un saltito al pasar el cursor por su peldaño y asiente cuando el precio termina de contar.
- **Orden interno:** nombre (Montserrat 600 de 18px), precio en Playfair en `--svc` en una sola línea, plazo en nota manuscrita ("listo en 3 días hábiles"), descripción, lista con palomita de `lucide-react` tras una costura punteada, botón principal a todo el ancho. En los peldaños 2 y 3 el primer renglón ("Todo del paquete…") va en 600: es la suma.
- **Sombra:** una sola, compartida (ver Escalera en Shadow Vocabulary). Sin inclinación, sin barrido de luz, sin elevación al pasar.
- **Móvil:** una columna con 96px entre peldaños para que quepa el kiwi (78px, a la derecha); cada peldaño se mete un poco menos que el anterior (margen derecho 44, 22 y 0px) y la contrahuella desaparece.
- **Entrada:** no usa `.reveal`. El precio publicado se ve siempre; solo cuenta hacia arriba la cifra la primera vez que entra en pantalla.

### Citas de clientes (`TestimonialsSection`)
Sobre banda oscura y sin tarjetas. Una cita destacada a tamaño de titular con una comilla grande en `--svc-glow` al 35%; debajo, el resto en dos columnas (`columns: 2`, 48px de separación; una en móvil), cada cita separada de la anterior por una costura de 2px en blanco al 38%. Una de cada tres sube de voz (itálica 700) para que la lista no sea pareja. Al pie de cada cita: kiwi de 44px (64px en la destacada), nombre en Patrick Hand, negocio y giro. A la izquierda queda fija la introducción con el titular de la sección. En móvil se muestran la destacada y tres citas; el resto se despliega con un botón manuscrito (`aria-expanded`) que dice cuántas faltan.

### Vista grande de demo (`DemoVer`)
Un `<dialog>` nativo que se abre con un botón transparente tendido sobre la captura de la tarjeta (cursor de lupa, etiqueta accesible con el nombre de la demo). La caja es de la familia del peldaño: blanca, radio 0, huella de 8px en `--svc`, hasta 1040px de ancho, sobre un fondo verde muy oscuro al 72%. Dentro: nombre en Playfair 700 de 30px (24px en móvil) y giro en nota; botón "Cerrar" cosido (borde de 2px punteado en `--svc`, Patrick Hand de 19px, 44px de alto, tinte al pasar); las dos capturas, escritorio y celular (1fr / 0.24fr, apiladas en móvil), sobre suelo `--svc-soft` con trama y sombra corta (`0 14px 26px -16px rgba(8, 59, 54, 0.5)`); descripción hasta 68ch; renglones separados por costura; botón principal.

### Banda de contacto (`ContactSection`)
Cierre del Home sobre banda oscura con trama. A la izquierda el titular y WhatsApp como botón blanco grande (texto `--svc`, tinte al pasar); a la derecha la tarjeta de formulario, con el kiwi cartero de 150px (108px en móvil) parado sobre su borde superior.

### Cards / Containers
- **Tarjeta de demo** (`DemoCard`): blanca, radio 10px, sombra Tarjeta de demo. Arriba la captura de escritorio (16:10) sobre fondo `--svc-soft` con trama; con puntero fino, al pasar asoma la captura de celular en la esquina. Cuando la caja de la captura mide menos de 280px de ancho (consulta de contenedor) se oculta la de escritorio y se muestra entera la de celular, centrada sobre el fondo teñido. Debajo: nombre en Montserrat 600 de 20px, giro en Patrick Hand de 18px, renglones separados por costura fina y un enlace con cheurón.
- **Tarjeta de formulario** (`.form-card`): blanca, radio 8px, borde suave, relleno 40px (24px en móvil); por debajo de 480px pierde radio, sombra y bordes laterales.

### Inputs / Fields (`.input-field`, `.input-label`)
- **Style:** alto 48px, borde de 1px, radio 4px, texto de 16px (evita el zoom en iOS). Etiqueta arriba en Montserrat 500 de 14px; el asterisco de obligatorio va en rojo de error.
- **Focus:** borde en turquesa de marca más halo de 3px al 10%.
- **Error:** borde rojo, halo rojo al 10%, sacudida breve de 0.35s y mensaje debajo en 14px.

### Navigation
- **Cabecera:** blanca y opaca, fija arriba, 72px de alto (64px en móvil), con filete inferior y una costura punteada en `--svc` al 34% justo encima. Se esconde al bajar y vuelve al subir.
- **Enlaces:** ocho, el último "Contacto" hacia el formulario del Home. Montserrat 500 de 14px, área de 44px. Al pasar, y de forma permanente en la página actual, cambian a `--svc` y se dibuja de izquierda a derecha un subrayado cosido.
- **Menú móvil** (hasta 1023px): una banda con trama a pantalla completa; enlaces en rótulo manuscrito de 36px separados por costura blanca; botones blancos al pie y un kiwi con su rastro de huellas.
- **Pie:** banda en tinta del taller con costura superior, logo dentro de una etiqueta cosida blanca, títulos de columna en rótulo con color brillo, enlaces con subrayado punteado al pasar.

### Lista cosida de preguntas (`FaqList`)
Renglones `<details>` separados por costura punteada, sin tarjetas. Pregunta en Montserrat 600 de 17px con alto mínimo de 64px; el signo de más gira 45° al abrir. El renglón abierto se tiñe completo con `--svc-soft`.

### Aparición al hacer scroll (`.reveal`)
El contenido es visible sin JavaScript; el estado oculto solo existe dentro de `@media (scripting: enabled)`. Variantes: subida de 24px, `--left`, `--right`, `--scale`, y `--wipe` (el bloque se descubre de izquierda a derecha en 0.7s). Retardos de 0.1s a 0.6s. Se usa en titulares, bajadas y bloques de lectura; no en el héroe ni en la escalera de paquetes. Entre páginas hay una transición de vista corta (salida 0.22s, entrada 0.3s). Un grano fijo al 3.2% cubre todo el sitio.

### Superficies del navegador
Selección, cursor de texto, barra de scroll y `accent-color` en turquesa profundo. Foco visible: contorno de 2px en `--svc` con 3px de separación (blanco dentro de una banda). Enlaces en texto corrido con subrayado de 1.5px a 3px de la línea base. La barra de avance de lectura (`ScrollKiwi`) es una línea lisa de 3px en turquesa profundo, sin degradado ni resplandor; un kiwi de 26px camina sobre ella solo desde 768px.

## Do's and Don'ts

### Do:
- **Haz** que cada página abra con una escena del kiwi haciendo el trabajo de esa página, armada con `<KiwiScene>` y capas `.rs-layer` de profundidades distintas (0.2 a 1.25).
- **Haz** que toda pieza lea `--svc`, `--svc-soft`, `--svc-ink` y `--svc-glow`, y cambia el color con `data-svc` en el contenedor.
- **Haz** que la etiqueta cosida vaya sobre la costura entre dos secciones (`.rs-seam` + `.rs-tag--seam`) y que diga un dato propio (precio, plazo, cuenta, fecha) con `aria-hidden="true"`, o que sea el `<h2>` real de la sección.
- **Haz** que lo que se acumula se vea acumulado: los paquetes son peldaños pegados de una escalera con una sola sombra, no tarjetas sueltas.
- **Haz** que el héroe esté completo desde el primer cuadro, sin portada ni animación de entrada.
- **Haz** desiguales los números hermanos (`--size` distinto en cada `.rs-num`) y escalona las secuencias en zigzag.
- **Haz** las separaciones con costura punteada de 2px en el color del servicio.
- **Haz** que el precio y el plazo sean lo más grande de su peldaño o de su héroe, con el precio en una sola línea.
- **Haz** que el contenido se vea sin animación y sin JavaScript; la página con `prefers-reduced-motion` queda completa y estática.
- **Haz** los objetivos táctiles de 44px o más y conserva el contraste AA: texto blanco solo sobre `--svc` o `--svc-ink`.
- **Haz** los iconos con kiwis o con `lucide-react` a un solo grosor.
- **Haz** los estilos nuevos en el módulo CSS de la página; las piezas globales viven en `taller.css` y no se duplican.

### Don't:
- **No** pongas una etiqueta en mayúsculas ni un antetítulo encima de un titular. La etiqueta cosida va en la costura, no sobre el h2.
- **No** pongas una etiqueta cosida que solo repita el nombre de la sección. Si no trae un dato ni es el titular, sobra.
- **No** armes una página con tres tarjetas iguales en fila ni con encabezados centrados en serie. Alterna anchos, escalona o conviértelo en lista o escena.
- **No** metas los testimonios en tarjetas: son citas tipográficas separadas por costura.
- **No** uses emojis ni glifos (✓ → ★) como iconos.
- **No** pongas una barra de color sólido en un solo lado de una caja redondeada. Usa borde completo, tinte o la etiqueta cosida. (El hilo punteado de una línea de tiempo no es una barra: es costura. La huella de 8px de un peldaño tampoco: va sobre una caja de esquina viva y es el escalón mismo.)
- **No** pongas texto blanco sobre el turquesa de marca ni lo uses como color de texto.
- **No** uses texto degradado, vidrio o desenfoque decorativo, sombras duras sin desenfoque ni curvas de rebote o animaciones que rebasen su valor final.
- **No** tapes el héroe con una portada de entrada ni lo hagas esperar a una animación.
- **No** hagas capa (`.rs-layer`) al elemento LCP ni a un texto de lectura.
- **No** pongas `overflow: hidden` en una sección con etiqueta en la costura o con una escena; usa `overflow-x: clip`.
- **No** escribas párrafos, botones de acción ni campos en las manuscritas.
- **No** uses los kiwis `kiwi-paso-1` a `kiwi-paso-4`: llevan texto viejo incrustado.
- **No** muestres foto ni datos personales del fundador.
