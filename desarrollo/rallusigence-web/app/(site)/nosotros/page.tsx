import Link from 'next/link'
import type { CSSProperties } from 'react'
import { nosotros } from '@/lib/content/nosotros'
import KiwiScene from '@/components/ui/KiwiScene'
import DashArrow from '@/components/ui/DashArrow'
import WhatsAppCta from '@/components/ui/WhatsAppCta'
import styles from './page.module.css'

const BASE_URL = 'https://rallusigence.net'

export const metadata = {
  title: 'Nosotros — Rallusigence, desde 2015',
  description: 'Agencia mexicana fundada en 2015 (Kiwinet, después Apterynet). 66 negocios atendidos, más de 50 sitios construidos. Hoy con IA supervisada por especialistas, precio fijo y sin mensualidades.',
  alternates: { canonical: `${BASE_URL}/nosotros` },
}

const css = (vars: Record<string, string | number>) => vars as CSSProperties

// Un kiwi, un tamaño de año y una profundidad distintos para cada momento de la historia.
const ESCENA_HISTORIA = [
  { kiwi: 'base', w: 96, h: 130, size: 148, depth: 0.5 },
  { kiwi: 'graduado', w: 134, h: 145, size: 112, depth: 0.85 },
  { kiwi: 'traje', w: 92, h: 136, size: 116, depth: 0.35 },
  { kiwi: 'lanzamiento', w: 150, h: 149, size: 172, depth: 0.7 },
]
const FLECHAS = ['baja', 'gancho', 'sube'] as const

// Las cifras se escriben dentro de una frase; el campo `fuente` es documentación y no se muestra.
const cifra = (prefijo: string) =>
  (nosotros.cifras.find((c) => c.etiqueta.startsWith(prefijo))?.valor ?? '').replace('+', '')
const NEGOCIOS = cifra('negocios')
const SITIOS = cifra('sitios web')
const ANIOS_CLIENTE = cifra('años con')

