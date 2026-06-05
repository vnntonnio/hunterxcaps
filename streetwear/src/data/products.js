// ============================================================
// Mock data prepared for a future Supabase migration.
// Phase 2: replace with calls to supabase.from('products')
// ============================================================

export const INSTAGRAM_URL = 'https://www.instagram.com/hunterxcaps/'
export const INSTAGRAM_DM_URL = 'https://ig.me/m/hunterxcaps'
export const INSTAGRAM_HANDLE = '@hunterxcaps'

export const categories = [
  { id: 'all', label: 'Todo' },
  { id: 'snapbacks', label: 'Snapbacks' },
  { id: 'dad-caps', label: 'Dad caps' },
  { id: 'trucker', label: 'Trucker' },
  { id: 'beanies', label: 'Beanies' },
  { id: 'accesorios', label: 'Accesorios' },
]

export const products = [
  {
    id: 1,
    nombre: 'Gorra Vintage Washed',
    precio: 22990,
    talla: 'OS',
    categoria: 'dad-caps',
    estado: 'Disponible',
    featured: true,
    imagen: 'https://images.unsplash.com/photo-1521369909029-2afed882baee?w=900&q=80',
    imagenes: [
      'https://images.unsplash.com/photo-1521369909029-2afed882baee?w=900&q=80',
      'https://images.unsplash.com/photo-1511556820780-d912e42b4980?w=900&q=80',
    ],
    descripcion: 'Gorra seleccionada a mano con lavado natural, visera curva y desgaste parejo. Una unidad disponible.',
    tags: ['vintage', 'washed', 'one-of-one'],
  },
  {
    id: 2,
    nombre: 'Snapback Black Script',
    precio: 34990,
    talla: 'OS',
    categoria: 'snapbacks',
    estado: 'Disponible',
    featured: true,
    imagen: 'https://images.unsplash.com/photo-1514327605112-b887c0e61c0a?w=900&q=80',
    imagenes: [
      'https://images.unsplash.com/photo-1514327605112-b887c0e61c0a?w=900&q=80',
    ],
    descripcion: 'Snapback de corona estructurada, broche ajustable y bordado frontal sobrio. Lista para uso diario.',
    tags: ['snapback', 'structured', 'embroidered'],
  },
  {
    id: 3,
    nombre: 'Trucker Mesh Archive',
    precio: 54990,
    talla: 'OS',
    categoria: 'trucker',
    estado: 'Disponible',
    featured: true,
    imagen: 'https://images.unsplash.com/photo-1560774358-d727658f457c?w=900&q=80',
    imagenes: [
      'https://images.unsplash.com/photo-1560774358-d727658f457c?w=900&q=80',
    ],
    descripcion: 'Trucker cap con panel trasero mesh, fit ajustable y silueta clasica de archivo.',
    tags: ['trucker', 'mesh', 'archive'],
  },
  {
    id: 4,
    nombre: 'Cap Olive Utility',
    precio: 39990,
    talla: 'OS',
    categoria: 'dad-caps',
    estado: 'Disponible',
    featured: false,
    imagen: 'https://images.unsplash.com/photo-1534215754734-18e55d13e346?w=900&q=80',
    imagenes: [
      'https://images.unsplash.com/photo-1534215754734-18e55d13e346?w=900&q=80',
    ],
    descripcion: 'Dad cap color oliva con textura gastada y cierre metalico. Pieza liviana de uso constante.',
    tags: ['olive', 'utility', 'daily'],
  },
  {
    id: 5,
    nombre: 'Corduroy Logo Cap',
    precio: 19990,
    talla: 'OS',
    categoria: 'dad-caps',
    estado: 'Vendido',
    featured: false,
    imagen: 'https://images.unsplash.com/photo-1529958030586-3aae4ca485ff?w=900&q=80',
    imagenes: [
      'https://images.unsplash.com/photo-1529958030586-3aae4ca485ff?w=900&q=80',
    ],
    descripcion: 'Gorra de cotele con textura suave, logo pequeno y perfil bajo. Vendida desde el ultimo drop.',
    tags: ['corduroy', 'low profile', 'sold'],
  },
  {
    id: 6,
    nombre: 'Beanie Ribbed Black',
    precio: 14990,
    talla: 'OS',
    categoria: 'beanies',
    estado: 'Disponible',
    featured: false,
    imagen: 'https://images.unsplash.com/photo-1576871337632-b9aef4c17ab9?w=900&q=80',
    imagenes: [
      'https://images.unsplash.com/photo-1576871337632-b9aef4c17ab9?w=900&q=80',
    ],
    descripcion: 'Beanie acanalado de calce firme, dobladillo doble y tacto suave. Complemento esencial para invierno.',
    tags: ['beanie', 'ribbed', 'winter'],
  },
  {
    id: 7,
    nombre: 'Snapback Two Tone',
    precio: 47990,
    talla: 'OS',
    categoria: 'snapbacks',
    estado: 'Disponible',
    featured: false,
    imagen: 'https://images.unsplash.com/photo-1575428652377-a2d80e2277fc?w=900&q=80',
    imagenes: [
      'https://images.unsplash.com/photo-1575428652377-a2d80e2277fc?w=900&q=80',
    ],
    descripcion: 'Snapback bicolor con contraste marcado y broche clasico. Seleccionada por estructura y presencia.',
    tags: ['two-tone', 'snapback', 'contrast'],
  },
  {
    id: 8,
    nombre: 'Cap Chain Detail',
    precio: 24990,
    talla: 'OS',
    categoria: 'accesorios',
    estado: 'Disponible',
    featured: false,
    imagen: 'https://images.unsplash.com/photo-1516826957135-700dedea698c?w=900&q=80',
    imagenes: [
      'https://images.unsplash.com/photo-1516826957135-700dedea698c?w=900&q=80',
    ],
    descripcion: 'Cap con detalle metalico removible para elevar un outfit simple sin perder uso diario.',
    tags: ['detail', 'metal', 'accessory'],
  },
]

// Helpers
export const getFeaturedProducts = () => products.filter((p) => p.featured)
export const getProductById = (id) => products.find((p) => p.id === parseInt(id))
export const getProductsByCategory = (category) =>
  category === 'all' ? products : products.filter((p) => p.categoria === category)

export const formatPrice = (price) =>
  new Intl.NumberFormat('es-CL', { style: 'currency', currency: 'CLP' }).format(price)
