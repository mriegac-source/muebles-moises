import { useState } from 'react'
import { finishes, processSteps } from '../data/catalog'
import { IconArrow, IconCheck, IconCube } from './Icons'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

export default function CustomMade() {
  const [finishId, setFinishId] = useState('roble')
  const finish = finishes.find((item) => item.id === finishId) ?? finishes[0]

  return (
    <section className="custom section" id="a-medida">
      <div className="container custom__grid">
        <div className="custom__media">
          <Reveal className="custom__photo custom__photo--main">
            <img
              src="/images/custom-main.jpg"
              alt="Dormitorio con closet de melamina diseñado a medida"
              loading="lazy"
            />
          </Reveal>

          <Reveal delay={140} className="custom__photo custom__photo--small">
            <img
              src="/images/custom-detail.jpg"
              alt="Detalle de acabado y ensamblaje de un mueble"
              loading="lazy"
            />
          </Reveal>

          <Reveal delay={220} className="custom__badge">
            <IconCube size={22} />
            <div>
              <strong>Corte CNC</strong>
              <span>Precisión al milímetro</span>
            </div>
          </Reveal>

          <div className="custom__shape" aria-hidden="true" />
        </div>

        <div className="custom__content">
          <SectionHeading
            eyebrow="A tu medida"
            title="Tu espacio, tus reglas."
            description="No adaptes tu vida a un mueble estándar. Diseñamos cada pieza según las medidas reales de tu ambiente, tu forma de organizarte y el estilo que buscas."
          />

          <ol className="steps">
            {processSteps.map((step, index) => (
              <Reveal as="li" key={step.title} delay={120 + index * 70} className="step">
                <span className="step__number">0{index + 1}</span>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </div>
              </Reveal>
            ))}
          </ol>

          <Reveal delay={320} className="finish-picker">
            <div className="finish-picker__head">
              <span className="finish-picker__label">Elige el acabado que imaginas</span>
              <span className="finish-picker__hint">6 colores disponibles</span>
            </div>
            <div className="finish-picker__swatches" role="group" aria-label="Acabados de melamina">
              {finishes.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className={`swatch ${finishId === item.id ? 'is-active' : ''}`}
                  style={{ '--swatch': item.swatch }}
                  onClick={() => setFinishId(item.id)}
                  aria-pressed={finishId === item.id}
                  aria-label={item.name}
                  title={item.name}
                >
                  {finishId === item.id && (
                    <IconCheck size={15} style={{ color: item.light ? '#1c231e' : '#fffdf9' }} />
                  )}
                </button>
              ))}
            </div>
            <div className="finish-picker__selected">
              <span className="finish-picker__chip" style={{ background: finish.swatch }} />
              <div>
                <strong>{finish.name}</strong>
                <span>Melamina texturizada · Resistente a la humedad</span>
              </div>
            </div>
          </Reveal>

          <Reveal delay={400}>
            <a className="btn btn--dark" href="#contacto">
              Solicitar diseño 3D
              <IconArrow size={17} />
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
