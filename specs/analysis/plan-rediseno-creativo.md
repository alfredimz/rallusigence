# Plan — Rediseño creativo de rallusigence.net

**Fecha:** 2026-11-20 · **Estado (2026-11-21):** fases 0 y 2 a 7 EJECUTADAS en local sobre las 18 rutas; la fase 1 (maquetar antes en Penpot) se sustituyó por construir en código y revisar con capturas, por instrucción de "trabaja todas las fases"; fase 8 (publicación) EJECUTADA el 2026-11-21 con autorización de Alfredo y verificada en producción; Penpot sin regenerar · **Producción:** el deploy requiere autorización explícita de Alfredo.

## Objetivo

Que todo el sitio deje de verse como plantilla de IA, usando el sistema de diseño actual más los recursos creativos de los sitios de Kiwinet y Apterynet, y robustecerlo con contenido del kit de marca de Apterynet.

Metas medibles: Lighthouse móvil ≥ 80 y LCP < 2.5 s · 0 señales en `impeccable detect` · rúbrica Awwwards de 6.5 a ≥ 7.5 · 0 fallos en las 4 matrices de `pruebas/`.

## Decisiones de Alfredo (2026-11-20)

1. **Intensidad:** estilo Apterynet v2 (escenas de kiwis y etiquetas cosidas), no el extremo de Digital Print.
2. **Fuente manuscrita:** las ya cargadas (Patrick Hand / Amatic SC). No se licencia DK.
3. **Testimonios y antes/después de clientes históricos:** permiso concedido.
4. **Nunca** su foto ni sus datos personales.
5. **Precios:** los actuales. La tabla de extras no tiene precios vigentes: confirmar cifras con Alfredo antes de publicarla.
6. **Redes sociales:** siguen fuera de la oferta.

## Qué hacía distintos a los sitios viejos (verificado en código y en pantalla)

Fuentes: `SITIOS/APTERYNETV2/`, `KIWINET/sitios web/Apterynet/`, `SITIOS/DIGITALPRINT/`, `SITIOS/BUNNY/`, `SITIOS/MASCONTADORES/`.

1. Escenas en vez de rejillas: el proceso es una infografía con kiwis y números de distinto tamaño, flechas punteadas y rótulos manuscritos.
2. Títulos como etiquetas cosidas (bloque turquesa con marco punteado), a la izquierda y fuera de la rejilla.
3. Bandas de color a todo el ancho con trama de chevrones, alternadas con blanco.
4. Un color y un kiwi por servicio (v2: `image/border-dashed-<color>.svg` por página).
5. Elementos que se salen de su caja (el icono rompe el borde de la barra).
6. Dos voces tipográficas: manuscrita para rótulos, sans para lectura.
7. Parallax por capas con profundidad (`data-depth` 0.2–1.6) movido por el ratón.

## Piezas nuevas del sistema de diseño

| Pieza | Construcción |
|---|---|
| Etiqueta cosida | Componente con borde punteado; sustituye los eyebrows en mayúsculas |
| Banda con trama | Patrón SVG sutil sobre los turquesas existentes |
| Escena de kiwi | Capas con profundidad; CSS scroll-driven (`animation-timeline`) + ratón solo en `(hover: hover) and (pointer: fine)` |
| Color por servicio | Colores secundarios ya definidos en `app/design-system/tokens.css` |
| Rótulo manuscrito | Patrick Hand / Amatic SC |
| Número grande | Playfair en círculo de color, tamaños desiguales |

No se usa parallax.js (sin mantenimiento desde 2017; sin efecto en iPhone sin permiso de movimiento). El kiwi del hero queda estático por el LCP; las capas que se mueven son secundarias. Con `prefers-reduced-motion` la página queda estática.

## Fases

- **0 · Preparación:** actualizar skill `impeccable` 4.2.2 → 4.10.0 y `motion`; línea base (4 matrices, Lighthouse en producción, `impeccable detect`); rama de git aparte.
- **1 · Dirección de arte en Penpot:** maquetar las 6 piezas; rediseñar Home, una página de servicio y Portafolio (desktop y móvil). **Punto de control: aprobación de Alfredo.**
- **2 · Base en código y arreglos rápidos:** componentes de las piezas y tema por servicio; quitar emojis de `servicios/[slug]/page.tsx:133-141`, el rebote de `KiwiMascot.module.css:19` y los textos "Fuente: …" visibles en `nosotros/page.tsx:100`.
- **3 · Home:** hero como escena; proceso como infografía (kiwis `paso-1…4`, hoy sin usar); comparativa con 4 filas clave; un testimonio destacado; demos en filas grandes.
- **4 · Servicios:** romper la plantilla única (`lib/servicios.ts` + `[slug]/page.tsx`): color, escena y una sección exclusiva por servicio; "Tenemos experiencia en" y 4 ventajas del catálogo de Apterynet.
- **5 · Resto:** Portafolio (antes/después, ~9 testimonios faltantes), Nosotros (historia de las tres marcas como escena; sin foto), Cómo funciona (6 pasos y metodología), Paquetes (extras con precio).
- **6 · Texto:** reescribir las frases "X, no Y" y "Sin X, sin Y" (≈15 lugares) y corregir erratas heredadas.
- **7 · Pruebas por entrega:** visual 18 páginas × 390/768/1440 contra Penpot; responsive 14 anchos; interacción desktop y móvil (subir a 44 px los 17 objetivos táctiles en WARN); animación con filmstrips y reduced-motion; Lighthouse; `impeccable detect`; `/prueba-de-uso`; rúbrica Awwwards.
- **8 · Publicación en 3 entregas** (Home; Servicios; resto), cada una con autorización, commit y medición en producción.

## Fuera de alcance

Redes sociales (SMO), diseño gráfico, animación y hospedaje como servicios; precios de 2018; lámina "Impacto y viabilidad" (dato de cliente); cotización de Creativos Espacios con nombres o montos; teléfonos, correos y dominios de Kiwinet/Apterynet; foto o datos de Alfredo.

## Pendientes de verificar

- Vigencia de los resultados SEO históricos (iBroken, Hands, SEM, JEA) antes de citarlos.
- Lighthouse en producción (no se mide desde el 2026-11-09).
- "El Blog del Front End": no hay código ni referencias; solo el logo.
