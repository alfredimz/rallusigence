import Link from 'next/link'
import type { CSSProperties } from 'react'
import { DEMOS, CATEGORIAS_DEMO } from '@/lib/content/demos'
import { CASOS, type Caso } from '@/lib/content/casos'
import { TESTIMONIOS, type Testimonio } from '@/lib/content/testimonios'
import DemoGrid from '@/components/ui/DemoGrid'
import KiwiScene from '@/components/ui/KiwiScene'
import DashArrow from '@/components/ui/DashArrow'
import WhatsAppCta from '@/components/ui/WhatsAppCta'
import VocesPlegables, { Autor } from './VocesPlegables'
import styles from './page.module.css'

const BASE_URL = 'https://rallusigence.net'

export const metadata = {
  title: 'Portafolio y demos por giro — Rallusigence',
  description: '18 demos de sitios web por giro (restaurante, veterinaria, contadores, abogados, grúas y más) y la trayectoria de la agencia desde 2015 con negocios mexicanos reales.',
  alternates: { canonical: `${BASE_URL}/portafolio` },
}

const depth = (d: number) => ({ '--depth': d }) as CSSProperties

// Trayectoria: los casos se reparten en los estantes de la línea de tiempo (ver `estante` en casos.ts).
const enEstante = (e: Caso['estante']) => CASOS.filter((c) => c.estante === e)
const casoKiwinet = enEstante('kiwinet')
const casosDosNombres = enEstante('dos-nombres')
const casosHoy = [...enEstante('hoy')].sort((a, b) => Number(b.enLinea) - Number(a.enLinea))

// Testimonios: dos a tamaño de titular y los demás repartidos en tres columnas escalonadas.
const TITULARES = ['raul-ibroken', 'pio-solfog']
const titulares = TITULARES
  .map((id) => TESTIMONIOS.find((t) => t.id === id))
  .filter((t): t is Testimonio => Boolean(t))
const restoTestimonios = TESTIMONIOS.filter((t) => !TITULARES.includes(t.id))
const columnas: Testimonio[][] = [0, 1, 2].map((c) => restoTestimonios.filter((_, i) => i % 3 === c))
// En celular se leen 5 de entrada (los dos titulares y tres más); los demás se abren con un botón.
const VOCES_A_LA_VISTA = 5 - titulares.length

function CasoFicha({ c, variante }: { c: Caso; variante: 'ancha' | 'chica' }) {
  const logros = c.logros.slice(0, variante === 'ancha' ? 2 : 1)
  return (
    <li id={`caso-${c.slug}`} className={`${styles.caso} ${variante === 'ancha' ? styles.casoAncha : styles.casoChica}`}>
      <div className={styles.casoMedia}>
        <img
          src={c.imagen}
          alt={`Captura del sitio de ${c.nombre}`}
          width={1440}
          height={900}
          loading="lazy"
          decoding="async"
        />
      </div>
      <div className={styles.casoTexto}>
        <h4 className={`rs-hand ${styles.casoNombre}`}>{c.nombre}</h4>
        <p className={styles.casoGiro}>{c.giro}</p>
        {variante === 'ancha' && <p className={styles.casoResumen}>{c.resumen}</p>}
        <ul className={styles.logros}>
          {logros.map((l) => (
            <li key={l}>{l}</li>
          ))}
        </ul>
        {c.enLinea && c.url && (
          <a
            href={`https://${c.url}`}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.casoLink}
          >
            Ver sitio en línea
            <span className="sr-only"> (abre en una pestaña nueva)</span>
          </a>
        )}
        {c.slug === 'mascontadores' && (
          <a href="#demo-despacho-contable" className={styles.casoLink}>
            Ver la demo para contadores
          </a>
        )}
      </div>
    </li>
  )
}

