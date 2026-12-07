import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import WhatsAppCta from '@/components/ui/WhatsAppCta'
import ConfettiBurst from '@/components/ui/ConfettiBurst'
import KiwiScene from '@/components/ui/KiwiScene'
import styles from './page.module.css'

export default function Gracias() {

  return (
    <main id="main" className={`rs-band ${styles.page}`}>
      <div className={styles.container}>
        <div className={styles.content}>
          <h1 className="rs-display">Solicitud <em>recibida</em></h1>

          <p className={styles.description}>
            Te contactamos en menos de 24 horas por WhatsApp o email.
          </p>

          {/* CTA principal */}
          <WhatsAppCta
            location="gracias"
            message="Hola Rallusigence, acabo de solicitar mi auditoría gratuita"
            className={`rs-btn rs-btn--lg ${styles.cta}`}
          >
            Escribir por WhatsApp ahora
          </WhatsAppCta>

          {/* Link secundario */}
          <Link href="/" className={styles.backLink}>
            <ArrowLeft size={18} aria-hidden="true" />
            Volver al inicio
          </Link>
        </div>

        {/* Escena: el kiwi sale de la bolsa con tu solicitud */}
        <KiwiScene className={styles.escena}>
          <span className={`${styles.iconWrap} rs-layer`}>
            <img
              src="/assets/kiwis/kiwi-sorpresa.svg"
              alt=""
              aria-hidden="true"
              width={300}
              height={300}
              className={styles.icon}
            />
            <ConfettiBurst />
          </span>
          <img
            src="/assets/kiwis/kiwi-cartero.svg"
            alt=""
            aria-hidden="true"
            width={130}
            height={130}
            className={`${styles.cartero} rs-layer`}
          />
          <span className={`${styles.sello} rs-layer`} aria-hidden="true">
            <span className="rs-tag rs-tag--claro rs-tag--derecha">Ya la tenemos</span>
          </span>
        </KiwiScene>
      </div>
    </main>
  )
}
