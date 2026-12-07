import { Search, ListOrdered, FileText } from 'lucide-react'
import AuditoriaForm from '@/components/ui/AuditoriaForm'
import KiwiScene from '@/components/ui/KiwiScene'
import DashArrow from '@/components/ui/DashArrow'
import styles from './page.module.css'

const BENEFICIOS = [
  { Icono: Search, texto: '5 problemas específicos de tu negocio' },
  { Icono: ListOrdered, texto: 'Solución paso a paso para cada uno' },
  { Icono: FileText, texto: 'Presupuesto personalizado sin compromiso' },
]

export default function AuditoriaGratis() {
  return (
    <div className={styles.page}>
      {/* Hero: el kiwi de la lupa revisa tu negocio; el formulario va al lado, sobre la misma banda */}
      <section className={`rs-band ${styles.hero}`}>
        <div className={styles.container}>
          <div className={styles.copy}>
            <div className={styles.titulo}>
              <h1 className="rs-display">
                Auditoría digital <em>gratis</em> para tu negocio
              </h1>
              <p className={styles.subtitle}>
                Revisamos tu web, redes y Google. Detectamos exactamente qué te está costando clientes.
              </p>
            </div>

            {/* Beneficios */}
            <ul className={styles.benefits}>
              {BENEFICIOS.map(({ Icono, texto }) => (
                <li key={texto} className={styles.benefit}>
                  <Icono size={22} strokeWidth={2} className={styles.benefitIcon} aria-hidden="true" />
                  <span>{texto}</span>
                </li>
              ))}
            </ul>

            <KiwiScene className={styles.escena}>
              <img
                src="/assets/kiwis/kiwi-lupa.svg"
                alt=""
                aria-hidden="true"
                className={`${styles.lupa} rs-layer`}
                width={300}
                height={300}
              />
              <img
                src="/assets/kiwis/kiwi-lentes.svg"
                alt=""
                aria-hidden="true"
                className={`${styles.tablet} rs-layer`}
                width={150}
                height={150}
              />
              <p className={`${styles.nota} rs-layer`} aria-hidden="true">
                <span className="rs-note">llena el formulario y te escribimos</span>
                <DashArrow forma="sube" className={styles.flecha} />
              </p>
            </KiwiScene>
          </div>

          {/* Formulario principal */}
          <div className={styles.formSection}>
            <span className={`rs-tag ${styles.formTag}`} aria-hidden="true">Gratis y sin compromiso</span>
            <AuditoriaForm />
          </div>
        </div>
      </section>

      {/* Prueba social */}
      <section className={`rs-band rs-band--soft ${styles.social}`}>
        <div className={styles.socialInner}>
          <img
            src="/assets/kiwis/kiwi-lentes.svg"
            alt=""
            aria-hidden="true"
            width={120}
            height={120}
            loading="lazy"
            decoding="async"
            className={styles.socialKiwi}
          />
          <p className={styles.socialText}>
            Auditoría real hecha por especialistas con IA. El reporte es tuyo, decidas trabajar con nosotros o no.
          </p>
        </div>
      </section>
    </div>
  )
}
