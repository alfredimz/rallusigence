# Guía de construcción — "El taller del kiwi"

Rediseño de rallusigence.net (plan: `specs/analysis/plan-rediseno-creativo.md`, producto: `PRODUCT.md`).
El Home ya está hecho con este sistema y es la referencia viva: `components/sections/HeroSection.*`, `ProcessSection.*`, `TestimonialsSection.*`, `ComparativaSection.*`, `PainSection.*`.

## La idea

Cada página es una escena dibujada donde el kiwi hace el trabajo. Se hereda de los sitios Apterynet v2 de la propia agencia. Se rechaza la rejilla de tarjetas iguales con icono, el encabezado centrado y la etiqueta en mayúsculas sobre el título.

## Piezas (todas en `app/design-system/taller.css`, clases globales)

| Pieza | Uso |
|---|---|
| Banda con trama | `<section class="rs-band">` turquesa profundo con chevrones, texto blanco. `rs-band rs-band--soft` para la versión clara. Toma el color de `--svc`. |
| Etiqueta cosida | `<span class="rs-tag" aria-hidden="true">Nombre corto</span>`. Variantes: `rs-tag--claro` (blanca, sobre banda oscura), `rs-tag--derecha` (gira al otro lado), `rs-tag--recto`. Montada en la costura entre dos secciones: la sección lleva `rs-seam` y la etiqueta `rs-tag--seam` como primer hijo (`rs-tag--fin` la manda a la derecha). La sección NO puede tener `overflow: hidden` (usa `overflow-x: clip` si hace falta). |
| Rótulo manuscrito | `rs-hand` (Amatic SC, grande, para títulos de paso o de pieza) y `rs-note` (Patrick Hand, para notas y apuntes). |
| Número grande | `<span class="rs-num" style="--size: 96px">1</span>`. Tamaños desiguales entre hermanos (72 a 124). `rs-num--claro` sobre banda oscura. |
| Escena por capas | `<KiwiScene className=…>` (`components/ui/KiwiScene.tsx`) y dentro, elementos con clase `rs-layer` y `style={{ '--depth': 0.6 }}` (0.2 = fondo, 1.2 = primer plano). Se mueven con el scroll (CSS) y con el ratón en escritorio. Nunca pongas `rs-layer` al elemento LCP ni a texto de lectura. |
| Flecha punteada | `<DashArrow forma="baja|sube|gancho|ganchoInv" />` (`components/ui/DashArrow.tsx`); el color es `color` de CSS. |
| Color por servicio | `data-svc="diseno-web|seo|tienda-online|anuncios|automatizacion"` en un contenedor fija `--svc`, `--svc-soft`, `--svc-ink`, `--svc-glow`. |

Tipografía: Playfair Display (`rs-display`, `rs-h1`, `rs-h2`) para titulares, Montserrat para lectura, manuscritas solo en rótulos y etiquetas.

## Kiwis disponibles (`public/assets/kiwis/kiwi-<nombre>.svg`)

Sin fondo: analista (asoma tras una tablet), atleta, base, bolsas, buho (es un pincel), caja, camarografo, carrito, carrito-dentro, compras, desarrollo (monitor con sitio), director (megáfono y boina), explorador (linterna), goggles, graduado, huellas, idea, lanzamiento (goggles, de perfil), lapiz, lector (libro rojo), lentes, lupa, megafono (megáfono azul), moneda, nube, oferta (etiqueta %), palomitas, perfil, pintor (brocha), relax, smartphone (sobre un avión de papel), sorpresa (sale de una bolsa), tablet, tiendita (tiendita con toldo), traje, vendedor (letrero "YO VENDO"), video (en un monitor), whatsapp.
Con círculo de color propio: cartero, cool, dominios (.com/.net/.mx), entrega, idea-circulo, telefono, tiempo.
No uses `kiwi-paso-1…4`: llevan texto viejo incrustado.

## Reglas duras

