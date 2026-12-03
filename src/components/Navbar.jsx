import { useEffect, useState } from 'react'
import { IconBag, IconClose, IconMenu } from './Icons'

const links = [
  { href: '#inicio', label: 'Inicio' },
  { href: '#catalogo', label: 'Catálogo' },
  { href: '#a-medida', label: 'A medida' },
  { href: '#proyectos', label: 'Proyectos' },
  { href: '#opiniones', label: 'Opiniones' },
  { href: '#contacto', label: 'Contacto' },
]

export default function Navbar({ quoteCount, onOpenQuote }) {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.classList.toggle('menu-open', open)
    return () => document.body.classList.remove('menu-open')
  }, [open])

  return (
    <header className={`navbar ${scrolled ? 'is-scrolled' : ''} ${open ? 'is-open' : ''}`}>
      <div className="container navbar__inner">
        <a className="brand" href="#inicio" onClick={() => setOpen(false)} aria-label="Moises Muebles, ir al inicio">
          <span className="brand__mark" aria-hidden="true">
            <svg viewBox="0 0 48 48" width="42" height="42">
              <rect x="1" y="1" width="46" height="46" rx="12" fill="currentColor" />
              <path d="M12 34V15h5l7 9 7-9h5v19h-5V23l-7 9-7-9v11h-5Z" fill="#faf7f1" />
            </svg>
          </span>
          <span className="brand__text">
            <span className="brand__name">Moises</span>
            <span className="brand__tag">Muebles &amp; melamina</span>
          </span>
        </a>

        <nav className="navbar__nav" aria-label="Navegación principal">
          <ul>
            {links.map((link) => (
              <li key={link.href}>
                <a href={link.href}>{link.label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="navbar__actions">
          <button
            type="button"
            className="quote-button"
            onClick={onOpenQuote}
            aria-label={`Abrir cotización, ${quoteCount} ${quoteCount === 1 ? 'mueble' : 'muebles'}`}
          >
            <IconBag size={19} />
            <span className="quote-button__label">Cotización</span>
            {quoteCount > 0 && <span className="quote-button__badge">{quoteCount}</span>}
          </button>

          <a className="btn btn--primary navbar__cta" href="#contacto">
            Cotiza gratis
          </a>

          <button
            type="button"
            className="navbar__toggle"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
          >
            {open ? <IconClose /> : <IconMenu />}
          </button>
        </div>
      </div>

      <div className={`mobile-menu ${open ? 'is-open' : ''}`} id="mobile-menu">
        <nav aria-label="Navegación móvil">
          <ul>
            {links.map((link, index) => (
              <li key={link.href} style={{ transitionDelay: `${80 + index * 40}ms` }}>
                <a href={link.href} onClick={() => setOpen(false)}>
                  <span>{link.label}</span>
                  <span className="mobile-menu__index">0{index + 1}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="mobile-menu__footer">
          <a className="btn btn--primary" href="#contacto" onClick={() => setOpen(false)}>
            Cotiza tu proyecto
          </a>
          <a href="https://wa.me/51987654321" target="_blank" rel="noreferrer">
            WhatsApp · +51 987 654 321
          </a>
          <span>Lima, Perú · Lun a Sáb</span>
        </div>
      </div>
    </header>
  )
}
