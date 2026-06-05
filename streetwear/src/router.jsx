import { createBrowserRouter } from 'react-router-dom'
import Layout from './components/layout/Layout'
import Home from './pages/Home'
import Catalog from './pages/Catalog'
import ProductDetail from './pages/ProductDetail'

// 404 page
function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center">
      <p className="text-[10px] uppercase tracking-editorial text-[#A8A8A8] mb-3">404</p>
      <h1 className="text-4xl font-light tracking-display text-[#0A0A0A] mb-8">
        Página no encontrada
      </h1>
      <a
        href="/"
        className="text-[11px] uppercase tracking-editorial text-[#0A0A0A] border-b border-[#0A0A0A] pb-0.5 hover:text-[#888888] hover:border-[#888888] transition-colors"
      >
        Volver al inicio
      </a>
    </div>
  )
}

const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true, element: <Home /> },
      { path: 'catalogo', element: <Catalog /> },
      { path: 'producto/:id', element: <ProductDetail /> },
      { path: '*', element: <NotFound /> },
    ],
  },
])

export default router