1. Sin etiqueta en mayúsculas ni "eyebrow" sobre un título. La etiqueta cosida va en la costura, no encima del h2.
2. Sin emojis ni glifos (✓ → ★ →) como iconos. Iconos: kiwis o `lucide-react` (ya instalado), un solo grosor.
3. Sin cadenas con punto medio ("A · B · C"). Escribe frases o separa en líneas.
4. Sin barra de color en un solo lado de una caja redondeada. Usa borde completo, tinte o la etiqueta cosida.
5. Sin tres tarjetas iguales en fila como estructura de página. Alterna anchos, escalona, o conviértelo en lista o escena.
6. Sin texto degradado, sin vidrio/blur decorativo, sin sombras duras sin desenfoque, sin `ease` de rebote.
7. Texto: sin la muletilla "X, no Y" ni "Sin X, sin Y". Di qué es, con hechos. Español de México, de tú.
8. No inventes cifras, clientes, precios ni posiciones en Google. Solo lo que ya está en `lib/` y en esta guía.
9. Nunca foto ni datos personales de Alfredo. Redes sociales no son un servicio.
10. Contenido visible sin animación: nada de `opacity: 0` que dependa de JS salvo la clase `.reveal` existente.
11. `prefers-reduced-motion`: la página debe quedar completa y estática.
12. Objetivos táctiles ≥ 44 px. Contraste AA (texto blanco solo sobre `--svc`, nunca sobre `--rs-primary` #20B4B1).
13. No toques: `app/globals.css`, `app/design-system/*`, `components/ui/KiwiScene.tsx`, `components/ui/DashArrow.tsx`, `components/sections/*` (Home). Si necesitas un estilo nuevo, va en el módulo CSS de tu página.
14. No añadas dependencias. No cambies rutas, `id` de secciones, metadatos SEO, JSON-LD ni llamadas de analítica.
15. No ejecutes git de escritura, ni build de producción, ni deploy.

## Cómo verificar

- Servidor de desarrollo ya corriendo: `http://localhost:3011`.
- Captura desktop y móvil: desde `clientes/rallusigence/rallusigence/`, `MSYS_NO_PATHCONV=1 node pruebas/shot.mjs /ruta --full` y luego `python pruebas/tiras.py pruebas/shots/<slug>-desktop.png 2100 1050` (y `…-mobile.png 2500 390`); abre las tiras `_t0.jpg…` con Read y míralas. El script avisa de desborde horizontal y errores de consola.
- Tipos y lint, desde `desarrollo/rallusigence-web/`: `npx tsc --noEmit` y `npx eslint <tus archivos>`.
- Mira el resultado en 1440 y en 390 antes de dar nada por bueno; corrige lo que veas y vuelve a capturar una vez.

## Contenido heredado del catálogo de Apterynet (2018), autorizado para usarse

**Diseño web — lo que hay detrás de un sitio (cuatro oficios):**
- Diseño de interfaz: moodboards, guías de estilo, mockups, wireframes. Ventajas: diseño atractivo, información bien construida, transmite la visión de la marca.
- Experiencia de usuario: entrevistas, investigación, mapas de recorrido, arquitectura de la información. Ventajas: genera lealtad, reduce dudas y soporte, hace más fácil comprar.
- Redacción: microcopy, textos de venta, guía de estilo de contenido. Ventajas: invita a la acción, facilita la lectura, refleja el tono de la marca.
- Programación: landings, sitios, correo HTML. Ventajas: fácil mantenimiento, carga rápida, código limpio, fidelidad con el diseño.

**SEO:** experiencia en SEO on-page, off-page y técnico. Ventajas: no pagas por clic, más visitas y autoridad, mejor retorno con el tiempo, ventaja frente a la competencia. Importante (ya está en el sitio): solo funciona sobre un sitio bien programado.
Trabajo histórico de posicionamiento, 2016-2018 (decir que es histórico, sin afirmar posiciones actuales): iBroken con "reparación de iPhone"; Hands Editores con "venta de material didáctico"; SEM con "desazolve de drenajes"; Anuncios JEA con "anuncios y letreros".

**Anuncios:** experiencia en Google Ads y Meta Ads. Ventajas: visibilidad inmediata, llegas a quien ya quiere comprar, configuración flexible. Importante: requiere inversión constante porque las plataformas cobran por clic.

**Procedimiento de la agencia (currículum 2018), seis pasos:** estudiamos e identificamos, diseñamos, probamos, programamos, revisamos, lanzamos.
**Forma de trabajar:** design thinking (validar la mejora del negocio sin perder de vista la experiencia), ágil (entregas cortas y gestión clara), lean (construir solo lo que resuelve una necesidad).
**Historia:** octubre de 2015 como Kiwinet; en 2017 se transforma en Apterynet (Apteryx es el nombre científico del kiwi); 2026, Rallusigence.
