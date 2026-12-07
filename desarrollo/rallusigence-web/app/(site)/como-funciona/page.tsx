import Link from 'next/link'
import { ChevronRight } from 'lucide-react'
import KiwiScene from '@/components/ui/KiwiScene'
import DashArrow from '@/components/ui/DashArrow'
import WhatsAppCta from '@/components/ui/WhatsAppCta'
import styles from './page.module.css'

export const metadata = {
  title: 'Cómo funciona — Rallusigence',
  description: 'De cero a tu sitio en línea en 3 días. Todo el trato es por WhatsApp. Proceso claro y modelo de pago transparente.',
  alternates: { canonical: 'https://rallusigence.net/como-funciona' },
}

// Procedimiento de la agencia (currículum de Apterynet, 2018): seis pasos.
const PASOS = [
  {
    kiwi: '/assets/kiwis/kiwi-explorador.svg',
    size: 112,
    depth: 0.45,
    titulo: 'Estudiamos e identificamos',
    texto: 'Nos cuentas de tu negocio por WhatsApp: qué vendes, a quién y qué quieres que pase cuando alguien entra a tu sitio. Con eso identificamos qué páginas y qué información hacen falta.',
    nota: 'investigación, recorrido del cliente y arquitectura de la información',
  },
  {
    kiwi: '/assets/kiwis/kiwi-pintor.svg',
    size: 80,
    depth: 0.8,
    titulo: 'Diseñamos',
    texto: 'Definimos el estilo, los colores y la estructura de cada página para que el sitio transmita la visión de tu marca.',
    nota: 'moodboard, guía de estilo, wireframes y mockups',
  },
  {
    kiwi: '/assets/kiwis/kiwi-lupa.svg',
    size: 96,
    depth: 0.55,
    titulo: 'Probamos',
    texto: 'Antes de programar revisamos que la información se entienda y que sea fácil contactarte o comprar. Te mandamos el avance y nos dices qué cambiar.',
    nota: 'tienes 2 rondas de cambios antes de la entrega',
  },
  {
    kiwi: '/assets/kiwis/kiwi-desarrollo.svg',
    size: 124,
    depth: 0.35,
    titulo: 'Programamos',
    texto: 'Construimos el sitio con IA supervisada por especialistas, mientras tú sigues atendiendo tu negocio. El resultado es fiel al diseño, carga rápido y es fácil de mantener.',
    nota: 'de 3 a 12 días hábiles, según el paquete',
  },
  {
    kiwi: '/assets/kiwis/kiwi-lentes.svg',
    size: 72,
    depth: 0.9,
    titulo: 'Revisamos',
    texto: 'Repasamos textos, formularios, velocidad y lo básico para Google en cada página. Si algo no cumple lo acordado, lo corregimos antes de cobrar el segundo 50%.',
    nota: 'en celular y en computadora',
  },
  {
    kiwi: '/assets/kiwis/kiwi-lanzamiento.svg',
    size: 104,
    depth: 0.6,
    titulo: 'Lanzamos',
    texto: 'Publicamos el sitio en tu hosting, el dominio queda en tus cuentas y recibes el código completo. El sitio es tuyo para siempre.',
    nota: 'cambios menores sin costo los primeros 15 días',
  },
]

// Forma de trabajar (mismo currículum): tres ideas, cada una con su rótulo.
const FORMAS = [
  {
    rotulo: 'Design thinking',
    frase: 'Validamos que el sitio mejore tu negocio sin perder de vista la experiencia de quien lo visita.',
  },
  {
    rotulo: 'Ágil',
    frase: 'Entregas cortas y gestión clara: ves avances seguido y sabes en qué va tu sitio.',
  },
  {
    rotulo: 'Lean',
    frase: 'Construimos solo lo que resuelve una necesidad.',
  },
]

const BANCOS = ['BBVA', 'Banorte', 'HSBC', 'Santander', 'Banamex', 'Scotiabank']

const PAGO_PASOS = [
  'Acordamos el paquete y el precio.',
  'Generas un código de retiro desde tu app bancaria (BBVA, Banorte, HSBC, Santander, etc.).',
  'Nos compartes los dígitos.',
  'Retiramos en cajero y comenzamos al instante.',
]

