import { projects } from '../data/catalog'
import { IconArrow, IconInstagram } from './Icons'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

export default function Projects() {
  return (
    <section className="projects section" id="proyectos">
      <div className="container">
        <div className="projects__head">
          <SectionHeading
            eyebrow="Proyectos"
            title="Espacios reales, hechos por nosotros"
            description="Cada proyecto empieza con una conversación y termina con un espacio que funciona mejor para quienes lo viven."
            light
          />
          <Reveal delay={180}>
            <a
              className="projects__link"
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
            >
              <IconInstagram size={18} />
              Ver más en Instagram
            </a>
          </Reveal>
        </div>

        <div className="projects__grid">
          {projects.map((project, index) => (
            <Reveal
              as="article"
              key={project.title}
              delay={(index % 3) * 70}
              className="project"
            >
              <img src={project.image} alt={project.title} loading="lazy" />
              <div className="project__overlay">
                <span className="project__number">0{index + 1}</span>
                <div className="project__info">
                  <span className="project__category">{project.category}</span>
                  <h3>{project.title}</h3>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={200} className="projects__footer">
          <p>¿Tienes un espacio parecido en mente?</p>
          <a href="#contacto">
            Cuéntanos tu proyecto
            <IconArrow size={17} />
          </a>
        </Reveal>
      </div>
    </section>
  )
}
