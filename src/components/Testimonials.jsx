import { testimonials } from '../data/catalog'
import { IconStar } from './Icons'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

export default function Testimonials() {
  return (
    <section className="testimonials section" id="opiniones">
      <div className="container">
        <SectionHeading
          eyebrow="Opiniones"
          title="Clientes que ya viven su nuevo espacio"
          description="Más de 850 proyectos entregados en Lima y provincias. Estas son algunas de las historias detrás de nuestros muebles."
          align="center"
        />

        <div className="testimonials__grid">
          {testimonials.map((item, index) => (
            <Reveal
              as="figure"
              key={item.name}
              delay={index * 90}
              className="testimonial"
            >
              <div className="testimonial__stars" aria-label="5 estrellas">
                {Array.from({ length: 5 }).map((_, star) => (
                  <IconStar key={star} size={14} />
                ))}
              </div>
              <blockquote>
                <p>“{item.quote}”</p>
              </blockquote>
              <figcaption>
                <span className="testimonial__avatar" aria-hidden="true">
                  {item.initials}
                </span>
                <span>
                  <strong>{item.name}</strong>
                  <small>{item.project}</small>
                </span>
              </figcaption>
            </Reveal>
          ))}
        </div>

        <Reveal delay={200} className="testimonials__summary">
          <span>
            <strong>4,9 / 5</strong> en Google
          </span>
          <span aria-hidden="true">·</span>
          <span>+120 reseñas verificadas</span>
          <span aria-hidden="true">·</span>
          <span>98 % de clientes nos recomienda</span>
        </Reveal>
      </div>
    </section>
  )
}
