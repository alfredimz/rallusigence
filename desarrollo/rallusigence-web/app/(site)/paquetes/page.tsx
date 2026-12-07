import Link from 'next/link'
import { ChevronRight } from 'lucide-react'
import PackagesGrid from '@/components/sections/PackagesGrid'
import GarantiasStrip from '@/components/sections/GarantiasStrip'
import DemosTeaser from '@/components/sections/DemosTeaser'
import FaqList from '@/components/ui/FaqList'
import KiwiScene from '@/components/ui/KiwiScene'
import WhatsAppCta from '@/components/ui/WhatsAppCta'
import { FAQS_PAQUETES } from '@/lib/content/faqs'
import { PAQUETES } from '@/lib/content/paquetes'
import { DEMOS, type Demo } from '@/lib/content/demos'
import styles from './page.module.css'

export const metadata = {
  title: 'Paquetes de sitio web — Rallusigence',
  description: 'Lanzamiento $6,000 MXN en 3 días, Profesional $12,000 MXN en 7 días y Avanzado $20,000 MXN en 12 días. Precio fijo, sin mensualidades.',
  alternates: { canonical: 'https://rallusigence.net/paquetes' },
}

// 2 demos por paquete sugerido (Lanzamiento solo tiene una), en orden de precio.
const DEMOS_POR_PAQUETE = ['invitaciones-rsvp', 'academia-baile', 'clinica-veterinaria', 'mariachi-show', 'restaurante-delivery', 'despacho-contable']
  .map((s) => DEMOS.find((d) => d.slug === s))
  .filter((d): d is Demo => Boolean(d))

// Profundidad de cada kiwi en la escena del hero (el del centro queda al frente).
const PROFUNDIDAD = [0.5, 1.1, 0.75]

export default function PaquetesPage() {
  const [lanz, prof, avan] = PAQUETES

  return (
    <main id="main" className={styles.main}>
      {/* Hero: los tres kiwis de los paquetes sobre banda con trama */}
      <section className={`rs-band ${styles.hero}`} aria-labelledby="hero-title">
        <div className={styles.heroInner}>
          <div className={styles.heroWrapper}>
            <nav aria-label="Navegación" className={styles.breadcrumb}>
              <Link href="/" className={styles.breadcrumbLink}>Inicio</Link>
              <ChevronRight size={14} aria-hidden="true" />
              <span className={styles.breadcrumbCurrent}>Paquetes</span>
            </nav>
            <h1 id="hero-title" className="rs-display">
              Elige tu paquete. El precio <em>ya está publicado</em>.
            </h1>
            {/* Respuesta directa citable por buscadores e IA (AEO) — 40-60 palabras */}
            <p className={styles.leadAnswer}>
              Rallusigence cobra precio fijo: {lanz.precioTexto} el paquete {lanz.nombre} ({lanz.dias}),
              {' '}{prof.precioTexto.replace(' MXN', '')} el {prof.nombre} ({prof.dias}) y
              {' '}{avan.precioTexto.replace(' MXN', '')} el {avan.nombre} ({avan.dias}). Sin mensualidades:
              hosting, dominio y código quedan en tus cuentas desde el primer día.
            </p>
            <p className={styles.heroDescription}>
              Cada paquete es tuyo para siempre. 50% para arrancar, 50% al entregar.
            </p>
          </div>

          <KiwiScene className={styles.escena}>
            {PAQUETES.map((p, i) => (
              <div
                key={p.id}
                className={`${styles.figura} rs-layer`}
                style={{ '--depth': PROFUNDIDAD[i] } as React.CSSProperties}
                aria-hidden="true"
              >
                <img src={p.kiwi} alt="" width={220} height={220} className={styles.figuraKiwi} />
                <span className={`rs-hand ${styles.figuraNombre}`}>{p.nombre}</span>
                <span className={`rs-note ${styles.figuraDias}`}>{p.dias}</span>
              </div>
            ))}
          </KiwiScene>
        </div>
      </section>

      {/* Cards */}
      <section className={`rs-band rs-band--soft rs-seam ${styles.packagesSection}`} aria-labelledby="packages-title">
        {/* La etiqueta cosida es el título de la sección */}
        <h2 id="packages-title" className={`rs-tag rs-tag--seam ${styles.tagTinta} ${styles.tagTitulo}`}>Los tres paquetes</h2>
        <div className="section-wrapper section-wrapper--loose">
          <PackagesGrid position="paquetes-page" />
        </div>
      </section>

      <GarantiasStrip variant="paquetes" />

      {/* Demos por paquete */}
      <DemosTeaser
        id="demos-paquetes"
        titulo="Ejemplos de lo que incluye cada paquete"
        bajada="Cada demo lleva el chip del paquete sugerido según su complejidad: una landing de una pieza es Lanzamiento; catálogo con cotizador, Profesional; catálogos grandes o cotizadores de varias variables, Avanzado."
        demos={DEMOS_POR_PAQUETE}
      />

      {/* FAQ — <FaqList> emite el JSON-LD FAQPage automáticamente */}
      <section className={`rs-seam ${styles.faqSection}`} aria-labelledby="faq-title">
        <span className="rs-tag rs-tag--seam rs-tag--fin rs-tag--derecha" aria-hidden="true">{FAQS_PAQUETES.length} dudas resueltas</span>
        <div className={`section-wrapper section-wrapper--loose ${styles.faqWrapper}`}>
          <div className={styles.faqIntro}>
            <h2 id="faq-title" className="rs-h2">
              Preguntas frecuentes
            </h2>
            <p className={styles.faqBajada}>
              Lo que más nos preguntan antes de elegir paquete. Si tu duda no está aquí, escríbenos.
            </p>
            <img
              src="/assets/kiwis/kiwi-graduado.svg"
              alt=""
              aria-hidden="true"
              width={170}
              height={170}
              loading="lazy"
              decoding="async"
              className={styles.faqKiwi}
            />
          </div>
          <div className={styles.faqLista}>
            <FaqList faqs={FAQS_PAQUETES} />
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section className={`rs-band rs-band--soft rs-seam ${styles.ctaSection}`} aria-labelledby="cta-title">
        <span className="rs-tag rs-tag--seam" aria-hidden="true">Desde {lanz.precioTexto}</span>
        <div className={`section-wrapper ${styles.ctaWrapper}`}>
          <div>
            <h2 id="cta-title" className={`rs-h2 ${styles.ctaTitle}`}>
              ¿Cuál paquete es el tuyo?
            </h2>
            <p className={styles.ctaText}>
              Si dudas entre dos, escríbenos por WhatsApp y te decimos cuál conviene en 2 minutos.
            </p>
            <div className={styles.ctaActions}>
              <Link href="/auditoria-gratis" className={`rs-btn rs-btn--primary rs-btn--lg ${styles.ctaBtn}`}>
                Solicitar auditoría gratis
              </Link>
              <WhatsAppCta location="paquetes-cta" className={`rs-btn rs-btn--ghost rs-btn--lg ${styles.ctaBtn}`}>
                Escríbenos por WhatsApp
              </WhatsAppCta>
            </div>
          </div>
          <img
            src="/assets/kiwis/kiwi-whatsapp.svg"
            alt=""
            aria-hidden="true"
            width={200}
            height={200}
            loading="lazy"
            decoding="async"
            className={styles.ctaKiwi}
          />
        </div>
      </section>
    </main>
  )
}
