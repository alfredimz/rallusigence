// Contenido de la página /nosotros.
// Fuentes: KIWINET/diseños/KiwiPortafolio/Curriculum_2019.pdf (fundación,
// filosofía), REGISTRO-AGENCIA.md (cifras históricas), PROJECTS.md (estado
// actual de Rallusigence), fase-1-research/propuesta-de-valor.md (modelo
// de pago y "lo que no somos").

export interface HistoriaItem {
  anio: number
  titulo: string
  texto: string
}

// `fuente` es documentación interna (de dónde sale la cifra): NO se muestra en el sitio.
// HeroSection y TestimonialsSection del Home buscan las cifras por el inicio de `etiqueta`
// ('negocios', 'año de fundación'): no cambiar esos prefijos ni sus valores.
export interface CifraItem {
  valor: string
  etiqueta: string
  fuente: string
}

export interface ValorItem {
  titulo: string
  texto: string
}

export const nosotros = {
  hero: {
    titulo: 'Somos una agencia pequeña que trabaja con IA y habla de frente.',
    bajada: 'Desde 2015 construimos sitios para negocios mexicanos. Hoy lo hacemos con IA supervisada por especialistas, precio fijo y sin mensualidades.'
  },

  historia: [
    {
      anio: 2015,
      titulo: 'Kiwinet, Ciudad de México',
      texto: 'En octubre de 2015 empezamos a operar como Kiwinet: sitios web, diseño gráfico y hospedaje para negocios locales.'
    },
    {
      anio: 2017,
      titulo: 'Kiwinet se transforma en Apterynet',
      texto: 'El nombre une Apteryx, el nombre científico del kiwi, con internet. El kiwi es nuestro logo desde entonces.'
    },
    {
      anio: 2020,
      titulo: 'Clientes que se quedan por años',
      texto: 'Creativos Espacios es cliente desde 2007 y SteamCleaning lo fue de 2015 a 2022. Con los dos trabajamos el sitio en varias etapas.'
    },
    {
      anio: 2026,
      titulo: 'Rallusigence: IA supervisada por especialistas',
      texto: 'Seguimos hablando de frente y ahora la IA nos ayuda a construir más rápido. El precio es fijo y está publicado, la entrega es en 3, 7 o 12 días hábiles y el sitio queda en tus cuentas.'
    }
  ] as HistoriaItem[],

  cifras: [
    {
      valor: '2015',
      etiqueta: 'año de fundación de la agencia',
      fuente: 'Curriculum_2019.pdf — "En octubre del 2015 iniciamos operaciones como Kiwinet"'
    },
    {
      valor: '66',
      etiqueta: 'negocios atendidos a lo largo de 3 eras',
      fuente: 'Registro_Maestro_Empresas.docx'
    },
    {
      valor: '+50',
      etiqueta: 'sitios web construidos',
      fuente: 'Registro_Maestro_Empresas.docx (carpeta SITIOS/, ~50 sitios documentados)'
    },
    {
      valor: '18',
      etiqueta: 'años con nuestro cliente más antiguo (Creativos Espacios, desde 2007)',
      fuente: 'REGISTRO-AGENCIA.md — relación documentada 2007-2025'
    }
  ] as CifraItem[],

  // Procedimiento y forma de trabajar: currículum de la agencia (2018), autorizado para usarse.
  procedimiento: [
    'Estudiamos e identificamos',
    'Diseñamos',
    'Probamos',
    'Programamos',
    'Revisamos',
    'Lanzamos'
  ],

  formaDeTrabajar: [
    {
      titulo: 'Design thinking',
      texto: 'Validamos que el sitio mejore tu negocio y cuidamos la experiencia de quien lo visita.'
    },
    {
      titulo: 'Ágil',
      texto: 'Entregas cortas y gestión clara: te mandamos avances mientras construimos.'
    },
    {
      titulo: 'Lean',
      texto: 'Construimos solo lo que resuelve una necesidad de tu negocio.'
    }
  ] as ValorItem[],

  valores: [
    {
      titulo: 'Honestidad primero',
      texto: 'Es nuestro valor fundacional desde 2015. Te decimos qué podemos hacer y qué queda fuera, y prometemos solo lo que vamos a entregar.'
    },
    {
      titulo: 'Precio fijo y publicado',
      texto: 'El precio de cada paquete está en el sitio y es el que pagas. Lo conoces antes de escribirnos.'
    },
    {
      titulo: 'El sitio es tuyo',
      texto: 'Dominio, hosting y código quedan en tus cuentas. Después de la entrega decides con quién seguir.'
    },
    {
      titulo: 'Todo por WhatsApp o chat',
      texto: 'El proceso completo corre por mensaje, así que sigues atendiendo tu negocio mientras avanzamos.'
    }
  ] as ValorItem[],

  // Lo que queda fuera de la oferta (PRODUCT.md): redes sociales, diseño gráfico, animación y
  // hospedaje como servicios; mensualidades; citas presenciales; plantillas genéricas.
  loQueNoSomos: [
    'Redes sociales, diseño gráfico, animación y hospedaje quedan fuera de lo que ofrecemos.',
    'Entregamos el sitio y tú eres el dueño total: no cobramos mensualidades de mantenimiento.',
    'Atendemos por WhatsApp o chat. No hacemos citas ni visitas presenciales.',
    'Cada sitio se construye para tu negocio. No usamos plantillas genéricas de Wix o Squarespace.'
  ],

  modeloAnonimo: {
    titulo: 'Por qué operamos sin estructura corporativa (y por qué eso te conviene)',
    texto: 'Operamos como un grupo de profesionistas independientes, sin la estructura de una empresa tradicional. Eso nos permite cobrar precios más bajos porque no te trasladamos ese costo. A cambio, tienes tres garantías reales: si no cumplimos el plazo del paquete Lanzamiento, te devolvemos el 50% del anticipo; el código, el dominio y el hosting quedan en tus cuentas desde el primer día; y si el sitio no cumple lo acordado, lo corregimos antes de cobrarte el 50% restante.'
  }
}

export type Nosotros = typeof nosotros
