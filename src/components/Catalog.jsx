import { useMemo, useState } from 'react'
import { categories, products } from '../data/catalog'
import { formatPrice } from '../utils/format'
import { IconPlus, IconSearch } from './Icons'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

function normalize(text) {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
}

export default function Catalog({ onAdd }) {
  const [active, setActive] = useState('Todos')
  const [query, setQuery] = useState('')

  const filtered = useMemo(() => {
    const term = normalize(query.trim())
    return products.filter((product) => {
      const matchesCategory = active === 'Todos' || product.category === active
      const matchesQuery =
        !term ||
        normalize(`${product.name} ${product.category} ${product.description}`).includes(term)
      return matchesCategory && matchesQuery
    })
  }, [active, query])

  return (
    <section className="catalog section" id="catalogo">
      <div className="container">
        <div className="catalog__head">
          <SectionHeading
            eyebrow="Catálogo"
            title="Inspírate y arma tu cotización"
            description="Precios referenciales para un mueble estándar. Cada proyecto se cotiza según medidas, acabados y herrajes."
          />
          <div className="catalog__tools">
            <label className="search">
              <IconSearch size={18} />
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Buscar mueble…"
                aria-label="Buscar mueble en el catálogo"
              />
            </label>
            <span className="catalog__count">
              {filtered.length} {filtered.length === 1 ? 'mueble' : 'muebles'}
            </span>
          </div>
        </div>

        <div className="catalog__filters" role="group" aria-label="Filtrar por categoría">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              className={`filter ${active === category ? 'is-active' : ''}`}
              aria-pressed={active === category}
              onClick={() => setActive(category)}
            >
              {category}
            </button>
          ))}
        </div>

        {filtered.length === 0 ? (
          <div className="catalog__empty">
            <h3>No encontramos ese mueble</h3>
            <p>Prueba con otra palabra o revisa todas las categorías.</p>
            <button
              type="button"
              className="btn btn--dark"
              onClick={() => {
                setQuery('')
                setActive('Todos')
              }}
            >
              Ver todo el catálogo
            </button>
          </div>
        ) : (
          <div className="catalog__grid">
            {filtered.map((product, index) => (
              <Reveal
                as="article"
                key={product.id}
                delay={(index % 3) * 70}
                className="product"
              >
                <div className="product__media">
                  <img src={product.image} alt={product.name} loading="lazy" />
                  {product.tag && <span className="product__tag">{product.tag}</span>}
                </div>
                <div className="product__body">
                  <span className="product__category">{product.category}</span>
                  <h3>{product.name}</h3>
                  <p className="product__description">{product.description}</p>
                  <div className="product__footer">
                    <div className="product__price">
                      <span>Desde</span>
                      <strong>{formatPrice(product.price)}</strong>
                    </div>
                    <button
                      type="button"
                      className="product__add"
                      onClick={() => onAdd(product)}
                      aria-label={`Añadir ${product.name} a la cotización`}
                    >
                      <IconPlus size={16} />
                      Añadir
                    </button>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
