import styles from './page.module.css'
import { EMAIL } from '@/lib/contacto'

export default function AvisoDePrivacidad() {
  return (
    <main id="main" className={styles.page}>
      <header className={`rs-band rs-band--soft ${styles.cabecera}`}>
        <div className={styles.container}>
          <h1 className="rs-h1">Aviso de privacidad</h1>
        </div>
      </header>
      <div className={`rs-seam ${styles.cuerpo}`}>
        <p className="rs-tag rs-tag--seam rs-tag--fin rs-tag--derecha">Actualizado en mayo de 2026</p>
        <article className={`${styles.container} ${styles.content}`}>

          <section className={styles.section}>
            <h2 className="rs-h3">Responsable del tratamiento</h2>
            <p>
              Rallusigence es operado por un grupo de profesionistas independientes
              con sede en Tizayuca, Hidalgo, México. Para ejercer tus derechos o
              cualquier consulta, escríbenos a: <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.
            </p>
          </section>

          <section className={styles.section}>
            <h2 className="rs-h3">Datos que recopilamos</h2>
            <p>
              Al llenar nuestro formulario de contacto recopilamos: nombre completo,
              tipo de negocio y número de WhatsApp.
            </p>
          </section>

          <section className={styles.section}>
            <h2 className="rs-h3">Finalidad del tratamiento</h2>
            <p>
              Los datos se usan exclusivamente para contactarte y darte seguimiento
              a tu solicitud de auditoría o presupuesto. No los compartimos con
              terceros ni los usamos para publicidad.
            </p>
          </section>

          <section className={styles.section}>
            <h2 className="rs-h3">Derechos ARCO</h2>
            <p>
              Tienes derecho de acceso, rectificación, cancelación u oposición de
              tus datos. Escríbenos para ejercerlos.
            </p>
          </section>

          <section className={styles.section}>
            <h2 className="rs-h3">Cambios a este aviso</h2>
            <p>
              Podemos actualizar este aviso. La fecha de última actualización
              siempre estará indicada arriba.
            </p>
          </section>
        </article>
      </div>
    </main>
  )
}