# Moises Muebles · Sitio web de muebles de melamina

Sitio web one-page para un taller de muebles de melamina a medida, construido con **React 19** y **Vite 7**. Incluye catálogo filtrable, cotización con panel lateral, selector de acabados y formulario de contacto con validación.

## Cómo arrancarlo

```bash
cd muebles-moises
npm install
npm run dev
```

Abre la URL que muestra la terminal (por defecto `http://localhost:5173`).

Para la versión de producción:

```bash
npm run build
npm run preview
```

## Funcionalidades

- **Inicio** con propuesta de valor, estadísticas y tarjeta de diseño 3D.
- **Catálogo** de 9 muebles con filtros por categoría y buscador en tiempo real.
- **Cotización**: añade muebles, ajusta cantidades, elimina artículos y envía la solicitud desde un panel lateral.
- **Sección "A medida"**: proceso de trabajo en 4 pasos y selector interactivo de 6 acabados de melamina.
- **Proyectos** en una galería tipo mosaico con categorías y ubicaciones.
- **Opiniones** de clientes y resumen de valoraciones.
- **Formulario de contacto** con validación de nombre, teléfono, correo y tipo de mueble, más pantalla de confirmación.
- **WhatsApp flotante**, navegación fija, menú móvil a pantalla completa y animaciones al hacer scroll.
- **Diseño responsive** probado de 320 px a 1440 px y soporte de `prefers-reduced-motion`.
- Imágenes locales en `public/images`, sin dependencias externas al navegar.

## Estructura

```
muebles-moises/
├─ public/
│  ├─ favicon.svg
│  └─ images/              # Fotografías de muebles e interiores
├─ src/
│  ├─ components/          # Navbar, Hero, Benefits, Catalog, CustomMade, ...
│  ├─ data/catalog.js      # Productos, proyectos, opiniones y acabados
│  ├─ utils/format.js      # Precios en soles peruanos
│  ├─ App.jsx              # Estado de la cotización y composición
│  ├─ index.css            # Estilos, paleta y responsive
│  └─ main.jsx
├─ index.html
└─ vite.config.js
```

## Personalización rápida

- **Productos, precios y proyectos:** `src/data/catalog.js`.
- **Colores y tipografías:** variables CSS al inicio de `src/index.css` (`--terra`, `--forest`, `--cream`, etc.).
- **Datos de contacto, teléfono y WhatsApp:** `Contact.jsx`, `Footer.jsx`, `Navbar.jsx` y `App.jsx`.
- **Textos principales:** `Hero.jsx`, `CustomMade.jsx` y `Catálogo` (dentro de `Catalog.jsx`).
- **Acabados de melamina:** array `finishes` en `src/data/catalog.js`.

## Créditos

Fotografías de [Unsplash](https://unsplash.com) utilizadas con fines de demostración. El nombre, la dirección, el teléfono y los precios son ficticios y pueden reemplazarse por los datos reales del negocio.
