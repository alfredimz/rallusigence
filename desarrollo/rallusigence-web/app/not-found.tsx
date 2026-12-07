import Link from 'next/link'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import KiwiScene from '@/components/ui/KiwiScene'
import styles from './not-found.module.css'

export default function NotFound() {
  return (
    <>
      <Header />
      <main id="main" className={`rs-band ${styles.page}`}>
        <div className={styles.container}>
          <div className={styles.content}>
            <h1 className="rs-display">Página <em>no encontrada</em></h1>

            <p className={styles.description}>
              La página que buscas no existe o fue movida.
            </p>

            <div className={styles.acciones}>
              <Link href="/" className={`rs-btn rs-btn--lg ${styles.cta}`}>
                Volver al inicio
              </Link>
              <Link href="/paquetes" className={`rs-btn rs-btn--lg ${styles.ctaGhost}`}>
                Ver paquetes
              </Link>
            </div>
          </div>

          {/* Escena: el kiwi explorador busca la página con su linterna */}
          <KiwiScene className={styles.escena}>
            <div className={`${styles.numberBg} rs-layer`} aria-hidden="true">404</div>
            <img
              src="/assets/kiwis/kiwi-explorador.svg"
              alt=""
              aria-hidden="true"
              width={280}
              height={280}
              className={`${styles.kiwi} rs-layer`}
            />
            <img
              src="/assets/kiwis/kiwi-huellas.svg"
              alt=""
              aria-hidden="true"
              width={60}
              height={60}
              className={`${styles.huellas} rs-layer`}
            />
            <span className={`${styles.sello} rs-layer`} aria-hidden="true">
              <span className="rs-tag rs-tag--claro">Por aquí no era</span>
            </span>
          </KiwiScene>
        </div>
      </main>
      <Footer />
    </>
  )
}
