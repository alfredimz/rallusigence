'use client'

import { useState, useEffect, useRef } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, X } from 'lucide-react'
import { trackCtaClick, trackWhatsAppClick } from '@/lib/analytics'
import { waLink } from '@/lib/contacto'
import styles from './Header.module.css'

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isHidden, setIsHidden] = useState(false)
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const lastScrollY = useRef(0)
  const pathname = usePathname()
  const isCurrent = (href: string) => (href === '/' ? pathname === '/' : pathname === href || pathname.startsWith(`${href}/`))

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY
      setIsScrolled(scrollY > 80)
      if (scrollY > 200) {
        setIsHidden(scrollY > lastScrollY.current)
      } else {
        setIsHidden(false)
      }
      lastScrollY.current = scrollY
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen)
    if (!isMenuOpen) {
      document.body.classList.add('no-scroll')
    } else {
      document.body.classList.remove('no-scroll')
    }
  }

  const closeMenu = () => {
    setIsMenuOpen(false)
    document.body.classList.remove('no-scroll')
  }

  useEffect(() => {
    if (!isMenuOpen) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeMenu()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [isMenuOpen])

  const navItems = [
    { label: 'Inicio', href: '/' },
    { label: 'Servicios', href: '/servicios' },
    { label: 'Paquetes', href: '/paquetes' },
    { label: 'Portafolio', href: '/portafolio' },
    { label: 'Cómo funciona', href: '/como-funciona' },
    { label: 'Nosotros', href: '/nosotros' },
    { label: 'Blog', href: '/blog' },
    { label: 'Contacto', href: '/#contacto' }
  ]

  return (
    <>
      <a href="#main" className="skip-link">
        Ir al contenido principal
      </a>
      <header
        className={`nav-header ${styles.header} ${isScrolled ? 'nav-header--scrolled' : ''} ${isHidden ? 'nav-header--hidden' : ''}`}
      >
        <div className={styles.container}>
          <Link href="/" className={styles.logo} onClick={closeMenu}>
            <Image
              src="/assets/letras-icono-horizontal.svg"
              alt="Rallusigence"
              width={160}
              height={40}
              priority
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className={styles.nav} aria-label="Navegación principal">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={styles.navLink}
                aria-current={isCurrent(item.href) ? 'page' : undefined}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Desktop CTA */}
          <Link
            href="/auditoria-gratis"
            className={`rs-btn rs-btn--primary rs-btn--sm ${styles.desktopCta}`}
            onClick={() => trackCtaClick('auditoria', 'header', 'Auditoría gratis')}
          >
            Auditoría gratis
          </Link>

          {/* Mobile hamburger */}
          <button
            className={styles.hamburger}
            onClick={toggleMenu}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-menu"
            aria-label={isMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
          >
            {isMenuOpen ? (
              <X size={24} />
            ) : (
              <Menu size={24} />
            )}
          </button>
        </div>

      </header>

        {/* Mobile Menu Overlay */}
        {isMenuOpen && (
          <div
            className={`${styles.mobileOverlay} rs-band`}
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-labelledby="mobile-menu-title"
          >
            <div className={styles.mobileMenu}>
              <h2 id="mobile-menu-title" className="sr-only">Menú de navegación</h2>

              <nav className={styles.mobileNav} aria-label="Navegación móvil">
                {navItems.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`rs-hand ${styles.mobileNavLink}`}
                    aria-current={isCurrent(item.href) ? 'page' : undefined}
                    onClick={closeMenu}
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>

              <div className={styles.mobileCtas}>
                <Link
                  href="/auditoria-gratis"
                  className={`rs-btn ${styles.mobileCta}`}
                  onClick={() => {
                    trackCtaClick('auditoria', 'header-mobile', 'Auditoría gratis')
                    closeMenu()
                  }}
                >
                  Auditoría gratis
                </Link>
                <a
                  href={waLink()}
                  className={`rs-btn ${styles.mobileCtaGhost}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => {
                    trackWhatsAppClick('header')
                    closeMenu()
                  }}
                >
                  WhatsApp
                </a>
              </div>

              <div className={styles.mobileKiwi} aria-hidden="true">
                <img src="/assets/kiwis/kiwi-huellas.svg" alt="" width={44} height={44} className={styles.huella} />
                <img src="/assets/kiwis/kiwi-huellas.svg" alt="" width={44} height={44} className={styles.huella} />
                <img src="/assets/kiwis/kiwi-base.svg" alt="" width={104} height={104} />
              </div>
            </div>
          </div>
        )}
    </>
  )
}