export default function PortafolioPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Demos de sitios web por giro — Rallusigence',
    numberOfItems: DEMOS.length,
    itemListElement: DEMOS.map((d, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: `${d.nombre} — ${d.giro}`,
      url: `${BASE_URL}/portafolio#demo-${d.slug}`,
    })),
  }

  return (
    <main id="main" className={styles.main}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Hero: la sala de cine del kiwi sobre banda con trama */}
      <section className={`rs-band ${styles.hero}`} aria-labelledby="hero-title">
        <div className={styles.heroInner}>
          <div className={styles.heroText}>
            <nav aria-label="Navegación" className={styles.breadcrumb}>
              <Link href="/" className={styles.breadcrumbLink}>Inicio</Link>
              <span className={styles.breadcrumbSeparator} aria-hidden="true">/</span>
              <span className={styles.breadcrumbCurrent}>Portafolio</span>
            </nav>
            <h1 id="hero-title" className={`rs-display ${styles.h1}`}>
              Pasa a ver <em>la función</em>.
            </h1>
            <p className={styles.heroLead}>
              En cartelera hay {DEMOS.length} demos construidas por nosotros, una por giro, con las
              funciones que un negocio de ese tipo necesita. Después vienen los sitios que hicimos
              entre 2016 y 2024 para negocios reales y lo que dijeron sus dueños.
            </p>
            <p className={styles.heroSaltos}>
              <a href="#demos">Ir a las demos</a>
              <a href="#trayectoria">Ver la trayectoria</a>
              <a href="#testimonios">Leer los testimonios</a>
            </p>
          </div>

          <KiwiScene className={styles.escena}>
            <img
              src="/assets/kiwis/kiwi-video.svg"
              alt=""
              aria-hidden="true"
              width={300}
              height={294}
              decoding="async"
              className={`${styles.kiwiPantalla} rs-layer`}
              style={depth(0.3)}
            />
            <img
              src="/assets/kiwis/kiwi-camarografo.svg"
              alt=""
              aria-hidden="true"
              width={168}
              height={220}
              decoding="async"
              className={`${styles.kiwiCamara} rs-layer`}
              style={depth(0.8)}
            />
            <img
              src="/assets/kiwis/kiwi-palomitas.svg"
              alt=""
              aria-hidden="true"
              width={176}
              height={174}
              decoding="async"
              className={`${styles.kiwiPalomitas} rs-layer`}
              style={depth(1.15)}
            />
            <span className={`${styles.cartelera} rs-layer`} style={depth(0.6)} aria-hidden="true">
              <span className="rs-tag rs-tag--claro rs-tag--derecha">{DEMOS.length} demos en cartelera</span>
            </span>
            <p className={`${styles.apunte} rs-layer`} style={depth(0.2)} aria-hidden="true">
              <span className="rs-note">y {CASOS.length} sitios de archivo</span>
              <DashArrow forma="baja" className={styles.apunteFlecha} />
            </p>
          </KiwiScene>
        </div>
      </section>

      {/* Demos por giro */}
      <section id="demos" className={`rs-seam ${styles.demosSection}`} aria-labelledby="demos-title">
        <span className="rs-tag rs-tag--seam" aria-hidden="true">{CATEGORIAS_DEMO.length} categorías, {DEMOS.length} giros</span>
        <div className="section-wrapper">
          <div className={styles.demosHead}>
            <h2 id="demos-title" className="rs-h2">Elige la demo que se parece a tu negocio</h2>
            <p className={styles.sectionLead}>
              Cada demo es un sitio funcional: cotizadores, agendas, menús y formularios ya resueltos.
              Cuando contratas, tomamos la de tu giro y la adaptamos a tu marca, tus precios y tus fotos.
              <span className={styles.soloHover}> Pasa el cursor sobre una para ver cómo se ve en celular.</span>
            </p>
          </div>
          <DemoGrid demos={DEMOS} />
        </div>
      </section>

      {/* Trayectoria: tres nombres, tres estantes */}
      <section id="trayectoria" className={`rs-band rs-band--soft rs-seam ${styles.casosSection}`} aria-labelledby="casos-title">
        <span className="rs-tag rs-tag--seam rs-tag--fin rs-tag--derecha" aria-hidden="true">{CASOS.length} sitios, 2016 a 2024</span>
        <div className="section-wrapper">
          <div className={styles.casosHead}>
            <h2 id="casos-title" className="rs-h2 reveal">Trayectoria desde 2015</h2>
            <p className={`${styles.sectionLead} reveal reveal--delay-1`}>
              Estos sitios se construyeron entre 2016 y 2024 con la tecnología de cada época, cuando la
              agencia se llamaba Kiwinet y después Apterynet. Los mostramos tal como se entregaron.
            </p>
          </div>

          <ol className={styles.eras}>
            {/* 2015 — Kiwinet */}
            <li className={styles.era}>
              <div className={styles.eraCabeza}>
                <img src="/assets/kiwis/kiwi-base.svg" alt="" aria-hidden="true" width={74} height={100} loading="lazy" decoding="async" className={styles.eraKiwi} />
                <h3 className={styles.eraTitulo}>
                  <span className={`rs-hand ${styles.eraAnio}`}>2015</span>
                  <span className="rs-tag">Kiwinet</span>
                </h3>
                <p className={`rs-note ${styles.eraNota}`}>
                  En octubre de 2015 empezamos a operar como Kiwinet.
                </p>
              </div>
              <ul className={styles.repisa}>
                {casoKiwinet.map((c) => <CasoFicha key={c.slug} c={c} variante="ancha" />)}
              </ul>
            </li>

            {/* 2017 — Apterynet */}
            <li className={styles.era}>
              <div className={styles.eraCabeza}>
                <img src="/assets/kiwis/kiwi-graduado.svg" alt="" aria-hidden="true" width={102} height={110} loading="lazy" decoding="async" className={styles.eraKiwi} />
                <h3 className={styles.eraTitulo}>
                  <span className={`rs-hand ${styles.eraAnio}`}>2017</span>
                  <span className="rs-tag rs-tag--derecha">Apterynet</span>
                </h3>
                <p className={`rs-note ${styles.eraNota}`}>
                  Kiwinet se transforma en Apterynet. Apteryx es el nombre científico del kiwi.
                </p>
              </div>
              <div className={styles.eraCuerpo}>
                <p className={`rs-note ${styles.repisaRotulo}`}>
                  <DashArrow forma="gancho" className={styles.rotuloFlecha} />
                  Sitios entregados con los dos nombres, de 2016 a 2024
                </p>
                <ul className={`${styles.repisa} ${styles.repisaMosaico}`}>
                  {casosDosNombres.map((c) => <CasoFicha key={c.slug} c={c} variante="chica" />)}
                </ul>
              </div>
            </li>

            {/* 2026 — Rallusigence */}
            <li className={styles.era}>
              <div className={styles.eraCabeza}>
                <img src="/assets/kiwis/kiwi-lanzamiento.svg" alt="" aria-hidden="true" width={106} height={106} loading="lazy" decoding="async" className={styles.eraKiwi} />
                <h3 className={styles.eraTitulo}>
                  <span className={`rs-hand ${styles.eraAnio}`}>2026</span>
                  <span className="rs-tag">Rallusigence</span>
                </h3>
                <p className={`rs-note ${styles.eraNota}`}>
                  Hoy construimos con IA supervisada por especialistas. De aquella época, esto sigue vivo.
                </p>
              </div>
              <ul className={`${styles.repisa} ${styles.repisaHoy}`}>
                {casosHoy.map((c, i) => <CasoFicha key={c.slug} c={c} variante={i === 0 ? 'ancha' : 'chica'} />)}
              </ul>
            </li>
          </ol>
        </div>
      </section>

      {/* Testimonios: los 19, dos a tamaño de titular */}
      <section id="testimonios" className={`rs-band rs-seam ${styles.vocesSection}`} aria-labelledby="voces-title">
        <span className="rs-tag rs-tag--claro rs-tag--seam" aria-hidden="true">{TESTIMONIOS.length} testimonios de 2019</span>
        <div className="section-wrapper section-wrapper--loose">
          <div className={styles.vocesHead}>
            <h2 id="voces-title" className="rs-h2 reveal">Lo que dijeron los dueños de esos negocios</h2>
            <p className={`${styles.vocesLead} reveal reveal--delay-1`}>
              {TESTIMONIOS.length} testimonios de clientes de la agencia, recogidos en 2019. Cada uno
              lleva el nombre de quien lo dijo, su negocio y su giro.
            </p>
          </div>

          <div className={styles.titulares}>
            {titulares.map((t) => (
              <figure key={t.id} className={`${styles.titular} reveal`}>
                <blockquote>
                  <p>{t.cita}</p>
                </blockquote>
                <Autor t={t} tam={64} />
              </figure>
            ))}
          </div>

          <VocesPlegables columnas={columnas} visibles={VOCES_A_LA_VISTA} />
        </div>
      </section>

      {/* Cierre */}
      <section className={`rs-band rs-band--soft ${styles.cierre}`} aria-labelledby="cierre-title">
        <div className={`section-wrapper ${styles.cierreGrid}`}>
          <div className={styles.cierreText}>
            <h2 id="cierre-title" className="rs-h2 reveal">
              El siguiente sitio de esta página puede ser el tuyo
            </h2>
            <p className={`${styles.sectionLead} reveal reveal--delay-1`}>
              Elige un paquete con precio publicado o escríbenos con la demo que más se parece a tu
              negocio. Respondemos el mismo día.
            </p>
            <div className={`${styles.cierreActions} reveal reveal--delay-2`}>
              <Link href="/paquetes" className="rs-btn rs-btn--primary">
                Ver paquetes y precios
              </Link>
              <WhatsAppCta
                location="portafolio-cierre"
                message="Hola, vi el portafolio de Rallusigence y quiero un sitio para mi negocio"
                className={`rs-btn rs-btn--ghost ${styles.btnFantasma}`}
              >
                Escribir por WhatsApp
              </WhatsAppCta>
            </div>
          </div>
          <KiwiScene className={styles.cierreEscena}>
            <span className={`${styles.cierreTag} rs-layer`} style={depth(0.5)} aria-hidden="true">
              <span className="rs-tag rs-tag--derecha">Próximo estreno</span>
            </span>
            <img
              src="/assets/kiwis/kiwi-director.svg"
              alt=""
              aria-hidden="true"
              width={194}
              height={220}
              loading="lazy"
              decoding="async"
              className={`${styles.cierreKiwi} rs-layer`}
              style={depth(0.9)}
            />
          </KiwiScene>
        </div>
      </section>
    </main>
  )
}
