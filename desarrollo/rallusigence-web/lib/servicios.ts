// Catálogo de servicios de Rallusigence.
// Contenido heredado del método APTERYNET (2016-2024). Cada servicio fija su
// color (slug), su escena de kiwis, el orden de sus bloques (`orden`) y una
// sección que solo él tiene (`pieza`).

// Bloques que se pueden ordenar distinto en cada página de servicio.
export type Bloque = 'queEs' | 'incluye' | 'ventajas' | 'pieza' | 'importante' | 'faq'

// Kiwi secundario de la escena del héroe. x, y y w son porcentajes de la escena;
// depth es la profundidad de la capa (0.2 = fondo, 1.2 = primer plano).
export interface CapaEscena {
  kiwi: string
  x: number
  y: number
  w: number
  depth: number
}

// La sección que solo tiene ese servicio. `etiqueta` va en la etiqueta cosida de la costura:
// lleva un dato del contenido (una cuenta, un periodo, una plataforma), no el nombre de la sección.
export type Pieza =
  | {
      tipo: 'oficios'
      etiqueta: string
      titulo: string
      intro: string
      oficios: { nombre: string; kiwi: string; hace: string; ventajas: string }[]
    }
  | {
      tipo: 'historial'
      etiqueta: string
      titulo: string
      intro: string
      aviso: string
      trabajos: { cliente: string; busqueda: string }[]
      clasesTitulo: string
      clases: { nombre: string; texto: string }[]
    }
  | {
      tipo: 'ruta'
      etiqueta: string
      titulo: string
      intro: string
      paradas: { rotulo: string; texto: string; kiwi: string }[]
    }
  | {
      tipo: 'escaparates'
      etiqueta: string
      titulo: string
      intro: string
      buscador: { rotulo: string; busqueda: string; texto: string }
      red: { rotulo: string; texto: string; kiwi: string }
      nota: string
    }
  | {
      tipo: 'cadena'
      etiqueta: string
      titulo: string
      intro: string
      eslabones: { rotulo: string; texto: string }[]
      nota: string
    }

export interface Servicio {
  slug: string
  nombre: string
  corto: string
  kiwi: string
  escena: CapaEscena[]
  sello: string
  kiwiResultados: string
  orden: Bloque[]
  pieza: Pieza
  cierre: { titulo: string; kiwi: string }
  titulo: string
  bajada: string
  precio: string
  precioNota: string
  queEs: string[]
  incluye: string[]
  ventajas: { costos: string; tiempo: string; resultados: string }
  importante: string
  faq: { q: string; a: string }[]
  ctaMsg: string
}

