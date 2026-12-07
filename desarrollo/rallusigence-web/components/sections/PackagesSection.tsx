'use client'

import { useEffect, useRef } from 'react'
import PackagesGrid from '@/components/sections/PackagesGrid'
import { trackServiceView } from '@/lib/analytics'
import styles from './PackagesSection.module.css'

export default function PackagesSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const hasTrackedView = useRef(false)

  useEffect(() => {
    if (!sectionRef.current) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasTrackedView.current) {
            trackServiceView()
            hasTrackedView.current = true
            observer.disconnect()
          }
        })
      },
      { threshold: 0.3, rootMargin: '0px 0px -100px 0px' }
    )

    observer.observe(sectionRef.current)

    return () => observer.disconnect()
  }, [])

  return (
    <section
      id="paquetes"
      aria-labelledby="paquetes-title"
      className={`${styles.section} rs-band rs-band--soft rs-seam`}
      ref={sectionRef}
    >
      <span className="rs-tag rs-tag--seam" aria-hidden="true">Desde $6,000 MXN</span>
      <div className="section-wrapper section-wrapper--loose">
        <div className={styles.titleWrap}>
          <h2 id="paquetes-title" className="rs-h2 reveal">
            Elige tu paquete. El precio ya está publicado.
          </h2>
          <p className={`${styles.lead} reveal reveal--delay-1`}>
            Cada paquete incluye todo lo del anterior y suma lo suyo. El sitio queda en tus cuentas desde el primer día.
          </p>
        </div>

        <PackagesGrid position="packages" />

        <p className={`rs-note ${styles.comparar}`}>
          ¿Dudas entre nosotros, una agencia, Wix o un freelancer?{' '}
          <a href="#comparativa">Mira la comparación completa</a>.
        </p>
      </div>
    </section>
  )
}
