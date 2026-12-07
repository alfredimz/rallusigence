'use client'

import { useRef } from 'react'
import type { Demo } from '@/lib/content/demos'
import WhatsAppCta from '@/components/ui/WhatsAppCta'
import styles from './DemoVer.module.css'

// Vista grande de una demo: la captura de escritorio y la de celular completas, con su descripción.
// Se abre desde la captura de la tarjeta. Usa <dialog> nativo (foco atrapado y Escape sin JS propio).
export default function DemoVer({ demo }: { demo: Demo }) {
  const ref = useRef<HTMLDialogElement>(null)
  const tituloId = `ver-${demo.slug}-titulo`
  return (
    <>
      <button
        type="button"
        className={styles.abrir}
        aria-label={`Ver en grande la demo ${demo.nombre}`}
        onClick={() => ref.current?.showModal()}
      />
      <dialog
        ref={ref}
        className={styles.dialogo}
        aria-labelledby={tituloId}
        onClick={(e) => { if (e.target === ref.current) ref.current?.close() }}
      >
        <div className={styles.caja}>
          <div className={styles.cabecera}>
            <div>
              <h3 id={tituloId} className={styles.nombre}>{demo.nombre}</h3>
              <p className={`rs-note ${styles.giro}`}>{demo.giro}</p>
            </div>
            <form method="dialog">
              <button className={styles.cerrar}>Cerrar</button>
            </form>
          </div>
          <div className={styles.capturas}>
            <img src={demo.imagen} alt={`Demo ${demo.nombre} en computadora`} width={1440} height={900} loading="lazy" decoding="async" className={styles.escritorio} />
            <img src={demo.imagenMobile} alt={`Demo ${demo.nombre} en celular`} width={390} height={844} loading="lazy" decoding="async" className={styles.celular} />
          </div>
          <p className={styles.descripcion}>{demo.descripcion}</p>
          <ul className={styles.destacados}>
            {demo.destacados.map((d) => (
              <li key={d}>{d}</li>
            ))}
          </ul>
          <WhatsAppCta
            location="portafolio-demo-vista"
            message={`Hola, me interesa un sitio como la demo de ${demo.nombre}`}
            className={`rs-btn rs-btn--primary ${styles.cta}`}
          >
            Quiero uno así
          </WhatsAppCta>
        </div>
      </dialog>
    </>
  )
}
