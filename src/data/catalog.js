export const categories = [
  'Todos',
  'Cocinas',
  'Closets',
  'Salas',
  'Escritorios',
  'Baños',
  'Comercial',
]

export const products = [
  {
    id: 'cocina-moderna',
    name: 'Cocina moderna',
    category: 'Cocinas',
    description: 'Muebles bajos y altos con frente en melamina, herrajes de cierre suave y organización interior.',
    price: 3890,
    tag: 'Más vendido',
    image: '/images/cocina-moderna.jpg',
  },
  {
    id: 'closet-empotrado',
    name: 'Closet empotrado',
    category: 'Closets',
    description: 'Closet de piso a techo con puertas corredizas, cajoneras y barrales a la medida de tu dormitorio.',
    price: 2450,
    tag: 'Favorito',
    image: '/images/closet-empotrado.jpg',
  },
  {
    id: 'mueble-tv',
    name: 'Mueble TV flotante',
    category: 'Salas',
    description: 'Mueble suspendido con nichos, cajones y luces LED para un salón moderno y ordenado.',
    price: 1290,
    image: '/images/mueble-tv.jpg',
  },
  {
    id: 'escritorio',
    name: 'Escritorio home office',
    category: 'Escritorios',
    description: 'Escritorio con cajonera, pasa cables y repisa superior. Ideal para trabajar sin distracciones.',
    price: 890,
    tag: 'Nuevo',
    image: '/images/escritorio.jpg',
  },
  {
    id: 'vanitorio',
    name: 'Vanitorio suspendido',
    category: 'Baños',
    description: 'Mueble de baño resistente a la humedad, con lavabo sobrepuesto y cajones organizadores.',
    price: 1150,
    image: '/images/vanitorio.jpg',
  },
  {
    id: 'repostero',
    name: 'Repostero alto',
    category: 'Cocinas',
    description: 'Despensero de piso a techo con entrepaños ajustables y puertas de apertura total.',
    price: 1690,
    image: '/images/repostero.jpg',
  },
  {
    id: 'walk-in',
    name: 'Closet walk-in',
    category: 'Closets',
    description: 'Vestidor abierto con módulos combinables, isla central y acabados de alta resistencia.',
    price: 4200,
    tag: 'Premium',
    image: '/images/walk-in.jpg',
  },
  {
    id: 'estanteria',
    name: 'Estantería modular',
    category: 'Salas',
    description: 'Sistema de estantes y nichos a medida para libros, objetos y equipos de sonido.',
    price: 950,
    image: '/images/estanteria.jpg',
  },
  {
    id: 'recepcion',
    name: 'Recepción para oficina',
    category: 'Comercial',
    description: 'Mostrador de recepción con frentes de melamina, cajonera y espacio para branding.',
    price: 2800,
    image: '/images/recepcion.jpg',
  },
]

export const projects = [
  {
    title: 'Cocina integral en Surco',
    category: 'Cocina',
    image: '/images/proyecto-1.jpg',
    tall: true,
  },
  {
    title: 'Closet a medida en La Molina',
    category: 'Closet',
    image: '/images/proyecto-2.jpg',
  },
  {
    title: 'Dormitorio y vestidor en Miraflores',
    category: 'Closet',
    image: '/images/proyecto-3.jpg',
  },
  {
    title: 'Sala y mueble TV en San Borja',
    category: 'Sala',
    image: '/images/proyecto-4.jpg',
  },
  {
    title: 'Home office en Barranco',
    category: 'Escritorio',
    image: '/images/proyecto-5.jpg',
  },
  {
    title: 'Oficina corporativa en San Isidro',
    category: 'Comercial',
    image: '/images/proyecto-6.jpg',
  },
]

export const testimonials = [
  {
    name: 'Valeria Castro',
    project: 'Cocina integral · Surco',
    quote:
      'Entendieron exactamente lo que quería. El diseño 3D me ayudó a decidir los colores y la instalación quedó impecable. Parece una cocina de revista.',
    initials: 'VC',
  },
  {
    name: 'Jorge Salazar',
    project: 'Closet y vestidor · La Molina',
    quote:
      'Cumplieron los plazos y el presupuesto sin sorpresas. La melamina es de muy buena calidad y los herrajes se sienten firmes. Ya los recomendé a mi familia.',
    initials: 'JS',
  },
  {
    name: 'Diana Paredes',
    project: 'Home office · Barranco',
    quote:
      'Necesitaba un escritorio que aprovechara un espacio pequeño. Moises diseñó algo funcional, bonito y con espacio para todo. Excelente atención de principio a fin.',
    initials: 'DP',
  },
]

export const finishes = [
  { id: 'blanco', name: 'Blanco Nube', swatch: 'linear-gradient(135deg, #fbf9f4, #e9e4da)', light: true },
  { id: 'roble', name: 'Roble Natural', swatch: 'linear-gradient(135deg, #d3ab7a, #b78a55)', light: true },
  { id: 'nogal', name: 'Nogal Oscuro', swatch: 'linear-gradient(135deg, #81552f, #5c3a1e)', light: false },
  { id: 'grafito', name: 'Gris Grafito', swatch: 'linear-gradient(135deg, #6c706e, #474c49)', light: false },
  { id: 'arena', name: 'Arena Suave', swatch: 'linear-gradient(135deg, #e3d3b8, #cbb695)', light: true },
  { id: 'oliva', name: 'Verde Oliva', swatch: 'linear-gradient(135deg, #7c8565, #5c6548)', light: false },
]

export const processSteps = [
  {
    title: 'Escuchamos tu idea',
    text: 'Visitamos tu espacio, tomamos medidas y conversamos sobre lo que necesitas.',
  },
  {
    title: 'Diseño 3D',
    text: 'Te mostramos una propuesta con distribución, colores y acabados antes de fabricar.',
  },
  {
    title: 'Fabricación',
    text: 'Cortamos y armamos en nuestro taller con maquinaria CNC y materiales premium.',
  },
  {
    title: 'Instalación',
    text: 'Montamos tu mueble, ajustamos cada detalle y te entregamos todo limpio.',
  },
]
