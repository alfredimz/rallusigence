'use client'

import { useEffect, useRef, type ReactNode } from 'react'

interface KiwiSceneProps {
  children: ReactNode
  className?: string
}

// Escena por capas (herencia de las escenas con data-depth de los sitios Apterynet v2).
// El desplazamiento con el scroll es CSS puro (taller.css → .rs-layer). Aquí solo se añade
// el del ratón, y solo donde hay puntero fino y el usuario no pidió menos movimiento.
export default function KiwiScene({ children, className = '' }: KiwiSceneProps) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let frame = 0
    // El rectángulo se mide al entrar el puntero, no en cada fotograma (evita forzar layout al mover el ratón)
    let r = el.getBoundingClientRect()
    const onEnter = () => { r = el.getBoundingClientRect() }
    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const mx = ((e.clientX - r.left) / r.width - 0.5) * 2
        const my = ((e.clientY - r.top) / r.height - 0.5) * 2
        el.style.setProperty('--mx', mx.toFixed(3))
        el.style.setProperty('--my', my.toFixed(3))
      })
    }
    const onLeave = () => {
      cancelAnimationFrame(frame)
      el.style.setProperty('--mx', '0')
      el.style.setProperty('--my', '0')
    }
    el.addEventListener('pointerenter', onEnter)
    el.addEventListener('pointermove', onMove)
    el.addEventListener('pointerleave', onLeave)
    return () => {
      cancelAnimationFrame(frame)
      el.removeEventListener('pointerenter', onEnter)
      el.removeEventListener('pointermove', onMove)
      el.removeEventListener('pointerleave', onLeave)
    }
  }, [])

  return (
    <div ref={ref} className={`rs-scene ${className}`}>
      {children}
    </div>
  )
}
