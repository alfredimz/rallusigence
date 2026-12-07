'use client'

import { useRef, useEffect } from 'react'
import { Check } from 'lucide-react'
import styles from './ServiceCard.module.css'

interface ServiceCardProps {
  id?: string
  icon?: React.ReactNode
  title: string
  description: string
  price: string
  delivery: string
  features: string[]
  cta?: string
  href?: string
  mascot?: string
  onCtaClick?: () => void
}

export default function ServiceCard({
  id,
  icon,
  title,
  description,
  price,
  delivery,
  features,
  cta = 'Quiero este paquete',
  href,
  mascot,
  onCtaClick
}: ServiceCardProps) {
  const cardRef = useRef<HTMLDivElement>(null)
  const priceRef = useRef<HTMLDivElement>(null)

  // Precio con conteo ascendente (odómetro) la primera vez que entra en viewport.
  // El HTML estático trae el precio final — sin JS no se pierde nada.
  useEffect(() => {
    const el = priceRef.current
    if (!el) return
    const match = price.match(/\$([\d,]+)/)
    if (!match) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const target = parseInt(match[1].replace(/,/g, ''), 10)
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries[0].isIntersecting) return
        io.disconnect()
        const start = performance.now()
        const duration = 900
        const tick = (now: number) => {
          const p = Math.min(1, (now - start) / duration)
          const eased = 1 - Math.pow(1 - p, 3)
          el.textContent = price.replace(match[1], Math.round(target * eased).toLocaleString('en-US'))
          if (p < 1) requestAnimationFrame(tick)
          else el.closest('.service-card')?.querySelector('.card-kiwi')?.classList.add('card-kiwi--nod')
        }
        requestAnimationFrame(tick)
      },
      { threshold: 0.4 }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [price])

  return (
    <div className={`service-card ${styles.card}`} ref={cardRef} id={id}>
      {mascot && (
        <img
          src={mascot}
          alt=""
          aria-hidden="true"
          className="card-kiwi"
          width={72}
          height={72}
          loading="lazy"
        />
      )}
      {icon && <div className={styles.icono}>{icon}</div>}

      <h3 className={styles.titulo}>{title}</h3>

      {/* El precio manda: es la promesa del sitio (precio publicado) */}
      <div ref={priceRef} className={styles.precio}>
        {price}
      </div>
      <p className={`rs-note ${styles.entrega}`}>listo en {delivery}</p>

      <p className={styles.descripcion}>{description}</p>

      <ul className={styles.lista}>
        {features.map((feature, index) => (
          <li key={index} className={feature.startsWith('Todo del paquete') ? styles.suma : undefined}>
            <Check size={16} className={styles.check} aria-hidden="true" />
            <span>{feature}</span>
          </li>
        ))}
      </ul>

      {/* CTA — siempre navega; onCtaClick solo trackea */}
      <a
        href={href || '/#contacto'}
        target={href ? '_blank' : undefined}
        rel={href ? 'noopener noreferrer' : undefined}
        onClick={onCtaClick}
        className={`rs-btn rs-btn--primary ${styles.cta}`}
      >
        {cta}
      </a>
    </div>
  )
}
