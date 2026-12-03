import { useEffect, useState } from 'react'
import { formatPrice } from '../utils/format'
import {
  IconArrow,
  IconBag,
  IconCheck,
  IconClose,
  IconMinus,
  IconPlus,
  IconTrash,
} from './Icons'

export default function QuoteDrawer({ open, items, onClose, onChangeQty, onRemove, onClear }) {
  const [confirmed, setConfirmed] = useState(false)

  const total = items.reduce((sum, entry) => sum + entry.product.price * entry.quantity, 0)
  const count = items.reduce((sum, entry) => sum + entry.quantity, 0)

  useEffect(() => {
    if (!open) return undefined

    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose()
    }
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [open, onClose])

  useEffect(() => {
    if (!open) setConfirmed(false)
  }, [open])

  const finish = () => {
    onClear()
    setConfirmed(false)
    onClose()
  }

  return (
    <div className={`drawer ${open ? 'is-open' : ''}`} aria-hidden={!open}>
      <button
        type="button"
        className="drawer__backdrop"
        onClick={onClose}
        tabIndex={open ? 0 : -1}
        aria-label="Cerrar la cotización"
      />

      <aside
        className="drawer__panel"
        role="dialog"
        aria-modal="true"
        aria-label="Mi cotización"
        aria-hidden={!open}
        inert={!open}
      >
        <header className="drawer__head">
          <div>
            <span className="drawer__eyebrow">Tu proyecto</span>
            <h2>Mi cotización</h2>
          </div>
          <button type="button" className="drawer__close" onClick={onClose} aria-label="Cerrar">
            <IconClose />
          </button>
        </header>

        {confirmed ? (
          <div className="drawer__success">
            <span className="drawer__success-icon">
              <IconCheck size={32} />
            </span>
            <h3>¡Solicitud enviada!</h3>
            <p>
              Gracias por confiar en Moises Muebles. Te escribiremos por WhatsApp
              en menos de 24 horas para coordinar medidas y acabados.
            </p>
            <div className="drawer__success-summary">
              <span>{count} {count === 1 ? 'mueble' : 'muebles'} · estimado</span>
              <strong>{formatPrice(total)}</strong>
            </div>
            <button type="button" className="btn btn--primary" onClick={finish}>
              Seguir explorando
            </button>
          </div>
        ) : items.length === 0 ? (
          <div className="drawer__empty">
            <span className="drawer__empty-icon">
              <IconBag size={30} />
            </span>
            <h3>Tu cotización está vacía</h3>
            <p>Explora el catálogo y añade los muebles que te gustaría tener.</p>
            <button type="button" className="btn btn--dark" onClick={onClose}>
              Ver catálogo
              <IconArrow size={17} />
            </button>
          </div>
        ) : (
          <>
            <div className="drawer__items">
              {items.map(({ product, quantity }) => (
                <article className="drawer-item" key={product.id}>
                  <img src={product.image} alt="" loading="lazy" />
                  <div className="drawer-item__body">
                    <div className="drawer-item__top">
                      <div>
                        <span className="drawer-item__category">{product.category}</span>
                        <h3>{product.name}</h3>
                      </div>
                      <button
                        type="button"
                        className="drawer-item__remove"
                        onClick={() => onRemove(product.id)}
                        aria-label={`Quitar ${product.name} de la cotización`}
                      >
                        <IconTrash size={15} />
                      </button>
                    </div>
                    <span className="drawer-item__unit">
                      Desde {formatPrice(product.price)}
                    </span>
                    <div className="drawer-item__bottom">
                      <div className="stepper" aria-label={`Cantidad de ${product.name}`}>
                        <button
                          type="button"
                          onClick={() => onChangeQty(product.id, -1)}
                          aria-label={`Quitar una unidad de ${product.name}`}
                        >
                          <IconMinus size={14} />
                        </button>
                        <span aria-live="polite">{quantity}</span>
                        <button
                          type="button"
                          onClick={() => onChangeQty(product.id, 1)}
                          aria-label={`Añadir una unidad de ${product.name}`}
                        >
                          <IconPlus size={14} />
                        </button>
                      </div>
                      <strong>{formatPrice(product.price * quantity)}</strong>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            <footer className="drawer__footer">
              <div className="drawer__totals">
                <span>Total estimado · {count} {count === 1 ? 'mueble' : 'muebles'}</span>
                <strong>{formatPrice(total)}</strong>
              </div>
              <p className="drawer__note">
                Los precios son referenciales. La cotización final depende de las
                medidas, acabados y herrajes elegidos.
              </p>
              <button
                type="button"
                className="btn btn--primary drawer__confirm"
                onClick={() => setConfirmed(true)}
              >
                Solicitar cotización
                <IconArrow size={18} />
              </button>
              <p className="drawer__footnote">Sin compromiso · Respuesta en 24 h</p>
            </footer>
          </>
        )}
      </aside>
    </div>
  )
}
