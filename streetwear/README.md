# HUNTERXCAPS — Streetwear Premium Web Catalog

Catálogo web profesional para marca de ropa streetwear. Construido con React 19, Vite, Tailwind CSS y Framer Motion.

## Stack Tecnológico

- **React 19** + Vite
- **Tailwind CSS** v3
- **React Router** v7
- **Framer Motion** v11
- **Lucide React**

## Instalación Local

```bash
# 1. Clonar / descomprimir el proyecto
cd streetwear-catalog

# 2. Instalar dependencias
npm install

# 3. Iniciar servidor de desarrollo
npm run dev

# 4. Abrir http://localhost:5173
```

## Estructura del Proyecto

```
src/
├── assets/               # Imágenes, iconos, logo
├── components/
│   ├── ui/               # Button, Badge, Container, SectionTitle
│   ├── layout/           # Navbar, Footer, Layout
│   ├── products/         # ProductCard, ProductGrid, ProductFilters
│   └── sections/         # Hero, FeaturedProducts, BrandStory, InstagramCTA
├── pages/                # Home, Catalog, ProductDetail
├── data/products.js      # Mock data (→ Supabase en Fase 2)
├── services/             # instagramService.js
├── styles/globals.css
├── App.jsx
├── main.jsx
└── router.jsx
```

## Configuración Básica

### Cambiar nombre de marca / Instagram
Editar `src/data/products.js`:

```js
export const INSTAGRAM_URL = 'https://instagram.com/TU_USUARIO'
export const INSTAGRAM_HANDLE = '@tu_usuario'
```

### Agregar productos
En `src/data/products.js`, agregar al array `products`:

```js
{
  id: 9,
  nombre: 'Nombre del producto',
  precio: 29990,
  talla: 'M',
  categoria: 'poleras',     // poleras | polerones | pantalones | chaquetas | accesorios
  estado: 'Disponible',     // Disponible | Vendido
  featured: false,          // true = aparece en Home
  imagen: '/images/mi-imagen.jpg',
  imagenes: ['/images/mi-imagen.jpg', '/images/mi-imagen-2.jpg'],
  descripcion: 'Descripción de la prenda.',
  tags: ['tag1', 'tag2'],
}
```

### Agregar imágenes propias
Colocar en `public/images/` y referenciar como `/images/nombre.jpg`.

## Deploy en Vercel

### Opción A — GitHub (recomendado)
1. Subir proyecto a un repositorio GitHub
2. Ir a [vercel.com](https://vercel.com) → New Project
3. Importar el repositorio
4. Vercel detecta Vite automáticamente → Deploy
5. Listo 🚀

### Opción B — Vercel CLI
```bash
npm install -g vercel
vercel login
vercel --prod
```

### Variables de entorno (Fase 2)
Agregar en Vercel Dashboard → Settings → Environment Variables:

```
VITE_SUPABASE_URL=tu_supabase_url
VITE_SUPABASE_ANON_KEY=tu_supabase_key
```

---

## Roadmap de Fases

### ✅ Fase 1 — Catálogo (ACTUAL)
- Web catálogo con productos mock
- Filtros por categoría
- Detalle de producto
- Redirección a Instagram

### 🔜 Fase 2 — Backend
- Integrar Supabase como base de datos
- Panel administrador para gestión de productos
- Reemplazar `src/data/products.js` con queries a Supabase

### 🔜 Fase 3 — Inventario
- Control de stock en tiempo real
- Gestión de imágenes (Supabase Storage)
- Estadísticas básicas

### 🔜 Fase 4 — Ecommerce
- Carrito de compras
- Checkout con Mercado Pago
- Historial de pedidos

---

## Migración a Supabase (Fase 2)

La arquitectura ya está preparada. Solo necesitas:

1. Crear tabla `products` en Supabase con los mismos campos
2. Crear `src/services/supabaseClient.js`
3. Reemplazar las funciones en `src/data/products.js` con llamadas a Supabase

```js
// Ejemplo Fase 2
import { supabase } from '../services/supabaseClient'

export const getProductsByCategory = async (category) => {
  const query = supabase.from('products').select('*')
  if (category !== 'all') query.eq('categoria', category)
  const { data } = await query
  return data
}
```

---

Desarrollado para **HUNTERXCAPS** — Santiago, Chile.