export const SERVICIOS: Servicio[] = [
  {
    slug: 'diseno-web',
    nombre: 'Diseño web',
    kiwi: '/assets/kiwis/kiwi-pintor.svg',
    corto: 'Diseño web',
    escena: [
      { kiwi: '/assets/kiwis/kiwi-desarrollo.svg', x: 0, y: 4, w: 27, depth: 0.3 },
      { kiwi: '/assets/kiwis/kiwi-idea.svg', x: 74, y: 0, w: 24, depth: 0.9 },
      { kiwi: '/assets/kiwis/kiwi-smartphone.svg', x: 0, y: 40, w: 19, depth: 1.2 },
    ],
    sello: 'Desde 3 días hábiles',
    kiwiResultados: '/assets/kiwis/kiwi-lanzamiento.svg',
    orden: ['queEs', 'pieza', 'incluye', 'ventajas', 'importante', 'faq'],
    pieza: {
      tipo: 'oficios',
      etiqueta: '4 oficios en un paquete',
      titulo: 'Lo que hay detrás de tu sitio',
      intro: 'Un sitio que funciona junta cuatro oficios. Los cuatro entran en tu paquete.',
      oficios: [
        {
          nombre: 'Interfaz',
          kiwi: '/assets/kiwis/kiwi-buho.svg',
          hace: 'Moodboards, guías de estilo, wireframes y mockups antes de programar.',
          ventajas: 'Diseño atractivo, información bien construida y la visión de tu marca a la vista.',
        },
        {
          nombre: 'Experiencia',
          kiwi: '/assets/kiwis/kiwi-lupa.svg',
          hace: 'Entrevistas, investigación, mapas de recorrido y arquitectura de la información.',
          ventajas: 'Genera lealtad, reduce dudas y soporte, y hace más fácil comprar.',
        },
        {
          nombre: 'Redacción',
          kiwi: '/assets/kiwis/kiwi-lapiz.svg',
          hace: 'Textos de venta, microcopy y una guía de estilo para tu contenido.',
          ventajas: 'Invita a la acción, facilita la lectura y refleja el tono de tu marca.',
        },
        {
          nombre: 'Programación',
          kiwi: '/assets/kiwis/kiwi-desarrollo.svg',
          hace: 'Landings, sitios completos y correo en HTML.',
          ventajas: 'Fácil de mantener, carga rápida, código limpio y fiel al diseño.',
        },
      ],
    },
    cierre: { titulo: '¿Empezamos tu sitio?', kiwi: '/assets/kiwis/kiwi-whatsapp.svg' },
    titulo: 'Tu sitio web profesional en 3 días',
    bajada: 'Diseñado con IA y revisado por especialistas. Precio fijo, código tuyo, cero mensualidades.',
    precio: 'Desde $6,000 MXN',
    precioNota: 'pago único, tres paquetes con precio cerrado',
    queEs: [
      'Construimos tu sitio completo: diseño, textos, formularios, optimización para Google y para celular. Tú nos cuentas de tu negocio y nosotros hacemos el resto.',
      'A diferencia de una agencia tradicional (que cobra $15,000–$60,000 MXN y tarda de 15 a 30 días o más), trabajamos con IA supervisada por especialistas: mismo nivel profesional, fracción del precio y del tiempo.',
      'Y lo más importante: el sitio queda en tus cuentas. Hosting, dominio y código fuente son tuyos desde el día uno. Si mañana no quieres saber de nosotros, tu sitio sigue siendo tuyo.'
    ],
    incluye: [
      'Diseño profesional mobile-first',
      'Textos de venta escritos para tu negocio',
      'Formulario de contacto funcional',
      'Optimización de velocidad (fuentes, imágenes, código)',
      'SEO básico: títulos, descripciones, sitemap, datos estructurados',
      'Google Analytics configurado',
      'Dominio y hosting en tus propias cuentas',
      'Código fuente completo, tuyo para siempre',
      'Certificado de seguridad SSL',
      'Entrega documentada: sabes usar lo que recibes'
    ],
    ventajas: {
      costos: 'Precio fijo publicado: $6,000, $12,000 o $20,000 según el paquete. El precio que ves es el que pagas.',
      tiempo: 'De 3 a 12 días hábiles según el paquete, contados desde que tenemos tu información completa.',
      resultados: 'Un sitio que carga rápido, aparece en Google y convierte visitas en mensajes de WhatsApp.'
    },
    importante: 'Los 3 días corren desde que nos entregas tu información completa (textos base, fotos, datos de contacto). Si no la tienes lista, te ayudamos a armarla y el reloj empieza cuando está completa.',
    faq: [
      { q: '¿Qué necesito para empezar?', a: 'Contarnos qué hace tu negocio, a quién le vendes y cómo quieres que te contacten. Fotos y logo si los tienes; si no, te orientamos con opciones.' },
      { q: '¿El sitio es mío de verdad?', a: 'Sí. Hosting y dominio se registran en tus cuentas y recibes el código fuente completo. No dependes de nosotros para nada después de la entrega.' },
      { q: '¿Cobran mensualidad?', a: 'No. Pagas una vez por la construcción. El hosting que usamos (Firebase) tiene capa gratuita que alcanza para la mayoría de los negocios, y el dominio (~$250 MXN/año) lo pagas directo al proveedor.' },
      { q: '¿Y si quiero cambios después?', a: 'Incluimos 2 rondas de cambios antes de entregar y cambios menores sin costo los primeros 15 días. Después cotizamos por bloque de cambios, o te enseñamos a hacerlos tú: el código es tuyo.' }
    ],
    ctaMsg: 'Hola Rallusigence, quiero mi sitio web. ¿Cómo empezamos?'
  },
  {
    slug: 'seo',
    nombre: 'Posicionamiento en Google (SEO)',
    kiwi: '/assets/kiwis/kiwi-lupa.svg',
    corto: 'SEO',
    escena: [
      { kiwi: '/assets/kiwis/kiwi-explorador.svg', x: 0, y: 0, w: 28, depth: 0.35 },
      { kiwi: '/assets/kiwis/kiwi-lector.svg', x: 70, y: 6, w: 28, depth: 1.1 },
    ],
    sello: 'Método desde 2016',
    kiwiResultados: '/assets/kiwis/kiwi-megafono.svg',
    orden: ['queEs', 'ventajas', 'importante', 'pieza', 'incluye', 'faq'],
    pieza: {
      tipo: 'historial',
      etiqueta: '2016 a 2018',
      titulo: 'Búsquedas que trabajamos entre 2016 y 2018',
      intro: 'Cuatro negocios y la búsqueda para la que se optimizó el sitio de cada uno, en la etapa en que la agencia se llamaba Kiwinet y después Apterynet.',
      aviso: 'Es trabajo histórico. No afirmamos qué posición tienen hoy en Google.',
      trabajos: [
        { cliente: 'iBroken', busqueda: 'reparación de iPhone' },
        { cliente: 'Hands Editores', busqueda: 'venta de material didáctico' },
        { cliente: 'SEM', busqueda: 'desazolve de drenajes' },
        { cliente: 'Anuncios JEA', busqueda: 'anuncios y letreros' },
      ],
      clasesTitulo: 'Las tres clases de SEO que hacemos',
      clases: [
        { nombre: 'En la página', texto: 'SEO on-page: títulos, descripciones, textos y datos estructurados de cada página de tu sitio.' },
        { nombre: 'Fuera de la página', texto: 'SEO off-page: tu ficha de Google Business Profile, las reseñas y la autoridad que tu sitio gana fuera de él.' },
        { nombre: 'Técnico', texto: 'Velocidad, sitemap, robots.txt y Search Console. Solo funciona sobre un sitio bien programado.' },
      ],
    },
    cierre: { titulo: '¿Vemos cómo te buscan en Google?', kiwi: '/assets/kiwis/kiwi-telefono.svg' },
    titulo: 'Que te encuentren en Google cuando te buscan',
    bajada: 'SEO técnico + contenido con método probado desde 2016. La publicidad más duradera y barata que existe.',
    precio: 'Desde $2,500 MXN/mes',
    precioNota: 'incluye estudio de palabras clave y contenido mensual',
    queEs: [
      'Cuando alguien busca "dentista en Pachuca" o "renta de maquinaria CDMX", Google decide a quién mostrar. El SEO es el proceso para que ese resultado seas tú, y ahí no pagas por cada clic.',
      'Usamos el método que hemos aplicado desde 2016: estudio de palabras clave transaccionales (las que escribe quien ya quiere comprar), optimización técnica completa de tu sitio, y contenido mensual que responde lo que tu cliente pregunta.',
      'Hoy además optimizamos para los buscadores con IA (ChatGPT, Perplexity, AI Overviews de Google), donde tus clientes ya están preguntando por servicios como el tuyo.'
    ],
    incluye: [
      'Estudio de palabras clave de tu negocio y tu zona',
      'Análisis de tu competencia real en Google',
      'Optimización técnica: velocidad, meta etiquetas, canonicals',
      'Datos estructurados (JSON-LD) para resultados enriquecidos',
      'Sitemap, robots.txt y Search Console configurados',
      'Contenido mensual optimizado (artículos que responden búsquedas reales)',
      'Optimización de Google Business Profile (mapa y reseñas)',
      'Optimización para buscadores con IA (AEO)',
      'Reporte mensual: posiciones, tráfico y qué sigue'
    ],
    ventajas: {
      costos: 'Una fracción de lo que cuesta la publicidad pagada, y el efecto se acumula: lo que posicionas hoy sigue trabajando en un año.',
      tiempo: 'Primeros movimientos en 4-8 semanas; resultados sólidos en 3-6 meses. Cada mes de trabajo suma al anterior.',
      resultados: 'Aparecer en las búsquedas de quien está por comprar. Medimos posiciones en Google y contactos recibidos.'
    },
    importante: 'El SEO da resultados en meses. Quien te "garantice el primer lugar en Google" te está mintiendo: nadie controla a Google. Lo que sí garantizamos: método serio, trabajo verificable cada mes y métricas reales.',
    faq: [
      { q: '¿Cuánto tarda en funcionar?', a: 'Entre 3 y 6 meses para resultados sólidos, dependiendo de tu competencia y del estado de tu sitio. Las mejoras técnicas se notan antes; el posicionamiento de contenido toma tiempo.' },
      { q: '¿Me sirve si mi negocio es local?', a: 'Especialmente. El SEO local (tu zona + tu servicio) es de lo más rentable que existe: menos competencia y búsquedas con intención de compra inmediata.' },
      { q: '¿Qué pasa si dejo de pagar?', a: 'Lo ya posicionado no desaparece de un día para otro; los anuncios, en cambio, se apagan al instante. Pero sin mantenimiento, la competencia eventualmente te alcanza.' },
      { q: '¿Trabajan sitios que no hicieron ustedes?', a: 'Sí. Empezamos con una auditoría para ver qué tiene y qué le falta a tu sitio actual. A veces conviene optimizarlo; a veces sale más barato rehacerlo.' }
    ],
    ctaMsg: 'Hola Rallusigence, me interesa el SEO para mi negocio. ¿Cómo funciona?'
  },
  {
    slug: 'tienda-online',
    nombre: 'Tienda online',
    kiwi: '/assets/kiwis/kiwi-compras.svg',
    corto: 'Tienda online',
    escena: [
      { kiwi: '/assets/kiwis/kiwi-tiendita.svg', x: 0, y: 2, w: 30, depth: 0.3 },
      { kiwi: '/assets/kiwis/kiwi-oferta.svg', x: 76, y: 2, w: 21, depth: 1 },
      { kiwi: '/assets/kiwis/kiwi-carrito.svg', x: 0, y: 40, w: 20, depth: 1.2 },
    ],
    sello: '12 días hábiles',
    kiwiResultados: '/assets/kiwis/kiwi-sorpresa.svg',
    orden: ['pieza', 'queEs', 'incluye', 'importante', 'ventajas', 'faq'],
    pieza: {
      tipo: 'ruta',
      etiqueta: 'Tarjeta, transferencia u OXXO',
      titulo: 'Del catálogo a tu WhatsApp, en cuatro paradas',
      intro: 'Así recorre tu tienda una persona que te compra.',
      paradas: [
        { rotulo: 'Catálogo', texto: 'Ve tus productos. Tú los subes y les cambias el precio cuando quieras.', kiwi: '/assets/kiwis/kiwi-tiendita.svg' },
        { rotulo: 'Carrito', texto: 'Junta lo que quiere y la tienda le calcula el envío.', kiwi: '/assets/kiwis/kiwi-carrito-dentro.svg' },
        { rotulo: 'Pago', texto: 'Paga en línea con tarjeta, transferencia u OXXO, según la pasarela.', kiwi: '/assets/kiwis/kiwi-bolsas.svg' },
        { rotulo: 'Pedido en WhatsApp', texto: 'El pedido también puede llegarte directo por WhatsApp. Lo despachas tú o tu paquetería.', kiwi: '/assets/kiwis/kiwi-whatsapp.svg' },
      ],
    },
    cierre: { titulo: '¿Armamos tu tienda?', kiwi: '/assets/kiwis/kiwi-entrega.svg' },
    titulo: 'Vende en línea sin pagar comisiones de marketplace',
    bajada: 'Tu tienda propia con carrito, pagos y WhatsApp integrado. Queda en tus cuentas.',
    precio: 'Desde $20,000 MXN',
    precioNota: 'pago único, corresponde al paquete Avanzado',
    queEs: [
      'Vender por marketplace está bien para empezar. Luego haces cuentas: pagas comisión en cada venta y los datos de tus clientes se quedan en la plataforma.',
      'Construimos tu tienda propia: catálogo, carrito, pagos en línea y pedidos por WhatsApp (como compra la mayoría en México). Con tu marca, tus reglas y tu base de clientes.',
      'Como todo lo nuestro, la tienda queda en tus cuentas con tu código. No pagas renta mensual de plataforma y nosotros no cobramos porcentaje por venta.'
    ],
    incluye: [
      'Catálogo de productos administrable',
      'Carrito de compras y checkout optimizado',
      'Pagos en línea (tarjeta, transferencia, OXXO según pasarela)',
      'Pedidos directos por WhatsApp',
      'Cálculo de envíos configurable',
      'Sitio completo alrededor del catálogo',
      '5 artículos de blog iniciales para SEO',
      'Optimización de velocidad avanzada',
      'Capacitación para administrarla tú mismo'
    ],
    ventajas: {
      costos: 'Pago único por la construcción. Las únicas comisiones que pagarás son las de la pasarela de pagos, que existirían en cualquier plataforma.',
      tiempo: '12 días hábiles desde que tenemos tu catálogo completo.',
      resultados: 'Un canal de venta propio que crece contigo. El contacto de cada cliente queda en tus manos.'
    },
    importante: 'Las pasarelas de pago (Stripe, Mercado Pago, etc.) cobran su propia comisión por transacción (~3-4%). Esa comisión va a la pasarela y existe en cualquier tienda en línea. También necesitas resolver tu logística de envíos; te orientamos y los paquetes los entregas tú o tu paquetería.',
    faq: [
      { q: '¿Puedo administrarla yo solo?', a: 'Sí, está pensada para eso. Subir productos, cambiar precios y ver pedidos es tan simple como usar redes sociales, y te capacitamos al entregar.' },
      { q: '¿Con cuántos productos puedo empezar?', a: 'Desde 5 hasta cientos. Si tienes muchos, te ayudamos a cargarlos en la entrega inicial.' },
      { q: '¿Qué pasarela de pagos me conviene?', a: 'Depende de tu volumen y tipo de cliente. En la llamada inicial te recomendamos la que menos comisión te coma según tu caso.' },
      { q: '¿También sirve para vender servicios?', a: 'Sí: citas pagadas, anticipos, paquetes de servicio. El carrito cobra; qué vendes lo defines tú.' }
    ],
    ctaMsg: 'Hola Rallusigence, quiero mi tienda online. ¿Qué necesitan de mí?'
  },
  {
    slug: 'anuncios',
    nombre: 'Anuncios en Google y Meta',
    kiwi: '/assets/kiwis/kiwi-megafono.svg',
    corto: 'Anuncios',
    escena: [
      { kiwi: '/assets/kiwis/kiwi-vendedor.svg', x: 0, y: 0, w: 30, depth: 0.3 },
      { kiwi: '/assets/kiwis/kiwi-video.svg', x: 74, y: 4, w: 23, depth: 1 },
    ],
    sello: 'Al aire en la primera semana',
    kiwiResultados: '/assets/kiwis/kiwi-telefono.svg',
    orden: ['pieza', 'queEs', 'ventajas', 'importante', 'incluye', 'faq'],
    pieza: {
      tipo: 'escaparates',
      etiqueta: 'Google Ads y Meta Ads',
      titulo: 'Tu anuncio aparece en dos lugares',
      intro: 'Tenemos experiencia en Google Ads y en Meta Ads. Cada plataforma muestra tu negocio en un momento distinto.',
      buscador: {
        rotulo: 'En el buscador de Google',
        busqueda: 'plomero cerca de mí',
        texto: 'Tu anuncio sale cuando alguien escribe lo que vendes. Llegas a quien ya quiere comprar.',
      },
      red: {
        rotulo: 'En Facebook e Instagram',
        texto: 'Tu anuncio sale entre las publicaciones que la gente ve en su teléfono. Conviene si tu producto se antoja al verlo.',
        kiwi: '/assets/kiwis/kiwi-oferta.svg',
      },
      nota: 'Las plataformas cobran por clic y ese presupuesto se paga aparte, directo a Google o a Meta. Por eso los anuncios piden inversión constante.',
    },
    cierre: { titulo: '¿Cotizamos tu campaña?', kiwi: '/assets/kiwis/kiwi-cartero.svg' },
    titulo: 'Anuncios que traen clientes a tu negocio',
    bajada: 'Campañas en Google y Facebook/Instagram operadas con método y con topes de presupuesto.',
    precio: 'A cotizar',
    precioNota: 'gestión mensual + tu presupuesto publicitario aparte',
    queEs: [
      'Los anuncios son el acelerador: mientras el SEO madura, Google Ads y Meta Ads ponen tu negocio frente a clientes hoy. Bien operados, cada peso invertido regresa con ganancia; mal operados, son la forma más rápida de quemar dinero.',
      'Operamos tus campañas con método: búsquedas con intención de compra en Google, segmentación real en Meta, anuncios que llevan a una página hecha para ese anuncio, y optimización semanal con datos.',
      'Reportamos lo que importa: cuánto costó cada cliente potencial y de dónde vino.'
    ],
    incluye: [
      'Configuración profesional de cuentas (Google Ads / Meta)',
      'Investigación de palabras clave y audiencias',
      'Redacción de anuncios (varias versiones a prueba)',
      'Landing page enfocada a convertir',
      'Píxel y conversiones bien medidos, para saber qué anuncio trae contactos',
      'Optimización semanal: apagar lo que no sirve, escalar lo que sí',
      'Protección de presupuesto: topes y exclusiones',
      'Reporte mensual en español claro: costo por cliente potencial'
    ],
    ventajas: {
      costos: 'Cobramos una tarifa fija de gestión. Como no depende de cuánto gastes en anuncios, nuestra recomendación de presupuesto es honesta.',
      tiempo: 'Campañas al aire en la primera semana. Optimización estabilizada en 3-4 semanas de datos.',
      resultados: 'Clientes potenciales con costo conocido. Sabes exactamente cuánto te cuesta conseguir un contacto.'
    },
    importante: 'El presupuesto de los anuncios se paga aparte, directo a Google/Meta; nosotros cobramos por operarlo bien. Y con menos de ~$3,000 MXN/mes de presupuesto publicitario, honestamente no vale la pena: los datos tardan demasiado en llegar. Si tu presupuesto es menor, empieza por SEO.',
    faq: [
      { q: '¿Google o Facebook? ¿Cuál me conviene?', a: 'Regla simple: si la gente busca tu servicio ("plomero cerca de mí"), Google. Si tu producto se antoja al verlo, Meta. Muchos negocios necesitan ambos en distinta proporción; lo definimos con tu caso.' },
      { q: '¿Cuánto debo invertir en anuncios?', a: 'Depende de tu giro y tu zona, pero el piso realista para obtener datos útiles ronda los $3,000-$5,000 MXN/mes de presupuesto publicitario. Te damos un estimado honesto antes de empezar.' },
      { q: '¿En cuánto tiempo veo resultados?', a: 'Los primeros contactos pueden llegar la primera semana. El costo por cliente se estabiliza y mejora entre la semana 3 y 6, cuando ya hay datos para optimizar.' },
      { q: '¿Por qué no cobran porcentaje del presupuesto?', a: 'Porque genera un conflicto de interés: al porcentaje le conviene que gastes más. Con tarifa fija, nuestra única meta es que tu costo por cliente baje.' }
    ],
    ctaMsg: 'Hola Rallusigence, me interesan los anuncios en Google/Meta. ¿Me cotizan?'
  },
  {
    slug: 'automatizacion',
    nombre: 'Automatización con IA',
    kiwi: '/assets/kiwis/kiwi-director.svg',
    corto: 'Automatización',
    escena: [
      { kiwi: '/assets/kiwis/kiwi-nube.svg', x: 0, y: 4, w: 30, depth: 0.25 },
      { kiwi: '/assets/kiwis/kiwi-whatsapp.svg', x: 76, y: 2, w: 21, depth: 1 },
      { kiwi: '/assets/kiwis/kiwi-idea.svg', x: 0, y: 40, w: 21, depth: 1.2 },
    ],
    sello: 'Listas en 1 a 2 semanas',
    kiwiResultados: '/assets/kiwis/kiwi-relax.svg',
    orden: ['queEs', 'incluye', 'pieza', 'ventajas', 'faq', 'importante'],
    pieza: {
      tipo: 'cadena',
      etiqueta: 'Del formulario al recordatorio',
      titulo: 'Cinco eslabones que trabajan sin ti',
      intro: 'Este es uno de los flujos que construimos, de principio a fin.',
      eslabones: [
        { rotulo: 'Formulario', texto: 'Tu cliente llena un formulario.' },
        { rotulo: 'Registro', texto: 'Sus datos se registran solos.' },
        { rotulo: 'Respuesta', texto: 'El cliente recibe respuesta.' },
        { rotulo: 'Aviso', texto: 'A ti te llega la notificación.' },
        { rotulo: 'Recordatorio', texto: 'Si no le contestas en el plazo que definas, te lo recuerda.' },
      ],
      nota: 'Con IA en el flujo, además clasifica mensajes, resume conversaciones y redacta borradores.',
    },
    cierre: { titulo: '¿Qué tarea te quitamos de encima?', kiwi: '/assets/kiwis/kiwi-smartphone.svg' },
    titulo: 'Deja de hacer a mano lo que una máquina hace mejor',
    bajada: 'Conectamos tus herramientas y automatizamos lo repetitivo: seguimiento, recordatorios, reportes.',
    precio: 'Desde $5,000 MXN',
    precioNota: 'por automatización + $2,000/mes de operación',
    queEs: [
      'Cada semana pierdes horas en tareas que no requieren tu criterio: pasar datos de un lado a otro, mandar el mismo recordatorio, armar el mismo reporte, dar seguimiento a cotizaciones que se enfrían.',
      'Conectamos las herramientas que ya usas (WhatsApp, correo, hojas de cálculo, tu CRM) y construimos flujos que trabajan solos: el cliente llena un formulario, se registra, recibe respuesta y a ti te llega el aviso. Si no le contestas en el plazo que definas, te lo recuerda.',
      'Con IA en el flujo, la automatización además entiende: clasifica mensajes, resume conversaciones, redacta borradores. Sirve para quitarte de encima lo mecánico.'
    ],
    incluye: [
      'Mapeo de tu proceso actual (qué haces a mano y cuánto te cuesta)',
      'Diseño del flujo automatizado',
      'Conexión de tus herramientas existentes',
      'IA donde aporta: clasificar, resumir, redactar',
      'Alertas y notificaciones a tu WhatsApp/correo',
      'Manejo de errores: si algo falla, te enteras',
      'Documentación del flujo en español claro',
      'Monitoreo y ajustes mensuales'
    ],
    ventajas: {
      costos: 'Se paga solo: una automatización que ahorra 5 horas semanales recupera su costo el primer mes.',
      tiempo: 'Automatizaciones típicas listas en 1-2 semanas.',
      resultados: 'Procesos que corren solos, sin depender de que alguien se acuerde. Menos errores, cero seguimientos olvidados.'
    },
    importante: 'Automatizamos procesos que ya funcionan: el caos automatizado sigue siendo caos, solo que más rápido. Si tu proceso está enredado, la primera parte del trabajo es ordenarlo juntos (y eso también te lo cobramos con gusto, porque es donde más valor vas a recibir).',
    faq: [
      { q: '¿Qué se puede automatizar?', a: 'Casi todo lo repetitivo: captura de leads, seguimiento de cotizaciones, recordatorios de citas, reportes periódicos, respuestas a correos frecuentes, sincronización entre herramientas. Si lo haces igual cada vez, probablemente se puede.' },
      { q: '¿Necesito cambiar mis herramientas?', a: 'Normalmente no. Trabajamos con lo que ya usas: WhatsApp, Gmail, Excel/Sheets, CRMs comunes. Solo si algo de tu stack es un callejón sin salida te proponemos alternativa.' },
      { q: '¿Y si el flujo falla?', a: 'Todo flujo lleva manejo de errores y alertas: si algo se rompe, te enteras al momento (y nosotros también). El plan mensual incluye el monitoreo.' },
      { q: '¿La IA no se equivoca?', a: 'Puede equivocarse, por eso la usamos donde el error es barato (clasificar, redactar borradores) y dejamos las decisiones importantes con confirmación humana. Diseñamos cada flujo según el costo de equivocarse.' }
    ],
    ctaMsg: 'Hola Rallusigence, quiero automatizar procesos de mi negocio. ¿Cómo empezamos?'
  }
]

export function getServicio(slug: string): Servicio | undefined {
  return SERVICIOS.find((s) => s.slug === slug)
}
