'use client'

import Link from 'next/link'
import { trackCtaClick, trackWhatsAppClick } from '@/lib/analytics'
import { waLink } from '@/lib/contacto'
import KiwiMascot from '@/components/ui/KiwiMascot'
import Magnetic from '@/components/ui/Magnetic'
import KiwiScene from '@/components/ui/KiwiScene'
import DashArrow from '@/components/ui/DashArrow'
import { preload } from 'react-dom'
import { nosotros } from '@/lib/content/nosotros'
import { DEMOS } from '@/lib/content/demos'
import styles from './HeroSection.module.css'

const NEGOCIOS = nosotros.cifras.find((c) => c.etiqueta.startsWith('negocios'))?.valor ?? '66'
const FUNDACION = nosotros.cifras.find((c) => c.etiqueta.startsWith('año de fundación'))?.valor ?? '2015'

// Demo real que se muestra en el "escenario" del hero (Sprint B: mockups reales en vez de orbes + shader).
const DEMO_HERO = DEMOS.find((d) => d.slug === 'restaurante-delivery') ?? DEMOS[0]
// Versiones ligeras generadas con sharp para el escenario (el LCP es esta imagen): 880 px desktop, 560 px móvil, 220 px teléfono
const HERO_SHOT = '/portafolio/demos/restaurante-delivery-hero.webp'
const HERO_SHOT_SM = '/portafolio/demos/restaurante-delivery-hero-sm.webp'
const HERO_PHONE = '/portafolio/demos/restaurante-delivery-hero-phone.webp'

export default function HeroSection() {
  preload(HERO_SHOT, { as: 'image', fetchPriority: 'high', imageSrcSet: `${HERO_SHOT_SM} 560w, ${HERO_SHOT} 880w`, imageSizes: '(max-width: 767px) 82vw, 40vw' })
  return (
    <section id="inicio" className={styles.hero}>
      <div className={styles.inner}>
        <div className={styles.content}>
          <h1 className={`rs-display ${styles.h1}`}>
            Tu negocio en internet en <em>3 días</em>.
          </h1>

          <p className={`${styles.subtitle}`}>
            Sitio web profesional hecho con IA y revisado por especialistas. Precio fijo de $6,000 a $20,000 MXN, y el sitio queda a tu nombre desde el primer día.
          </p>

          <div className={`${styles.ctas}`}>
            <Magnetic>
              <Link
                href="/#paquetes"
                className="rs-btn rs-btn--primary rs-btn--lg"
                onClick={() => trackCtaClick('paquetes', 'hero', 'Ver paquetes')}
              >
                Ver paquetes
              </Link>
            </Magnetic>
            <Magnetic>
              <a
                href={waLink()}
                className="rs-btn rs-btn--ghost rs-btn--lg"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackWhatsAppClick('hero')}
              >
                Escríbenos por WhatsApp
              </a>
            </Magnetic>
          </div>

          <p className={`${styles.proof}`}>
            {NEGOCIOS} negocios mexicanos atendidos desde {FUNDACION}. Tres paquetes con el precio publicado.
          </p>
        </div>

        {/* Escena por capas: la demo real queda fija (es el LCP); el kiwi, la etiqueta y el rótulo
            se desplazan cada uno a su profundidad con el scroll y con el ratón. */}
        <KiwiScene className={styles.stage}>
          <div className={styles.laptop} aria-hidden="true">
            <div className={styles.laptopScreen}>
              <img
                src={HERO_SHOT}
                srcSet={`${HERO_SHOT_SM} 560w, ${HERO_SHOT} 880w`}
                sizes="(max-width: 767px) 82vw, 40vw"
                alt=""
                width={880}
                height={550}
                className={styles.shot}
                fetchPriority="high"
                decoding="async"
              />
            </div>
            <div className={styles.laptopBase} />
          </div>
          <div className={`${styles.phone} rs-layer`} aria-hidden="true">
            <img
              src={HERO_PHONE}
              alt=""
              width={220}
              height={476}
              className={styles.shotPhone}
              loading="lazy"
              decoding="async"
            />
          </div>
          <img
            src="/assets/kiwis/kiwi-smartphone.svg"
            alt=""
            aria-hidden="true"
            className={`${styles.avion} rs-layer`}
            width={96}
            height={96}
            loading="lazy"
            decoding="async"
          />
          <span className={`${styles.kiwiCapa} rs-layer`}>
            <KiwiMascot className={styles.kiwiLayer} />
          </span>
          <span className={`${styles.sello} rs-layer`} aria-hidden="true">
            <span className="rs-tag rs-tag--claro rs-tag--derecha">Listo en 3 días</span>
          </span>
          <p className={`${styles.stageCaption} rs-layer`}>
            <DashArrow forma="sube" className={`${styles.flecha} rs-arrow--siempre`} />
            <span className="rs-note">
              Demo real: <strong>{DEMO_HERO.nombre}</strong>
            </span>
          </p>
        </KiwiScene>
      </div>
    </section>
  )
}
