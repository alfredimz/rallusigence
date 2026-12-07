import type { CSSProperties, ReactNode } from 'react'
import { Check, ChevronRight, Plus } from 'lucide-react'
import Link from 'next/link'
import { SERVICIOS, getServicio, type Bloque } from '@/lib/servicios'
import WhatsAppCta from '@/components/ui/WhatsAppCta'
import KiwiScene from '@/components/ui/KiwiScene'
import DashArrow from '@/components/ui/DashArrow'
import PiezaServicio from './Pieza'
import styles from './page.module.css'

export function generateStaticParams() {
  return SERVICIOS.map((s) => ({ slug: s.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const s = getServicio(slug)
  if (!s) return { title: 'Servicio no encontrado — Rallusigence' }
  return {
    title: `${s.nombre} — Rallusigence`,
    description: `${s.bajada} ${s.precio}.`,
    alternates: { canonical: `https://rallusigence.net/servicios/${s.slug}` },
    openGraph: {
      title: `${s.nombre} — Rallusigence`,
      description: s.bajada,
      url: `https://rallusigence.net/servicios/${s.slug}`,
      siteName: 'Rallusigence',
      locale: 'es_MX',
      type: 'website',
    },
  }
}

export default async function ServicioPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const s = getServicio(slug)
  if (!s) return null

  // Extrae el precio numérico de strings como "Desde $6,000 MXN" —
  // si el servicio es "A cotizar" no hay precio fijo, se omite el Offer.
  const precioMatch = s.precio.match(/\$([\d,]+)/)
  const precioNumero = precioMatch ? Number(precioMatch[1].replace(/,/g, '')) : null

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        name: s.nombre,
        description: s.bajada,
        provider: { '@type': 'ProfessionalService', name: 'Rallusigence', url: 'https://rallusigence.net' },
        areaServed: { '@type': 'Country', name: 'Mexico' },
        url: `https://rallusigence.net/servicios/${s.slug}`,
        ...(precioNumero !== null && {
          offers: { '@type': 'Offer', priceCurrency: 'MXN', price: precioNumero },
        }),
      },
      {
        '@type': 'FAQPage',
        mainEntity: s.faq.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Inicio', item: 'https://rallusigence.net' },
          { '@type': 'ListItem', position: 2, name: 'Servicios', item: 'https://rallusigence.net/servicios' },
          { '@type': 'ListItem', position: 3, name: s.nombre, item: `https://rallusigence.net/servicios/${s.slug}` },
        ],
      },
    ],
  }

  const ventajas = [
    { rotulo: 'Costos', texto: s.ventajas.costos, kiwi: '/assets/kiwis/kiwi-moneda.svg', depth: 0.3 },
    { rotulo: 'Tiempo', texto: s.ventajas.tiempo, kiwi: '/assets/kiwis/kiwi-tiempo.svg', depth: 0.15 },
    { rotulo: 'Resultados', texto: s.ventajas.resultados, kiwi: s.kiwiResultados, depth: 0.25 },
  ]

  // Cada servicio ordena sus bloques a su manera (s.orden). El primero recibe
  // aire extra arriba porque el kiwi del héroe se sale de la banda.
  const bloques: Record<Bloque, (primero: boolean) => ReactNode> = {
    queEs: (primero) => (
      <section key="queEs" className={`${styles.queEs} ${primero ? styles.primero : ''}`}>
        <div className="section-wrapper">
          <div className={styles.queEsGrid}>
            <p className={`${styles.entrada} reveal`}>{s.queEs[0]}</p>
            <div className={styles.resto}>
              {s.queEs.slice(1).map((p, i) => (
                <p key={i} className={`reveal reveal--delay-${i + 1}`}>{p}</p>
              ))}
            </div>
          </div>
        </div>
      </section>
    ),

    incluye: (primero) => (
      <section key="incluye" className={`rs-band rs-band--soft rs-seam ${styles.incluye} ${primero ? styles.primero : ''}`}>
        {!primero && <span className="rs-tag rs-tag--seam" aria-hidden="true">{s.incluye.length} cosas incluidas</span>}
        <div className="section-wrapper">
          <div className={styles.incluyeGrid}>
            <h2 className={`rs-h2 reveal ${styles.incluyeTitulo}`}>Todo esto entra en el precio.</h2>
            <ul className={styles.checklist}>
              {s.incluye.map((item, i) => (
                <li key={i}>
                  <Check size={20} aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    ),

    ventajas: (primero) => (
      <section key="ventajas" className={`${styles.ventajas} ${primero ? styles.primero : ''}`}>
        <div className="section-wrapper">
          <h2 className={`rs-h2 reveal ${styles.ventajasTitulo}`}>Costos, tiempo y resultados</h2>
          <KiwiScene>
            <ul className={styles.ventajasFila}>
              {ventajas.map((v, i) => (
                <li key={v.rotulo} className={styles.ventaja}>
                  <img
                    src={v.kiwi}
                    alt=""
                    aria-hidden="true"
                    className={`${styles.ventajaKiwi} rs-layer`}
                    style={{ '--depth': v.depth } as CSSProperties}
                    width={150}
                    height={150}
                    loading="lazy"
                    decoding="async"
                  />
                  <div className={styles.ventajaTexto}>
                    <h3 className={`rs-hand ${styles.ventajaRotulo}`}>{v.rotulo}</h3>
                    <p>{v.texto}</p>
                  </div>
                  {i < ventajas.length - 1 && (
                    <DashArrow forma={i === 0 ? 'baja' : 'sube'} className={styles.ventajaFlecha} />
                  )}
                </li>
              ))}
            </ul>
          </KiwiScene>
        </div>
      </section>
    ),

    pieza: (primero) => <PiezaServicio key="pieza" pieza={s.pieza} primero={primero} />,

    importante: (primero) => (
      <section key="importante" className={`${styles.importanteWrap} ${primero ? styles.primero : ''}`}>
        <div className="section-wrapper">
          <div className={`${styles.importante} reveal`}>
            <h2 className={`rs-tag ${styles.importanteTag}`}>Lo decimos de frente</h2>
            <p>{s.importante}</p>
          </div>
        </div>
      </section>
    ),

    faq: (primero) => (
      <section key="faq" className={`${styles.faq} ${primero ? styles.primero : ''}`}>
        <div className="section-wrapper">
          <div className={styles.faqGrid}>
            <div className={styles.faqIntro}>
              <h2 className="rs-h2 reveal">Preguntas frecuentes</h2>
              <img
                src="/assets/kiwis/kiwi-lentes.svg"
                alt=""
                aria-hidden="true"
                className={styles.faqKiwi}
                width={150}
                height={150}
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className={styles.faqList}>
              {s.faq.map((f, i) => (
                <details key={i} className={styles.faqItem}>
                  <summary>
                    <span>{f.q}</span>
                    <Plus size={22} aria-hidden="true" />
                  </summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>
    ),
  }

  return (
    <main id="main" className={styles.main} data-svc={s.slug}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Héroe: escena sobre la banda del color del servicio */}
      <section className={`rs-band ${styles.hero}`}>
        <div className={styles.heroInner}>
          <div className={styles.heroTexto}>
            <nav aria-label="Ruta de navegación" className={styles.crumb}>
              <ol>
                <li>
                  <Link href="/servicios">Servicios</Link>
                </li>
                <li aria-current="page">
                  <ChevronRight size={18} aria-hidden="true" />
                  <span>{s.nombre}</span>
                </li>
              </ol>
            </nav>
            <h1 className={`rs-h1 ${styles.h1}`}>{s.titulo}</h1>
            <p className={styles.bajada}>{s.bajada}</p>
            <p className={styles.precio}>
              <strong>{s.precio}</strong>
              <span className="rs-note">{s.precioNota}</span>
            </p>
            <div className={styles.ctas}>
              <WhatsAppCta
                location={`servicio-${s.slug}`}
                message={s.ctaMsg}
                className={`rs-btn rs-btn--primary rs-btn--lg ${styles.btnClaro}`}
              >
                Cotizar por WhatsApp
              </WhatsAppCta>
              <Link href="/auditoria-gratis" className={`rs-btn rs-btn--ghost rs-btn--lg ${styles.btnBorde}`}>
                Auditoría gratis primero
              </Link>
            </div>
          </div>

          <KiwiScene className={styles.escena}>
            {s.escena.map((c) => (
              <img
                key={c.kiwi}
                src={c.kiwi}
                alt=""
                aria-hidden="true"
                className={`${styles.capa} rs-layer`}
                style={{ '--depth': c.depth, left: `${c.x}%`, top: `${c.y}%`, width: `${c.w}%` } as CSSProperties}
                width={160}
                height={160}
                decoding="async"
              />
            ))}
            <img
              src={s.kiwi}
              alt=""
              aria-hidden="true"
              className={styles.kiwiMain}
              width={420}
              height={420}
              fetchPriority="high"
            />
            <span className={`${styles.sello} rs-layer`} aria-hidden="true">
              <span className="rs-tag rs-tag--claro">{s.sello}</span>
            </span>
          </KiwiScene>
        </div>
      </section>

      {s.orden.map((b, i) => bloques[b](i === 0))}

      {/* Cierre: banda del color del servicio con su kiwi */}
      <section className={`rs-band ${styles.final}`}>
        <div className={styles.finalInner}>
          <div className={styles.finalTexto}>
            <h2 className="rs-h2 reveal">{s.cierre.titulo}</h2>
            <p className="reveal reveal--delay-1">
              Cuéntanos qué necesitas por WhatsApp. Te respondemos en menos de 2 horas con una propuesta clara.
            </p>
            <WhatsAppCta
              location={`servicio-${s.slug}-final`}
              message={s.ctaMsg}
              className={`rs-btn rs-btn--primary rs-btn--lg ${styles.btnClaro}`}
            >
              Escribir por WhatsApp
            </WhatsAppCta>
          </div>
          <img
            src={s.cierre.kiwi}
            alt=""
            aria-hidden="true"
            className={styles.finalKiwi}
            width={260}
            height={260}
            loading="lazy"
            decoding="async"
          />
          <nav aria-label="Otros servicios" className={styles.otros}>
            <p className="rs-note">O mira los otros servicios</p>
            <ul>
              {SERVICIOS.filter((o) => o.slug !== s.slug).map((o) => (
                <li key={o.slug}>
                  <a href={`/servicios/${o.slug}`}>{o.nombre}</a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </section>
    </main>
  )
}
