import { IconArrow, IconCube, IconSparkle } from './Icons'
import Reveal from './Reveal'

const stats = [
  { value: '+850', label: 'proyectos entregados' },
  { value: '10', label: 'años de experiencia' },
  { value: '5', label: 'años de garantía' },
]

export default function Hero() {
  return (
    <section className="hero" id="inicio">
      <div className="hero__grid-bg" aria-hidden="true" />
      <div className="hero__blob" aria-hidden="true" />

      <div className="container hero__inner">
        <div className="hero__content">
          <Reveal as="p" className="hero__badge">
            <IconSparkle size={15} />
            Diseño · Fabricación · Instalación
          </Reveal>

          <Reveal delay={80}>
            <h1 className="hero__title">
              Muebles de melamina que
              <em> transforman</em> tu espacio.
            </h1>
          </Reveal>

          <Reveal delay={150}>
            <p className="hero__text">
              Creamos cocinas, closets, muebles de TV y espacios de trabajo a
              medida. Diseño 3D sin costo, materiales premium y una instalación
              impecable.
            </p>
          </Reveal>

          <Reveal delay={220} className="hero__actions">
            <a className="btn btn--primary" href="#catalogo">
              Ver catálogo
              <IconArrow size={18} />
            </a>
            <a className="btn btn--outline" href="#contacto">
              Cotizar mi proyecto
            </a>
          </Reveal>

          <Reveal delay={300} className="hero__stats">
            {stats.map((stat) => (
              <div className="hero__stat" key={stat.label}>
                <strong>{stat.value}</strong>
                <span>{stat.label}</span>
              </div>
            ))}
          </Reveal>
        </div>

        <div className="hero__media">
          <Reveal className="hero__photo hero__photo--main">
            <img
              src="/images/hero.jpg"
              alt="Cocina moderna con muebles de melamina a medida"
              fetchPriority="high"
            />
          </Reveal>

          <Reveal delay={160} className="hero__photo hero__photo--small">
            <img
              src="/images/hero-detail.jpg"
              alt="Detalle de mueble de melamina en una sala"
              loading="lazy"
            />
          </Reveal>

          <Reveal delay={260} className="hero__float">
            <span className="hero__float-icon">
              <IconCube size={24} />
            </span>
            <div>
              <strong>Diseño 3D gratuito</strong>
              <span>Visualiza tu mueble antes de fabricarlo</span>
            </div>
          </Reveal>

          <span className="hero__stamp">Hecho a medida</span>
          <div className="hero__dots" aria-hidden="true" />
        </div>
      </div>
    </section>
  )
}