export default function NosotrosPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': `${BASE_URL}/#organization`,
        name: 'Rallusigence',
        url: BASE_URL,
        foundingDate: '2015',
        foundingLocation: { '@type': 'Place', name: 'Ciudad de México, México' },
        description: nosotros.hero.bajada,
        areaServed: { '@type': 'Country', name: 'Mexico' },
      },
      {
        '@type': 'AboutPage',
        '@id': `${BASE_URL}/nosotros`,
        url: `${BASE_URL}/nosotros`,
        name: 'Nosotros — Rallusigence',
        about: { '@id': `${BASE_URL}/#organization` },
        inLanguage: 'es-MX',
      },
    ],
  }

  return (
    <main id="main" className={styles.main}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Hero: escena sobre banda con trama */}
      <section className={`rs-band ${styles.hero}`} aria-labelledby="hero-title">
        <div className={styles.heroInner}>
          <div className={styles.heroText}>
            <nav aria-label="Navegación" className={styles.breadcrumb}>
              <Link href="/" className={styles.breadcrumbLink}>Inicio</Link>
              <span className={styles.breadcrumbSeparator} aria-hidden="true">/</span>
              <span className={styles.breadcrumbCurrent}>Nosotros</span>
            </nav>
            <h1 id="hero-title" className={`rs-h1 ${styles.h1}`}>{nosotros.hero.titulo}</h1>
            <p className={styles.heroLead}>{nosotros.hero.bajada}</p>
          </div>

          <KiwiScene className={styles.escena}>
            <img
              src="/assets/kiwis/kiwi-desarrollo.svg"
              alt=""
              aria-hidden="true"
              width={250}
              height={252}
              decoding="async"
              className={`${styles.kiwiMonitor} rs-layer`}
              style={css({ '--depth': 0.3 })}
            />
            <img
              src="/assets/kiwis/kiwi-megafono.svg"
              alt=""
              aria-hidden="true"
              width={244}
              height={220}
              decoding="async"
              className={`${styles.kiwiMegafono} rs-layer`}
              style={css({ '--depth': 0.95 })}
            />
            <span className={`${styles.heroTag} rs-layer`} style={css({ '--depth': 0.6 })} aria-hidden="true">
              <span className="rs-tag rs-tag--claro rs-tag--derecha">Desde 2015</span>
            </span>
            <p className={`${styles.heroNota} rs-layer`} style={css({ '--depth': 0.2 })} aria-hidden="true">
              <DashArrow forma="sube" className={styles.heroFlecha} />
              <span className="rs-note">tres nombres, el mismo kiwi</span>
            </p>
          </KiwiScene>
        </div>
      </section>

      {/* Historia: los tres nombres como escena */}
      <section className={`rs-seam ${styles.historia}`} aria-labelledby="historia-title">
        <span className="rs-tag rs-tag--seam" aria-hidden="true">{nosotros.historia[0].anio} a {nosotros.historia[nosotros.historia.length - 1].anio}</span>
        <div className="section-wrapper section-wrapper--loose">
          <h2 id="historia-title" className={`rs-h2 reveal ${styles.historiaTitulo}`}>
            Tres nombres, la misma forma de trabajar
          </h2>

          <KiwiScene className={styles.historiaEscena}>
            <ol className={styles.momentos}>
              {nosotros.historia.map((h, i) => {
                const e = ESCENA_HISTORIA[i % ESCENA_HISTORIA.length]
                return (
                  <li key={h.anio} className={styles.momento}>
                    <div className={`${styles.figura} rs-layer`} style={css({ '--depth': e.depth })}>
                      <span className={`rs-num ${styles.anio}`} style={css({ '--size': `${e.size}px` })}>
                        {h.anio}
                      </span>
                      <img
                        src={`/assets/kiwis/kiwi-${e.kiwi}.svg`}
                        alt=""
                        aria-hidden="true"
                        width={e.w}
                        height={e.h}
                        loading="lazy"
                        decoding="async"
                        className={styles.momentoKiwi}
                        style={css({ '--kw': `${e.w}px` })}
                      />
                    </div>
                    <div className={styles.momentoTexto}>
                      <h3 className={`rs-hand ${styles.momentoTitulo}`}>{h.titulo}</h3>
                      <p className={styles.momentoDesc}>{h.texto}</p>
                    </div>
                    {i < nosotros.historia.length - 1 && (
                      <DashArrow forma={FLECHAS[i % FLECHAS.length]} className={styles.flecha} />
                    )}
                  </li>
                )
              })}
            </ol>
          </KiwiScene>

          {/* Las cifras, dichas en una frase */}
          <p className={`${styles.recuento} reveal`}>
            En ese camino atendimos a <strong>{NEGOCIOS}</strong> negocios y construimos más
            de <strong>{SITIOS}</strong> sitios web. Con Creativos Espacios, nuestro cliente más
            antiguo, llevamos <strong>{ANIOS_CLIENTE}</strong> años.
          </p>
        </div>
      </section>

      {/* Procedimiento y forma de trabajar (currículum de la agencia) */}
      <section className={`rs-band rs-band--soft rs-seam ${styles.metodo}`} aria-labelledby="metodo-title">
        <div className="section-wrapper">
          <div className={styles.metodoHead}>
            <h2 id="metodo-title" className="rs-h2 reveal">Cada sitio pasa por seis pasos</h2>
            <p className={`${styles.metodoLead} reveal reveal--delay-1`}>
              Es el procedimiento que seguimos desde que la agencia se llamaba Apterynet. La IA
              acelera la construcción y un especialista revisa cada entrega.
            </p>
          </div>

          <ol className={styles.pasos}>
            {nosotros.procedimiento.map((paso, i) => (
              <li key={paso} className={styles.paso}>
                <span className={`rs-num ${styles.pasoNum}`} aria-hidden="true">{i + 1}</span>
                <span className={`rs-hand ${styles.pasoNombre}`}>{paso.replace(' e ', ' e ')}</span>
              </li>
            ))}
          </ol>

          <div className={styles.forma}>
            <div className={styles.formaIntro}>
              <img
                src="/assets/kiwis/kiwi-lapiz.svg"
                alt=""
                aria-hidden="true"
                width={86}
                height={162}
                loading="lazy"
                decoding="async"
                className={styles.formaKiwi}
              />
              <h3 className={`rs-hand ${styles.formaTitulo}`}>Y tres ideas que ordenan el trabajo</h3>
            </div>
            <dl className={styles.formaLista}>
              {nosotros.formaDeTrabajar.map((f) => (
                <div key={f.titulo} className={styles.formaItem}>
                  <dt>{f.titulo}</dt>
                  <dd>{f.texto}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* Lo que sí somos y lo que no */}
      <section className={`rs-seam ${styles.valoresSection}`} aria-labelledby="valores-title">
        {/* La etiqueta cosida es el título de la sección */}
        <h2 id="valores-title" className={`rs-tag rs-tag--seam ${styles.tagTitulo}`}>Lo que sí somos</h2>
        <div className="section-wrapper section-wrapper--loose">
          <ul className={styles.valores}>
            {nosotros.valores.map((v, i) => (
              <li key={v.titulo} className={`${styles.valor} reveal reveal--delay-${(i % 2) + 1}`}>
                <h3 className={`rs-hand ${styles.valorTitulo}`}>{v.titulo}</h3>
                <p className={styles.valorTexto}>{v.texto}</p>
              </li>
            ))}
          </ul>

          <div className={styles.noSomos}>
            <div className={styles.noSomosCabeza}>
              <h2 className="rs-h2 reveal">Lo que no somos</h2>
              <img
                src="/assets/kiwis/kiwi-sorpresa.svg"
                alt=""
                aria-hidden="true"
                width={150}
                height={146}
                loading="lazy"
                decoding="async"
                className={styles.noSomosKiwi}
              />
            </div>
            <ol className={styles.noLista}>
              {nosotros.loQueNoSomos.map((item) => (
                <li key={item} className={styles.noItem}>{item}</li>
              ))}
            </ol>
          </div>

          {/* Cómo operamos: nota cosida */}
          <aside className={`${styles.operamos} reveal`} aria-labelledby="operamos-title">
            <span className={`rs-tag ${styles.operamosTag}`} aria-hidden="true">3 garantías reales</span>
            <h2 id="operamos-title" className={styles.operamosTitulo}>{nosotros.modeloAnonimo.titulo}</h2>
            <p className={styles.operamosTexto}>{nosotros.modeloAnonimo.texto}</p>
            <p className={`rs-note ${styles.operamosNota}`}>Lo decimos de frente.</p>
          </aside>
        </div>
      </section>

      {/* Cierre */}
      <section className={`rs-band ${styles.cta}`} aria-labelledby="cta-title">
        <div className={`section-wrapper ${styles.ctaInner}`}>
          <KiwiScene className={styles.ctaEscena}>
            <img
              src="/assets/kiwis/kiwi-whatsapp.svg"
              alt=""
              aria-hidden="true"
              width={190}
              height={192}
              loading="lazy"
              decoding="async"
              className={`${styles.ctaKiwi} rs-layer`}
              style={css({ '--depth': 0.7 })}
            />
          </KiwiScene>
          <div className={styles.ctaTextoWrap}>
            <h2 id="cta-title" className={`rs-h2 ${styles.ctaTitulo} reveal`}>
              ¿Quieres ver cómo se ve un sitio hecho por nosotros?
            </h2>
            <p className={`${styles.ctaTexto} reveal reveal--delay-1`}>
              Mira las demos por giro o pregúntanos directo por WhatsApp. El precio de cada paquete
              ya está publicado.
            </p>
            <div className={`${styles.ctaActions} reveal reveal--delay-2`}>
              <Link href="/portafolio" className={`rs-btn ${styles.ctaBtnLight}`}>
                Ver portafolio y demos
              </Link>
              <WhatsAppCta
                location="nosotros-cta"
                message="Hola Rallusigence, leí su historia y quiero platicar de mi sitio"
                className={`rs-btn ${styles.ctaBtnGhost}`}
              >
                Escribir por WhatsApp
              </WhatsAppCta>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
