'use client'

import { useState } from 'react'
import Link from 'next/link'
import { TESTIMONIOS, destacados } from '@/lib/content/testimonios'
import { nosotros } from '@/lib/content/nosotros'
import styles from './TestimonialsSection.module.css'

const negocios = nosotros.cifras.find((c) => c.etiqueta.startsWith('negocios'))?.valor ?? '66'
const fundacion = nosotros.cifras.find((c) => c.etiqueta.startsWith('año de fundación'))?.valor ?? '2015'

export default function TestimonialsSection() {
  const list = destacados
    .map((id) => TESTIMONIOS.find((t) => t.id === id))
    .filter((t): t is NonNullable<typeof t> => Boolean(t))

  const [destacado, ...resto] = list
  // En móvil se muestran la destacada y 3 más; el resto queda en el HTML y se abre con un botón
  const VISIBLES = 3
  const [abierta, setAbierta] = useState(false)

  return (
    <section id="testimonios" aria-labelledby="testimonios-title" className={`${styles.section} rs-band rs-seam`}>
      <span className="rs-tag rs-tag--claro rs-tag--seam" aria-hidden="true">{negocios} negocios desde {fundacion}</span>
      <div className="section-wrapper section-wrapper--loose">
        <div className={styles.layout}>
          <div className={styles.intro}>
            <h2 id="testimonios-title" className="rs-h2 reveal">
              Lo que dicen los negocios que ya tienen sitio
            </h2>
            <p className={`${styles.subtitle} reveal reveal--delay-1`}>
              Estas son sus palabras, con el nombre de quien las dijo y el giro de su negocio.
            </p>
            <Link href="/portafolio" className={`${styles.introLink} reveal reveal--delay-2`}>
              Ver los proyectos
            </Link>
            <img
              src="/assets/kiwis/kiwi-traje.svg"
              alt=""
              aria-hidden="true"
              className={styles.kiwiTraje}
              width={132}
              height={132}
              loading="lazy"
              decoding="async"
            />
          </div>

          <div className={styles.derecha}>
          {destacado && (
            <figure className={`${styles.destacado} reveal`}>
              <blockquote>
                <p>{destacado.cita}</p>
              </blockquote>
              <figcaption>
                <img src={destacado.kiwi} alt="" aria-hidden="true" width={64} height={64} loading="lazy" decoding="async" />
                <span>
                  <strong>{destacado.nombre}</strong>
                  {destacado.negocio}, {destacado.giro.charAt(0).toLowerCase() + destacado.giro.slice(1)}
                </span>
              </figcaption>
            </figure>
          )}
          {/* El resto no son tarjetas: citas en Playfair separadas por pespunte, en dos columnas desiguales */}
          <ul className={styles.citas}>
            {resto.map((t, n) => (
              <li key={t.id} className={`${styles.cita} ${n >= VISIBLES && !abierta ? styles.plegada : ''}`}>
                <figure>
                  <blockquote>
                    <p>{t.cita}</p>
                  </blockquote>
                  <figcaption>
                    <img src={t.kiwi} alt="" aria-hidden="true" width={44} height={44} loading="lazy" decoding="async" />
                    <span>
                      <strong>{t.nombre}</strong>
                      {t.negocio}, {t.giro.charAt(0).toLowerCase() + t.giro.slice(1)}
                      {t.casoSlug && (
                        <Link href={`/portafolio#caso-${t.casoSlug}`} className={styles.citaLink}>
                          Ver el proyecto
                        </Link>
                      )}
                    </span>
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
          {resto.length > VISIBLES && (
            <button
              type="button"
              className={styles.masCitas}
              aria-expanded={abierta}
              onClick={() => setAbierta((v) => !v)}
            >
              {abierta ? 'Ver menos testimonios' : `Ver los otros ${resto.length - VISIBLES} testimonios`}
            </button>
          )}
          </div>
        </div>
      </div>
    </section>
  )
}