export default function ComoFuncionaPage() {
  const bancosTexto = `${BANCOS.slice(0, -1).join(', ')} y ${BANCOS[BANCOS.length - 1]}`

  return (
    <main id="main" className={styles.main}>
      {/* Hero: la escena del taller sobre banda con trama */}
      <section className={`rs-band ${styles.hero}`} aria-labelledby="hero-title">
        <div className={styles.heroInner}>
          <div className={styles.heroTexto}>
            <nav aria-label="Navegación" className={styles.breadcrumb}>
              <Link href="/" className={styles.breadcrumbLink}>Inicio</Link>
              <ChevronRight size={14} aria-hidden="true" />
              <span className={styles.breadcrumbCurrent}>Cómo funciona</span>
            </nav>
            <h1 id="hero-title" className="rs-display">
              Así se construye tu sitio, en <em>seis pasos</em>.
            </h1>
            <p className={styles.heroDescription}>
              Todo el trato es por WhatsApp o chat y te respondemos en menos de 2 horas.
              Aquí ves cómo se hace tu sitio, cómo pensamos el trabajo y cómo se paga.
            </p>
          </div>

          <KiwiScene className={styles.escenaHero}>
            <img
              src="/assets/kiwis/kiwi-desarrollo.svg"
              alt=""
              aria-hidden="true"
              width={300}
              height={300}
              className={`${styles.heroMonitor} rs-layer`}
            />
            <img
              src="/assets/kiwis/kiwi-pintor.svg"
              alt=""
              aria-hidden="true"
              width={190}
              height={190}
              className={`${styles.heroPintor} rs-layer`}
            />
            <img
              src="/assets/kiwis/kiwi-lapiz.svg"
              alt=""
              aria-hidden="true"
              width={110}
              height={110}
              className={`${styles.heroLapiz} rs-layer`}
            />
            <span className={`${styles.heroSello} rs-layer`} aria-hidden="true">
              <span className="rs-tag rs-tag--claro rs-tag--derecha">El taller del kiwi</span>
            </span>
            <p className={`${styles.heroNota} rs-layer`} aria-hidden="true">
              <span className="rs-note">aquí se arma tu sitio</span>
              <DashArrow forma="sube" className={styles.heroFlecha} />
            </p>
          </KiwiScene>
        </div>
      </section>

      {/* El oficio: seis pasos en serpentina */}
      <section className={`rs-seam ${styles.oficio}`} aria-labelledby="process-title">
        <span className={`rs-tag rs-tag--seam ${styles.tagTinta}`} aria-hidden="true">De 3 a 12 días hábiles</span>
        <div className="section-wrapper section-wrapper--loose">
          <h2 id="process-title" className={`rs-h2 reveal ${styles.oficioTitulo}`}>
            Así trabajamos: del estudio de tu negocio al lanzamiento.
          </h2>

          <KiwiScene className={styles.camino}>
            <ol className={styles.pasos}>
              {PASOS.map((paso, i) => (
                <li key={paso.titulo} className={styles.paso}>
                  <div
                    className={`${styles.figura} rs-layer`}
                    style={{ '--depth': paso.depth } as React.CSSProperties}
                  >
                    <img
                      src={paso.kiwi}
                      alt=""
                      aria-hidden="true"
                      className={styles.pasoKiwi}
                      width={210}
                      height={210}
                      loading="lazy"
                      decoding="async"
                    />
                    <span className={`rs-num ${styles.pasoNum}`} style={{ '--size': `${paso.size}px` } as React.CSSProperties}>
                      {i + 1}
                    </span>
                  </div>
                  <div className={styles.pasoTexto}>
                    <h3 className={`rs-hand ${styles.pasoRotulo}`}>{paso.titulo}</h3>
                    <p className={styles.pasoDesc}>{paso.texto}</p>
                    <p className={`rs-note ${styles.pasoNota}`}>{paso.nota}</p>
                  </div>
                  {i < PASOS.length - 1 && (
                    <DashArrow forma="baja" className={styles.pasoFlecha} />
                  )}
                </li>
              ))}
            </ol>
          </KiwiScene>
        </div>
      </section>

      {/* Forma de trabajar: tres frases rotuladas a mano */}
      <section className={`rs-band rs-band--soft rs-seam ${styles.formas}`} aria-labelledby="formas-title">
        <div className={`section-wrapper section-wrapper--loose ${styles.formasWrapper}`}>
          <h2 id="formas-title" className={`rs-h2 reveal ${styles.formasTitulo}`}>
            Tres ideas guían cada sitio que hacemos.
          </h2>
          <ul className={styles.formasLista}>
            {FORMAS.map((f, i) => (
              <li key={f.rotulo} className={`${styles.forma} reveal reveal--delay-${i + 1}`}>
                <span className={`rs-hand ${styles.formaRotulo}`}>{f.rotulo}</span>
                <p className={styles.formaFrase}>{f.frase}</p>
              </li>
            ))}
          </ul>
          <img
            src="/assets/kiwis/kiwi-idea.svg"
            alt=""
            aria-hidden="true"
            width={190}
            height={190}
            loading="lazy"
            decoding="async"
            className={styles.formasKiwi}
          />
        </div>
      </section>

      {/* Modelo de pago */}
      <section className={`rs-seam ${styles.paymentSection}`} aria-labelledby="payment-title">
        <span className="rs-tag rs-tag--seam" aria-hidden="true">50% y 50%</span>
        <div className={`section-wrapper section-wrapper--loose ${styles.paymentWrapper}`}>
          <div className={styles.paymentExplanation}>
            <h2 id="payment-title" className="rs-h2 reveal">
              Transparencia total en cómo cobramos
            </h2>
            <p className={styles.paymentIntro}>
              Cobramos en dos partes: <strong>50% para arrancar y 50% al entregar</strong>. Si el sitio no
              cumple lo acordado, lo corregimos antes de cobrar el segundo 50%. El pago se hace por{' '}
              <strong>retiro sin tarjeta en cajero automático</strong>.
            </p>
            <p className={styles.paymentReason}>
              Somos un equipo de profesionistas independientes. Al trabajar fuera de la estructura
              corporativa tradicional evitamos cargas operativas que tendríamos que trasladarte
              en el precio: por eso el pago es directo, sin intermediarios.
            </p>

            <div className={styles.mitades} aria-hidden="true">
              <div className={styles.mitad}>
                <span className={`rs-num ${styles.mitadNum}`} style={{ '--size': '124px' } as React.CSSProperties}>50%</span>
                <span className="rs-hand">para arrancar</span>
              </div>
              <DashArrow forma="baja" className={styles.mitadFlecha} />
              <div className={`${styles.mitad} ${styles.mitadDos}`}>
                <span className={`rs-num ${styles.mitadNum}`} style={{ '--size': '96px' } as React.CSSProperties}>50%</span>
                <span className="rs-hand">al entregar</span>
              </div>
              <img
                src="/assets/kiwis/kiwi-moneda.svg"
                alt=""
                width={130}
                height={130}
                loading="lazy"
                decoding="async"
                className={styles.mitadKiwi}
              />
            </div>
          </div>

          <div className={styles.paymentSteps}>
            <h3 className={`rs-hand ${styles.paymentStepsTitle}`}>Cómo funciona el retiro sin tarjeta</h3>
            <ol className={styles.paymentStepsList}>
              {PAGO_PASOS.map((texto, i) => (
                <li key={texto} className={`${styles.paymentStep} reveal reveal--delay-${i + 1}`}>
                  <span className={`rs-num ${styles.paymentStepNumber}`} style={{ '--size': '48px' } as React.CSSProperties} aria-hidden="true">
                    {i + 1}
                  </span>
                  <p>{texto}</p>
                </li>
              ))}
            </ol>

            <div className={styles.banksList}>
              <h4 className={`rs-note ${styles.banksTitle}`}>Bancos compatibles</h4>
              <p className={styles.banksGrid}>{bancosTexto}.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section className={`rs-band rs-band--soft rs-seam ${styles.ctaSection}`} aria-labelledby="cta-title">
        <span className="rs-tag rs-tag--seam rs-tag--fin" aria-hidden="true">Respuesta en menos de 2 horas</span>
        <div className={`section-wrapper ${styles.ctaWrapper}`}>
          <div>
            <h2 id="cta-title" className="rs-h2">
              ¿Listo para empezar?
            </h2>
            <p className={styles.ctaTexto}>
              Pide la auditoría gratis y te decimos qué necesita tu negocio en internet, o escríbenos
              por WhatsApp.
            </p>
            <div className={styles.ctaActions}>
              <Link href="/#contacto" className="rs-btn rs-btn--primary rs-btn--lg">
                Solicitar auditoría gratis
              </Link>
              <WhatsAppCta
                location="como-funciona-cta"
                message="Hola Rallusigence, vi cómo trabajan y quiero platicar de mi sitio"
                className={`rs-btn rs-btn--ghost rs-btn--lg ${styles.ctaBtnFantasma}`}
              >
                Escribir por WhatsApp
              </WhatsAppCta>
            </div>
          </div>
          <img
            src="/assets/kiwis/kiwi-whatsapp.svg"
            alt=""
            aria-hidden="true"
            width={200}
            height={200}
            loading="lazy"
            decoding="async"
            className={styles.ctaKiwi}
          />
        </div>
      </section>
    </main>
  )
}
