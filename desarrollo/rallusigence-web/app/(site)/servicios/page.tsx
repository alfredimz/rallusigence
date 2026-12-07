import { ChevronRight } from 'lucide-react'
import { SERVICIOS } from '@/lib/servicios'
import styles from './page.module.css'

export const metadata = {
  title: 'Servicios — Rallusigence',
  description: 'Sitios web en 3 días, SEO, agentes de WhatsApp con IA, tiendas online, anuncios y automatización. Precios claros, todo queda en tus cuentas.',
  alternates: { canonical: 'https://rallusigence.net/servicios' },
  openGraph: {
    title: 'Servicios — Rallusigence',
    description: 'Todo lo que tu negocio necesita para vender en internet, hecho con IA supervisada por especialistas.',
    url: 'https://rallusigence.net/servicios',
    siteName: 'Rallusigence',
    locale: 'es_MX',
    type: 'website',
  },
}

export default function ServiciosPage() {
  return (
    <main id="main" className={styles.main}>
      <section className={`rs-band ${styles.hero}`}>
        <div className={styles.heroInner}>
          <div>
            <h1 className="rs-display">Servicios</h1>
            <p className={styles.bajada}>
              Cinco servicios para vender en internet. Los hacemos con IA supervisada por especialistas
              y todos siguen la misma regla: <strong>lo que construimos queda en tus cuentas.</strong>
            </p>
          </div>
          <img
            src="/assets/kiwis/kiwi-traje.svg"
            alt=""
            aria-hidden="true"
            className={styles.heroKiwi}
            width={220}
            height={300}
          />
        </div>
      </section>

      <section className={styles.listaSection}>
        <div className="section-wrapper">
          <ol className={styles.lista}>
            {SERVICIOS.map((s, i) => (
              <li key={s.slug} className={styles.fila} data-svc={s.slug}>
                <a href={`/servicios/${s.slug}`} className={styles.enlace}>
                  <img
                    src={s.kiwi}
                    alt=""
                    aria-hidden="true"
                    className={styles.kiwi}
                    width={170}
                    height={170}
                    loading={i > 1 ? 'lazy' : undefined}
                    decoding="async"
                  />
                  <div className={styles.texto}>
                    <h2 className={styles.nombre}>{s.nombre}</h2>
                    <p className={styles.desc}>{s.bajada}</p>
                    <span className={styles.ver}>
                      Ver {s.corto}
                      <ChevronRight size={18} aria-hidden="true" />
                    </span>
                  </div>
                  <p className={styles.precio}>
                    <strong>{s.precio}</strong>
                    <span className="rs-note">{s.precioNota}</span>
                  </p>
                </a>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </main>
  )
}
