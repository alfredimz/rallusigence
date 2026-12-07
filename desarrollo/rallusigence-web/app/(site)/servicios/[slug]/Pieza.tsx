import type { CSSProperties } from 'react'
import { Search } from 'lucide-react'
import type { Pieza } from '@/lib/servicios'
import KiwiScene from '@/components/ui/KiwiScene'
import DashArrow from '@/components/ui/DashArrow'
import c from './Pieza.module.css'

// La sección que solo tiene cada servicio. El contenido viene de lib/servicios.ts (pieza);
// aquí solo se decide cómo se dibuja cada tipo.
interface Props {
  pieza: Pieza
  primero: boolean
}

const profundidad = (d: number) => ({ '--depth': d }) as CSSProperties

function Kiwi({ src, className, depth, size = 160 }: { src: string; className: string; depth?: number; size?: number }) {
  return (
    <img
      src={src}
      alt=""
      aria-hidden="true"
      className={`${className} ${depth !== undefined ? 'rs-layer' : ''}`}
      style={depth !== undefined ? profundidad(depth) : undefined}
      width={size}
      height={size}
      loading="lazy"
      decoding="async"
    />
  )
}

export default function PiezaServicio({ pieza, primero }: Props) {
  const etiqueta = (claro = false) =>
    primero ? null : (
      <span className={`rs-tag rs-tag--seam ${claro ? 'rs-tag--claro' : ''}`} aria-hidden="true">
        {pieza.etiqueta}
      </span>
    )
  const aire = primero ? c.primero : ''

  switch (pieza.tipo) {
    // Diseño web: los cuatro oficios, sueltos sobre blanco, cada uno con su kiwi
    case 'oficios': {
      const flechas = ['baja', 'gancho', 'sube'] as const
      const fondos = [0.35, 0.8, 0.5, 0.95]
      return (
        <section className={`rs-seam ${c.oficios} ${aire}`}>
          {etiqueta()}
          <div className="section-wrapper">
            <h2 className={`rs-h2 reveal ${c.titulo}`}>{pieza.titulo}</h2>
            <p className={c.intro}>{pieza.intro}</p>
            <KiwiScene>
              <ul className={c.oficiosLista}>
                {pieza.oficios.map((o, i) => (
                  <li key={o.nombre} className={c.oficio}>
                    <div className={c.oficioFigura}>
                      <Kiwi src={o.kiwi} className={c.oficioKiwi} depth={fondos[i]} size={190} />
                    </div>
                    <div>
                      <h3 className={`rs-hand ${c.oficioNombre}`}>{o.nombre}</h3>
                      <p className={c.oficioHace}>{o.hace}</p>
                      <p className={`rs-note ${c.oficioVentajas}`}>{o.ventajas}</p>
                    </div>
                    {i < pieza.oficios.length - 1 && <DashArrow forma={flechas[i]} className={c.oficioFlecha} />}
                  </li>
                ))}
              </ul>
            </KiwiScene>
          </div>
        </section>
      )
    }

    // SEO: búsquedas trabajadas en 2016-2018 (histórico) y las tres clases de SEO
    case 'historial':
      return (
        <section className={`rs-seam ${c.historial} ${aire}`}>
          {etiqueta()}
          <div className="section-wrapper">
            <div className={c.histGrid}>
              <div>
                <h2 className={`rs-h2 reveal ${c.titulo}`}>{pieza.titulo}</h2>
                <p className={c.intro}>{pieza.intro}</p>
                <p className={`rs-note ${c.aviso}`}>{pieza.aviso}</p>
              </div>
              <KiwiScene className={c.busquedasEscena}>
                <ul className={c.busquedas}>
                  {pieza.trabajos.map((t, i) => (
                    <li key={t.cliente} className={`${c.busqueda} rs-layer`} style={profundidad([0.15, 0.35, 0.2, 0.4][i % 4])}>
                      <span className={c.barra}>
                        <Search size={20} aria-hidden="true" />
                        <span>{t.busqueda}</span>
                      </span>
                      <span className={`rs-note ${c.cliente}`}>sitio de {t.cliente}</span>
                    </li>
                  ))}
                </ul>
              </KiwiScene>
            </div>

            <div className={c.clases}>
              <h3 className={`rs-hand ${c.clasesTitulo}`}>{pieza.clasesTitulo}</h3>
              <dl className={c.clasesLista}>
                {pieza.clases.map((k, i) => (
                  <div key={k.nombre} className={c.clase}>
                    <dt>
                      <span className="rs-num" style={{ '--size': `${[58, 76, 64][i % 3]}px` } as CSSProperties} aria-hidden="true">
                        {i + 1}
                      </span>
                      <span className="rs-hand">{k.nombre}</span>
                    </dt>
                    <dd>{k.texto}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>
      )

    // Tienda online: la ruta del pedido, cuatro paradas en fila
    case 'ruta': {
      const tallas = [84, 60, 72, 96]
      return (
        <section className={`rs-seam ${c.ruta} ${aire}`}>
          {etiqueta()}
          <div className="section-wrapper">
            <h2 className={`rs-h2 reveal ${c.titulo}`}>{pieza.titulo}</h2>
            <p className={c.intro}>{pieza.intro}</p>
            <KiwiScene>
              <ol className={c.paradas}>
                {pieza.paradas.map((p, i) => (
                  <li key={p.rotulo} className={c.parada}>
                    <div className={`${c.paradaFigura} rs-layer`} style={profundidad([0.15, 0.3, 0.1, 0.25][i % 4])}>
                      <span className="rs-num" style={{ '--size': `${tallas[i % 4]}px` } as CSSProperties}>
                        {i + 1}
                      </span>
                      <Kiwi src={p.kiwi} className={c.paradaKiwi} size={130} />
                    </div>
                    <h3 className={`rs-hand ${c.paradaRotulo}`}>{p.rotulo}</h3>
                    <p className={c.paradaTexto}>{p.texto}</p>
                    {i < pieza.paradas.length - 1 && (
                      <DashArrow forma={i % 2 === 0 ? 'baja' : 'sube'} className={c.paradaFlecha} />
                    )}
                  </li>
                ))}
              </ol>
            </KiwiScene>
          </div>
        </section>
      )
    }

    // Anuncios: los dos lugares donde aparece el anuncio, dibujados
    case 'escaparates':
      return (
        <section className={`rs-band rs-band--soft rs-seam ${c.escaparates} ${aire}`}>
          {etiqueta()}
          <div className="section-wrapper">
            <h2 className={`rs-h2 reveal ${c.titulo}`}>{pieza.titulo}</h2>
            <p className={c.intro}>{pieza.intro}</p>

            <div className={c.vitrinas}>
              <figure className={c.vitrina}>
                <div className={c.pantalla} aria-hidden="true">
                  <span className={c.barra}>
                    <Search size={18} />
                    <span>{pieza.buscador.busqueda}</span>
                  </span>
                  <div className={`${c.resultado} ${c.resultadoAnuncio}`}>
                    <span className={c.marca}>Anuncio</span>
                    <strong>Tu negocio</strong>
                    <i /><i />
                  </div>
                  <div className={c.resultado}><i /><i /><i /></div>
                  <div className={c.resultado}><i /><i /></div>
                </div>
                <figcaption>
                  <h3 className={`rs-hand ${c.vitrinaRotulo}`}>{pieza.buscador.rotulo}</h3>
                  <p>{pieza.buscador.texto}</p>
                </figcaption>
              </figure>

              <DashArrow forma="sube" className={c.vitrinaFlecha} />

              <figure className={`${c.vitrina} ${c.vitrinaRed}`}>
                <div className={c.telefono} aria-hidden="true">
                  <div className={c.post}><span className={c.avatar} /><i /><i /></div>
                  <div className={`${c.post} ${c.postAnuncio}`}>
                    <span className={c.avatar} />
                    <strong>Tu negocio</strong>
                    <span className={c.marca}>Publicidad</span>
                    <span className={c.postImagen}>
                      <img src={pieza.red.kiwi} alt="" width={120} height={120} loading="lazy" decoding="async" />
                    </span>
                  </div>
                  <div className={c.post}><span className={c.avatar} /><i /></div>
                </div>
                <figcaption>
                  <h3 className={`rs-hand ${c.vitrinaRotulo}`}>{pieza.red.rotulo}</h3>
                  <p>{pieza.red.texto}</p>
                </figcaption>
              </figure>
            </div>

            <p className={c.notaCosida}>
              <span className={`rs-note ${c.notaTexto}`}>{pieza.nota}</span>
            </p>
          </div>
        </section>
      )

    // Automatización: un flujo dibujado como cadena en escalera
    case 'cadena':
      return (
        <section className={`rs-band rs-seam ${c.cadena} ${aire}`}>
          {etiqueta(true)}
          <div className="section-wrapper">
            <h2 className={`rs-h2 reveal ${c.titulo}`}>{pieza.titulo}</h2>
            <p className={`${c.intro} ${c.introClaro}`}>{pieza.intro}</p>
            <div className={c.cadenaEscena}>
              <ol className={c.eslabones}>
                {pieza.eslabones.map((e, i) => (
                  <li key={e.rotulo} className={c.eslabon}>
                    <span className={`rs-tag rs-tag--claro ${i % 2 === 1 ? 'rs-tag--derecha' : ''} ${c.eslabonTag}`}>{e.rotulo}</span>
                    <p>{e.texto}</p>
                    {i < pieza.eslabones.length - 1 && <DashArrow forma="baja" className={c.eslabonFlecha} />}
                  </li>
                ))}
              </ol>
              <p className={`rs-note ${c.cadenaNota}`}>{pieza.nota}</p>
              <Kiwi src="/assets/kiwis/kiwi-lanzamiento.svg" className={c.cadenaKiwi} size={200} />
            </div>
          </div>
        </section>
      )
  }
}
