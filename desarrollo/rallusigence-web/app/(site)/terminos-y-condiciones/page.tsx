import styles from './page.module.css'

export default function TerminosYCondiciones() {
  return (
    <main id="main" className={styles.page}>
      <header className={`rs-band rs-band--soft ${styles.cabecera}`}>
        <div className={styles.container}>
          <h1 className="rs-h1">Términos y condiciones</h1>
        </div>
      </header>
      <div className={`rs-seam ${styles.cuerpo}`}>
        <p className="rs-tag rs-tag--seam rs-tag--fin rs-tag--derecha">Actualizado en mayo de 2026</p>
        <article className={`${styles.container} ${styles.content}`}>

          <section className={styles.section}>
            <h2 className="rs-h3">Servicios</h2>
            <p>
              Rallusigence ofrece servicios de desarrollo de sitios web y consultoría
              digital. Todos los precios son en pesos mexicanos (MXN) e incluyen IVA
              en el caso de que aplique.
            </p>
          </section>

          <section className={styles.section}>
            <h2 className="rs-h3">Forma de pago</h2>
            <p>
              Aceptamos pagos por retiro sin tarjeta en cajero automático. Al realizar
              el pago del 50% inicial, confirmas el inicio del proyecto. El 50% restante
              se liquida al momento de la entrega.
            </p>
          </section>

          <section className={styles.section}>
            <h2 className="rs-h3">Entregas y plazos</h2>
            <p>
              Los tiempos de entrega indicados (3, 7 o 12 días hábiles) son estimados
              bajo condiciones normales. Pueden variar si el cliente demora en
              proporcionar materiales o aprobaciones.
            </p>
          </section>

          <section className={styles.section}>
            <h2 className="rs-h3">Propiedad del sitio</h2>
            <p>
              Al liquidar el proyecto en su totalidad, el código, el dominio y el
              hosting son 100% propiedad del cliente. Rallusigence no retiene
              ningún derecho.
            </p>
          </section>

          <section className={styles.section}>
            <h2 className="rs-h3">Garantía</h2>
            <p>
              Si el sitio entregado no cumple con lo acordado en el brief inicial,
              realizamos correcciones sin costo antes del pago final.
            </p>
          </section>

          <section className={styles.section}>
            <h2 className="rs-h3">Forma de operar</h2>
            <p>
              Operamos como grupo de profesionistas independientes. Los pagos son
              transacciones directas entre partes, por retiro sin tarjeta en cajero automático.
            </p>
          </section>

          <section className={styles.section}>
            <h2 className="rs-h3">Contacto</h2>
            <p>
              Para cualquier duda, escríbenos por WhatsApp o al correo indicado
              en nuestro sitio.
            </p>
          </section>
        </article>
      </div>
    </main>
  )
}