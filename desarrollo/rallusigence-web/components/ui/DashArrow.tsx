// Flecha punteada curva, dibujada como las de las infografías de Apterynet.
// `forma` elige el trazo; el color viene de `color` en CSS (currentColor).
const FORMAS = {
  // de arriba-izquierda hacia abajo-derecha, panza hacia abajo
  baja: { d: 'M6 8 C 26 62, 78 78, 132 58', punta: 'M118 50 L134 58 L122 72', w: 140, h: 84 },
  // de abajo-izquierda hacia arriba-derecha, panza hacia arriba
  sube: { d: 'M6 76 C 30 18, 84 6, 132 26', punta: 'M120 12 L134 26 L118 36', w: 140, h: 84 },
  // gancho corto hacia abajo (para apilar en móvil)
  gancho: { d: 'M30 4 C 4 26, 8 58, 34 74', punta: 'M18 66 L35 75 L36 56', w: 56, h: 84 },
  // gancho espejo
  ganchoInv: { d: 'M26 4 C 52 26, 48 58, 22 74', punta: 'M38 66 L21 75 L20 56', w: 56, h: 84 },
} as const

interface DashArrowProps {
  forma?: keyof typeof FORMAS
  className?: string
}

export default function DashArrow({ forma = 'baja', className = '' }: DashArrowProps) {
  const f = FORMAS[forma]
  return (
    <svg
      className={`rs-arrow ${className}`}
      viewBox={`0 0 ${f.w} ${f.h}`}
      width={f.w}
      height={f.h}
      aria-hidden="true"
      focusable="false"
    >
      <path className="rs-arrow__trazo" d={f.d} />
      <path d={f.punta} />
    </svg>
  )
}
