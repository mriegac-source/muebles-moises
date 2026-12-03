import { IconInstall, IconLeafBoard, IconRuler, IconShield } from './Icons'
import Reveal from './Reveal'

const benefits = [
  {
    icon: IconLeafBoard,
    title: 'Melamina premium',
    text: 'Tableros de alta densidad resistentes a golpes, humedad y uso diario.',
  },
  {
    icon: IconRuler,
    title: 'Diseño 3D gratis',
    text: 'Aprueba distribución, colores y acabados antes de iniciar la fabricación.',
  },
  {
    icon: IconInstall,
    title: 'Instalación incluida',
    text: 'Equipo propio de montaje, ajuste fino y entrega limpia el mismo día.',
  },
  {
    icon: IconShield,
    title: 'Garantía de 5 años',
    text: 'Respaldo real en estructura, herrajes y sistema de apertura.',
  },
]

export default function Benefits() {
  return (
    <section className="benefits">
      <div className="container benefits__grid">
        {benefits.map((benefit, index) => {
          const Icon = benefit.icon
          return (
            <Reveal key={benefit.title} delay={index * 80} className="benefit">
              <span className="benefit__icon">
                <Icon size={23} />
              </span>
              <div>
                <h3>{benefit.title}</h3>
                <p>{benefit.text}</p>
              </div>
            </Reveal>
          )
        })}
      </div>
    </section>
  )
}
