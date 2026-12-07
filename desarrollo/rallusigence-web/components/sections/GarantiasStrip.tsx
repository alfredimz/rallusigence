import { GARANTIAS } from '@/lib/content/garantias'
import styles from './GarantiasStrip.module.css'

interface GarantiasStripProps {
  // 'home' va pegado al hero, en banda clara; 'paquetes' va después de las cards, en banda profunda.
  variant?: 'home' | 'paquetes'
}

// Cinta de 4 garantías verificables. La primera va en grande, con su sello montado en el borde
// superior de la banda; las otras tres bajan en escalera y la última cuelga del borde inferior.
// Server component: sin JS.
export default function GarantiasStrip({ variant = 'home' }: GarantiasStripProps) {
  return (
    <section
      aria-label="Garantías de Rallusigence"
      className={`${styles.strip} rs-band ${variant === 'paquetes' ? styles.profunda : 'rs-band--soft'}`}
    >
      <ul className={styles.list}>
        {GARANTIAS.map((g, i) => (
          <li key={g.id} className={`${styles.item} reveal reveal--delay-${i + 1}`}>
            <img
              src={g.kiwi}
              alt=""
              aria-hidden="true"
              width={112}
              height={112}
              loading="lazy"
              decoding="async"
              className={styles.kiwi}
            />
            <div className={styles.text}>
              <p className={`rs-hand ${styles.title}`}>{g.titulo}</p>
              <p className={styles.desc}>{g.texto}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}
