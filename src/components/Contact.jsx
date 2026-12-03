import { useState } from 'react'
import {
  IconArrow,
  IconCheck,
  IconClock,
  IconMail,
  IconPhone,
  IconPin,
  IconWhatsApp,
} from './Icons'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

const projectTypes = [
  'Cocina',
  'Closet o vestidor',
  'Mueble de TV / sala',
  'Escritorio / home office',
  'Mueble de baño',
  'Proyecto comercial',
  'Otro',
]

const emptyForm = {
  name: '',
  phone: '',
  email: '',
  type: '',
  measures: '',
  message: '',
}

export default function Contact() {
  const [form, setForm] = useState(emptyForm)
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)

  const update = (field) => (event) => {
    setForm((current) => ({ ...current, [field]: event.target.value }))
    setErrors((current) => ({ ...current, [field]: undefined }))
  }

  const validate = () => {
    const next = {}
    if (form.name.trim().length < 2) next.name = 'Escribe tu nombre completo.'
    if (form.phone.replace(/\D/g, '').length < 9) next.phone = 'Introduce un teléfono o WhatsApp válido.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim())) next.email = 'Introduce un correo válido.'
    if (!form.type) next.type = 'Selecciona el tipo de mueble.'
    return next
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const next = validate()
    setErrors(next)
    if (Object.keys(next).length === 0) setSent(true)
  }

  const reset = () => {
    setForm(emptyForm)
    setErrors({})
    setSent(false)
  }

  return (
    <section className="contact section" id="contacto">
      <div className="contact__bg" aria-hidden="true" />
      <div className="container contact__grid">
        <div className="contact__content">
          <SectionHeading
            eyebrow="Hablemos"
            title="Cuéntanos qué mueble tienes en mente"
            description="Escríbenos con tus ideas y medidas aproximadas. Te responderemos con una propuesta y un presupuesto sin compromiso."
            light
          />

          <Reveal delay={160} className="contact__list">
            <a className="contact__item" href="https://wa.me/51987654321" target="_blank" rel="noreferrer">
              <span className="contact__icon">
                <IconWhatsApp size={20} />
              </span>
              <div>
                <span>WhatsApp</span>
                <strong>+51 987 654 321</strong>
              </div>
            </a>

            <a className="contact__item" href="tel:+51987654321">
              <span className="contact__icon">
                <IconPhone size={19} />
              </span>
              <div>
                <span>Llámanos</span>
                <strong>+51 987 654 321</strong>
              </div>
            </a>

            <a className="contact__item" href="mailto:hola@moisesmuebles.pe">
              <span className="contact__icon">
                <IconMail size={19} />
              </span>
              <div>
                <span>Correo</span>
                <strong>hola@moisesmuebles.pe</strong>
              </div>
            </a>

            <div className="contact__item">
              <span className="contact__icon">
                <IconPin size={19} />
              </span>
              <div>
                <span>Showroom y taller</span>
                <strong>Av. Los Álamos 245, La Victoria · Lima</strong>
              </div>
            </div>

            <div className="contact__item">
              <span className="contact__icon">
                <IconClock size={19} />
              </span>
              <div>
                <span>Horario</span>
                <strong>Lunes a sábado · 9:00 a 18:00</strong>
              </div>
            </div>
          </Reveal>

          <Reveal delay={260} className="contact__promise">
            <IconCheck size={17} />
            <p>Diseño 3D sin costo · Visita a domicilio en Lima · Garantía de 5 años</p>
          </Reveal>
        </div>

        <Reveal delay={120} className="contact__card">
          {sent ? (
            <div className="contact__success">
              <span className="contact__success-icon">
                <IconCheck size={30} />
              </span>
              <h3>¡Solicitud enviada!</h3>
              <p>
                Gracias, <strong>{form.name.split(' ')[0]}</strong>. Recibimos tu
                consulta sobre <strong>{form.type.toLowerCase()}</strong> y te
                contactaremos en menos de 24 horas.
              </p>
              <div className="contact__success-summary">
                <span>Teléfono registrado</span>
                <strong>{form.phone}</strong>
              </div>
              <button type="button" className="btn btn--dark" onClick={reset}>
                Enviar otra solicitud
              </button>
            </div>
          ) : (
            <form className="contact__form" onSubmit={handleSubmit} noValidate>
              <div className="contact__form-head">
                <h3>Solicita tu cotización</h3>
                <span>Respuesta en menos de 24 horas</span>
              </div>

              <div className="form-grid">
                <label className={`form-field ${errors.name ? 'has-error' : ''}`}>
                  <span>Nombre completo</span>
                  <input
                    type="text"
                    value={form.name}
                    onChange={update('name')}
                    placeholder="Ana Torres"
                    autoComplete="name"
                    aria-invalid={Boolean(errors.name)}
                  />
                  {errors.name && <small>{errors.name}</small>}
                </label>

                <label className={`form-field ${errors.phone ? 'has-error' : ''}`}>
                  <span>WhatsApp / teléfono</span>
                  <input
                    type="tel"
                    value={form.phone}
                    onChange={update('phone')}
                    placeholder="987 654 321"
                    autoComplete="tel"
                    aria-invalid={Boolean(errors.phone)}
                  />
                  {errors.phone && <small>{errors.phone}</small>}
                </label>
              </div>

              <label className={`form-field ${errors.email ? 'has-error' : ''}`}>
                <span>Correo electrónico</span>
                <input
                  type="email"
                  value={form.email}
                  onChange={update('email')}
                  placeholder="ana@correo.com"
                  autoComplete="email"
                  aria-invalid={Boolean(errors.email)}
                />
                {errors.email && <small>{errors.email}</small>}
              </label>

              <div className="form-grid">
                <label className={`form-field ${errors.type ? 'has-error' : ''}`}>
                  <span>Tipo de mueble</span>
                  <select
                    value={form.type}
                    onChange={update('type')}
                    aria-invalid={Boolean(errors.type)}
                  >
                    <option value="">Selecciona una opción</option>
                    {projectTypes.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                  {errors.type && <small>{errors.type}</small>}
                </label>

                <label className="form-field">
                  <span>Medidas aproximadas</span>
                  <input
                    type="text"
                    value={form.measures}
                    onChange={update('measures')}
                    placeholder="Ej. 2.40 m x 1.80 m"
                  />
                </label>
              </div>

              <label className="form-field">
                <span>Cuéntanos tu idea (opcional)</span>
                <textarea
                  rows="3"
                  value={form.message}
                  onChange={update('message')}
                  placeholder="Colores que te gustan, distribución, referencias…"
                />
              </label>

              <button type="submit" className="btn btn--primary contact__submit">
                Enviar solicitud
                <IconArrow size={18} />
              </button>

              <p className="contact__legal">
                Al enviar aceptas que te contactemos por WhatsApp o correo para
                coordinar tu cotización.
              </p>
            </form>
          )}
        </Reveal>
      </div>
    </section>
  )
}
