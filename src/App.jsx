import { useCallback, useEffect, useRef, useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Benefits from './components/Benefits'
import Catalog from './components/Catalog'
import CustomMade from './components/CustomMade'
import Projects from './components/Projects'
import Testimonials from './components/Testimonials'
import Contact from './components/Contact'
import Footer from './components/Footer'
import QuoteDrawer from './components/QuoteDrawer'
import { IconCheck, IconWhatsApp } from './components/Icons'

export default function App() {
  const [quote, setQuote] = useState([])
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [toast, setToast] = useState('')
  const toastTimer = useRef(null)

  useEffect(() => () => clearTimeout(toastTimer.current), [])

  const showToast = (message) => {
    setToast(message)
    clearTimeout(toastTimer.current)
    toastTimer.current = setTimeout(() => setToast(''), 2600)
  }

  const addToQuote = (product) => {
    setQuote((current) => {
      const existing = current.find((entry) => entry.product.id === product.id)
      if (existing) {
        return current.map((entry) =>
          entry.product.id === product.id
            ? { ...entry, quantity: entry.quantity + 1 }
            : entry,
        )
      }
      return [...current, { product, quantity: 1 }]
    })
    showToast(`${product.name} añadido a tu cotización`)
  }

  const changeQty = (id, delta) => {
    setQuote((current) =>
      current
        .map((entry) =>
          entry.product.id === id
            ? { ...entry, quantity: entry.quantity + delta }
            : entry,
        )
        .filter((entry) => entry.quantity > 0),
    )
  }

  const removeItem = (id) => {
    setQuote((current) => current.filter((entry) => entry.product.id !== id))
  }

  const closeDrawer = useCallback(() => setDrawerOpen(false), [])

  const quoteCount = quote.reduce((sum, entry) => sum + entry.quantity, 0)

  return (
    <>
      <Navbar quoteCount={quoteCount} onOpenQuote={() => setDrawerOpen(true)} />

      <main>
        <Hero />
        <Benefits />
        <Catalog onAdd={addToQuote} />
        <CustomMade />
        <Projects />
        <Testimonials />
        <Contact />
      </main>

      <Footer />

      <QuoteDrawer
        open={drawerOpen}
        items={quote}
        onClose={closeDrawer}
        onChangeQty={changeQty}
        onRemove={removeItem}
        onClear={() => setQuote([])}
      />

      <a
        className="whatsapp-fab"
        href="https://wa.me/51987654321?text=Hola%20Moises%2C%20quiero%20cotizar%20un%20mueble"
        target="_blank"
        rel="noreferrer"
        aria-label="Escríbenos por WhatsApp"
        title="Escríbenos por WhatsApp"
      >
        <IconWhatsApp size={25} />
      </a>

      <div className={`toast ${toast ? 'is-visible' : ''}`} role="status" aria-live="polite">
        <span className="toast__icon">
          <IconCheck size={15} />
        </span>
        {toast}
      </div>
    </>
  )
}
