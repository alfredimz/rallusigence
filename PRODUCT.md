# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Dueños de negocios pequeños en México (consultorios, despachos, restaurantes, talleres, tiendas, servicios a domicilio) que necesitan un sitio web o renovar uno viejo. Deciden solos, casi siempre desde el celular y entre ratos de atender su negocio. No son técnicos: quieren saber cuánto cuesta, cuándo lo tienen y si el sitio va a ser suyo. Ya los ha quemado una agencia que tardó meses o una plataforma que cobra mensualidad para siempre.

## Product Purpose

rallusigence.net es el sitio de Rallusigence, agencia que construye sitios web con IA supervisada por especialistas. El sitio existe para que el dueño de un negocio elija un paquete con precio publicado y escriba por WhatsApp o pida la auditoría gratis. Éxito: un contacto calificado (WhatsApp o formulario) que ya sabe el precio y el plazo.

## Positioning

Precio fijo publicado, entrega en días hábiles contados (3, 7 o 12) y propiedad total: dominio, hosting y código quedan en las cuentas del cliente, sin mensualidades. La agencia opera desde 2015 con tres nombres (Kiwinet, Apterynet, Rallusigence) y la misma mascota, el kiwi; esa historia y sus 66 negocios atendidos son lo que una agencia nueva no puede copiar.

## Operating Context

- El contacto es por WhatsApp o chat; no hay citas ni visitas presenciales.
- Pago en dos partes, 50% para arrancar y 50% al entregar, por retiro sin tarjeta.
- El visitante compara contra agencia tradicional, Wix y freelancer.
- Las demos por giro (18) y los casos históricos (12) son el material de prueba.
- Sitio estático (Next.js export) en Firebase Hosting; el deploy lo ejecuta solo Alfredo.

## Capabilities and Constraints

- Tres paquetes: Lanzamiento $6,000 / 3 días, Profesional $12,000 / 7 días, Avanzado $20,000 / 12 días.
- Cinco servicios: diseño web, SEO, tienda online, anuncios en Google y Meta, automatización con IA.
- Fuera de la oferta: redes sociales, diseño gráfico, animación y hospedaje como servicios.
- Solo se publican precios vigentes. La lista de extras no tiene precios actuales: no publicarla hasta que Alfredo dé las cifras.
- Rendimiento: Lighthouse móvil ≥ 80 y LCP < 2.5 s. El héroe no puede depender de animación para ser visible.
- Nunca foto ni datos personales de Alfredo.

## Brand Commitments

- Nombre Rallusigence; mascota kiwi (49 ilustraciones propias en `desarrollo/rallusigence-web/public/assets/kiwis/`).
- Turquesa de marca `#20B4B1` y su familia; Montserrat y Playfair Display; manuscritas ya cargadas (Patrick Hand, Amatic SC).
- Voz: honesta y directa, en español de México, de tú. Dice lo que sí hace y lo que no.
- Decisión de Alfredo (2026-11-20): el sitio debe retomar los recursos de los sitios de Apterynet v2: escenas de kiwis, etiquetas cosidas, bandas con trama, color por servicio, rótulos manuscritos y parallax. No llegar al extremo de Digital Print.
- No debe parecer hecho por IA; se mide con la rúbrica de Awwwards.

## Evidence on Hand

- 19 testimonios con nombre y giro (`lib/content/testimonios.ts`) y 12 casos (`lib/content/casos.ts`); Alfredo autorizó usar los testimonios y casos históricos.
- 18 demos con captura desktop y móvil (`lib/content/demos.ts`).
- Cifras con fuente interna: fundación 2015, 66 negocios, +50 sitios, 18 años con Creativos Espacios.
- Kit de marca de Apterynet (catálogo de servicios, currículum, tríptico) como fuente de contenido.
- No hay capturas "antes" de los sitios de clientes: no fabricar comparativas antes/después.
- La vigencia de los posicionamientos SEO de 2016-2018 no está verificada: presentarlos como trabajo histórico, sin afirmar posiciones actuales.

## Product Principles

1. El precio y el plazo se ven antes de hablar con nadie.
2. Lo que se promete se puede comprobar: demos, casos y testimonios con nombre.
3. El cliente es dueño de todo desde el primer día.
4. Se dice de frente lo que no se hace.
5. El kiwi cuenta la historia; no es adorno.

## Accessibility & Inclusion

WCAG AA en contraste y objetivos táctiles de 44 px. Con `prefers-reduced-motion` la página queda estática y completa.
