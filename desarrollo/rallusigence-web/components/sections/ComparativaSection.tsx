'use client'

import { useState } from 'react'
import { columnas, filas, nota } from '@/lib/content/comparativa'
import styles from './ComparativaSection.module.css'

// Tabla comparativa real (<table> con scope). En móvil se apila por criterio
// con CSS puro: cada celda muestra su encabezado vía data-col.
// Se muestran las 4 filas que deciden la compra; las demás quedan en el HTML (hidden) y se abren con un botón.
const CLAVE = 4

export default function ComparativaSection() {
  const [abierta, setAbierta] = useState(false)
  const resto = filas.length - CLAVE
  return (
    <section id="comparativa" aria-labelledby="comparativa-title" className={`${styles.section} rs-seam`}>
      <span className="rs-tag rs-tag--seam rs-tag--derecha rs-tag--fin" aria-hidden="true">Frente a 3 alternativas</span>
      <div className="section-wrapper">
        <div className={styles.head}>
          <h2 id="comparativa-title" className="rs-h2 reveal reveal--wipe">
            Rallusigence vs. las otras opciones
          </h2>
          <p className={`${styles.lead} reveal reveal--delay-1`}>
            Entregamos en días hábiles contados y con el precio a la vista. El código, el dominio y el hosting
            quedan en tus cuentas, así que puedes irte cuando quieras.
          </p>
        </div>

        <div className={`${styles.tableWrap} reveal reveal--delay-2`}>
          <table className={styles.table}>
            <caption className="sr-only">
              Comparación de precio, tiempo, propiedad y soporte entre Rallusigence, agencia tradicional, Wix y freelancer
            </caption>
            <thead>
              <tr>
                <th scope="col" className={styles.thCriterio}>Criterio</th>
                {columnas.map((c, i) => (
                  <th
                    key={c}
                    scope="col"
                    className={`${styles.th} ${i === 0 ? styles.thNos : ''}`}
                  >
                    {c}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filas.map((f, n) => (
                <tr key={f.criterio} hidden={n >= CLAVE && !abierta}>
                  <th scope="row" className={styles.criterio}>{f.criterio}</th>
                  {f.valores.map((v, i) => (
                    <td
                      key={i}
                      data-col={columnas[i]}
                      className={`${styles.td} ${i === 0 ? styles.tdNos : ''}`}
                    >
                      {v}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {resto > 0 && (
          <button
            type="button"
            className={styles.masFilas}
            aria-expanded={abierta}
            onClick={() => setAbierta((v) => !v)}
          >
            {abierta ? 'Ver solo lo esencial' : `Ver los otros ${resto} criterios`}
          </button>
        )}

        <p className={`${styles.nota} reveal`}>{nota}</p>
      </div>
    </section>
  )
}
