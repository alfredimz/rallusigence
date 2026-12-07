import KiwiScene from '@/components/ui/KiwiScene'
import DashArrow from '@/components/ui/DashArrow'
import styles from './ProcessSection.module.css'

// El proceso como infografía (herencia directa de la escena "Escuchamos tus ideas" de Apterynet):
// números grandes de tamaño desigual, un kiwi por paso, rótulos manuscritos y flechas punteadas.
// Sin JS propio: el desplazamiento de las capas es CSS (.rs-layer) y el del ratón lo pone KiwiScene.
const steps = [
  {
    kiwi: '/assets/kiwis/kiwi-whatsapp.svg',
    size: 104,
    depth: 0.5,
    title: 'Escríbenos',
    description: 'Mándanos un mensaje por WhatsApp o llena el formulario.',
    time: 'te respondemos en menos de 2 horas',
  },
  {
    kiwi: '/assets/kiwis/kiwi-moneda.svg',
    size: 76,
    depth: 0.85,
    title: 'Pagas el 50%',
    description: 'Desde la app de tu banco generas un código para retirar efectivo sin tarjeta y nos lo compartes. Lo cobramos en el cajero y en ese momento arrancamos.',
    time: 'el mismo día',
  },
  {
    kiwi: '/assets/kiwis/kiwi-director.svg',
    size: 124,
    depth: 0.35,
    title: 'Construimos',
    description: 'Con IA y experiencia armamos tu sitio mientras tú sigues atendiendo tu negocio. Te mandamos avances.',
    time: 'de 3 a 12 días hábiles',
  },
  {
    kiwi: '/assets/kiwis/kiwi-caja.svg',
    size: 88,
    depth: 0.7,
    title: 'Te entregamos todo',
    description: 'El sitio va a tu hosting, el dominio queda en tus cuentas y recibes el código completo. Pagas el 50% restante.',
    time: 'el día de la entrega',
  },
]

const FLECHAS = ['baja', 'gancho', 'sube'] as const

export default function ProcessSection() {
  return (
    <section id="como-funciona" aria-labelledby="proceso-title" className={`${styles.section} rs-seam`}>
      <span className="rs-tag rs-tag--seam" aria-hidden="true">4 pasos, todo por WhatsApp</span>
      <div className="section-wrapper section-wrapper--loose">
        <h2 id="proceso-title" className={`rs-h2 reveal ${styles.titulo}`}>
          Así cerramos el trato y te entregamos el sitio.
        </h2>

        <KiwiScene className={styles.escena}>
          <ol className={styles.pasos}>
            {steps.map((step, i) => (
              <li key={step.title} className={styles.paso}>
                <div
                  className={`${styles.figura} rs-layer`}
                  style={{ '--depth': step.depth } as React.CSSProperties}
                >
                  <span className="rs-num" style={{ '--size': `${step.size}px` } as React.CSSProperties}>
                    {i + 1}
                  </span>
                  <img
                    src={step.kiwi}
                    alt=""
                    aria-hidden="true"
                    className={styles.kiwi}
                    width={132}
                    height={132}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className={styles.texto}>
                  <h3 className={`rs-hand ${styles.rotulo}`}>{step.title}</h3>
                  <p className={styles.desc}>{step.description}</p>
                  <p className={`rs-note ${styles.tiempo}`}>{step.time}</p>
                </div>
                {i < steps.length - 1 && (
                  <DashArrow forma={FLECHAS[i]} className={styles.flecha} />
                )}
              </li>
            ))}
          </ol>
        </KiwiScene>
      </div>
    </section>
  )
}
