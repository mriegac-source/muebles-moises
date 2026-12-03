import { IconFacebook, IconInstagram, IconMail, IconPin, IconWhatsApp } from './Icons'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div className="footer__brand">
          <a className="brand brand--footer" href="#inicio" aria-label="Moises Muebles, ir al inicio">
            <span className="brand__mark" aria-hidden="true">
              <svg viewBox="0 0 48 48" width="42" height="42">
                <rect x="1" y="1" width="46" height="46" rx="12" fill="currentColor" />
                <path d="M12 34V15h5l7 9 7-9h5v19h-5V23l-7 9-7-9v11h-5Z" fill="#1c231e" />
              </svg>
            </span>
            <span className="brand__text">
              <span className="brand__name">Moises</span>
              <span className="brand__tag">Muebles &amp; melamina</span>
            </span>
          </a>
          <p>
            Diseñamos, fabricamos e instalamos muebles de melamina a medida.
            Transformamos cada espacio con piezas funcionales, duraderas y con
            estilo propio.
          </p>
          <div className="footer__social">
            <a href="https://instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram de Moises Muebles">
              <IconInstagram size={18} />
            </a>
            <a href="https://facebook.com" target="_blank" rel="noreferrer" aria-label="Facebook de Moises Muebles">
              <IconFacebook size={18} />
            </a>
            <a href="https://wa.me/51987654321" target="_blank" rel="noreferrer" aria-label="WhatsApp de Moises Muebles">
              <IconWhatsApp size={19} />
            </a>
          </div>
        </div>

        <div className="footer__col">
          <h3>Explora</h3>
          <ul>
            <li><a href="#inicio">Inicio</a></li>
            <li><a href="#catalogo">Catálogo</a></li>
            <li><a href="#a-medida">A medida</a></li>
            <li><a href="#proyectos">Proyectos</a></li>
            <li><a href="#opiniones">Opiniones</a></li>
            <li><a href="#contacto">Contacto</a></li>
          </ul>
        </div>

        <div className="footer__col">
          <h3>Servicios</h3>
          <ul>
            <li>Cocinas integrales</li>
            <li>Closets y vestidores</li>
            <li>Muebles de TV y salas</li>
            <li>Home office</li>
            <li>Muebles de baño</li>
            <li>Proyectos comerciales</li>
          </ul>
        </div>

        <div className="footer__col">
          <h3>Contacto</h3>
          <ul className="footer__contact">
            <li>
              <IconPin size={17} />
              <span>Av. Los Álamos 245,<br />La Victoria · Lima</span>
            </li>
            <li>
              <IconWhatsApp size={18} />
              <a href="https://wa.me/51987654321" target="_blank" rel="noreferrer">+51 987 654 321</a>
            </li>
            <li>
              <IconMail size={17} />
              <a href="mailto:hola@moisesmuebles.pe">hola@moisesmuebles.pe</a>
            </li>
          </ul>
          <p className="footer__hours">Lun a Sáb · 9:00 – 18:00</p>
        </div>
      </div>

      <div className="footer__wordmark" aria-hidden="true">
        MOISES
      </div>

      <div className="container footer__bottom">
        <p>© {new Date().getFullYear()} Moises Muebles. Todos los derechos reservados.</p>
        <div className="footer__legal">
          <a href="#inicio">Privacidad</a>
          <a href="#inicio">Términos</a>
          <span>Diseñado y fabricado en Lima, Perú</span>
        </div>
      </div>
    </footer>
  )
}
