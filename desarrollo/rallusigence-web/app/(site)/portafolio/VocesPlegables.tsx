'use client'

import { useState } from 'react'
import type { Testimonio } from '@/lib/content/testimonios'
import styles from './page.module.css'

const minuscula = (s: string) => s.charAt(0).toLowerCase() + s.slice(1)

export function Autor({ t, tam }: { t: Testimonio; tam: number }) {
  return (
    <figcaption className={styles.autor}>
      <img src={t.kiwi} alt="" aria-hidden="true" width={tam} height={tam} loading="lazy" decoding="async" />
      <span>
        <strong>{t.nombre}</strong>
        {t.negocio}, {minuscula(t.giro)}
        {t.casoSlug && (
          <a href={`#caso-${t.casoSlug}`} className={styles.autorLink}>
            Ver el proyecto<span className="sr-only"> de {t.negocio}</span>
          </a>
        )}
      </span>
    </figcaption>
  )
}

// Las voces que van después de las dos de titular, en tres columnas.
// En celular solo se ven las primeras `visibles`; las demás quedan en el HTML con `hidden`
// y se abren con el botón (mismo patrón que ComparativaSection). En escritorio, y sin JavaScript,
// el CSS las muestra todas y esconde el botón.
export default function VocesPlegables({ columnas, visibles }: { columnas: Testimonio[][]; visibles: number }) {
  const [abierta, setAbierta] = useState(false)
  const total = columnas.reduce((n, col) => n + col.length, 0)
  const resto = total - visibles
  // lugar de la primera voz de cada columna en el orden de lectura de celular (columnas apiladas)
  const inicio = columnas.map((_, ci) => columnas.slice(0, ci).reduce((n, col) => n + col.length, 0))

  return (
    <>
      <div id="voces-lista" className={styles.voces}>
        {columnas.map((col, ci) => (
          <ul key={ci} className={styles.vocesCol}>
            {col.map((t, i) => {
              const plegada = inicio[ci] + i >= visibles
              return (
                <li key={t.id} className={plegada ? styles.vozPlegable : undefined} hidden={plegada && !abierta}>
                  <figure className={styles.voz}>
                    <blockquote>
                      <p>{t.cita}</p>
                    </blockquote>
                    <Autor t={t} tam={48} />
                  </figure>
                </li>
              )
            })}
          </ul>
        ))}
      </div>

      {resto > 0 && (
        <button
          type="button"
          className={styles.masVoces}
          aria-expanded={abierta}
          aria-controls="voces-lista"
          onClick={() => setAbierta((v) => !v)}
        >
          {abierta ? 'Ver solo los primeros testimonios' : `Ver los otros ${resto} testimonios`}
        </button>
      )}
    </>
  )
}
