import { useEffect } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { getProductById, products } from '../data/products'

export default function ProductDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const product = getProductById(id)

  useEffect(() => {
    if (product) document.title = `${product.nombre} — HUNTERXCAPS`
    window.scrollTo(0, 0)
  }, [product])

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4">
        <p className="text-sm text-[#888] uppercase tracking-widest">Producto no encontrado</p>
        <Link to="/catalogo" className="text-xs uppercase tracking-widest underline">
          Volver al catálogo
        </Link>
      </div>
    )
  }

  const { nombre, precio, talla, estado, descripcion, imagenes, imagen, imagen_url, tags, categoria } = product
  const isAvailable = estado === 'Disponible'
  const images = imagenes?.length ? imagenes : [imagen_url || imagen]
  const related = products.filter(p => p.categoria === categoria && p.id !== product.id).slice(0, 4)

  const fmt = (n) =>
    new Intl.NumberFormat('es-CL', { style: 'currency', currency: 'CLP' }).format(n)

  const handleComprar = () => {
    window.open('https://www.instagram.com/hunterxcaps/', '_blank', 'noopener,noreferrer')
  }

  return (
    <div className="min-h-screen bg-white">

      {/* Back */}
      <div className="max-w-screen-xl mx-auto px-4 sm:px-8 md:px-10 pt-20 sm:pt-24 pb-4">
        <button
          onClick={() => navigate(-1)}
          className="text-[11px] uppercase tracking-widest text-[#888] hover:text-black transition-colors"
        >
          ← Volver
        </button>
      </div>

      {/* Main layout */}
      <div className="max-w-screen-xl mx-auto px-4 sm:px-8 md:px-10 pb-16">
        <div className="flex flex-col md:grid md:grid-cols-2 gap-6 md:gap-12">

          {/* Imágenes */}
          <div className="grid grid-cols-2 gap-2">
            {images.map((img, i) => (
              <div
                key={i}
                className={`bg-[#F2F2F2] overflow-hidden ${
                  images.length === 1 ? 'col-span-2 aspect-[3/4]' : 'aspect-[4/5]'
                }`}
              >
                <img
                  src={img}
                  alt={`${nombre} ${i + 1}`}
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
          </div>

          {/* Info — en mobile va debajo de las imágenes */}
          <div className="flex flex-col justify-start md:pt-2">
            <h1 className="text-xl sm:text-2xl font-medium text-[#0A0A0A] mb-2">
              {nombre}
            </h1>
            <p className="text-lg sm:text-xl text-[#0A0A0A] mb-6 sm:mb-8">
              {fmt(precio)}
            </p>

            {/* Detalles */}
            <div className="space-y-2 mb-6 sm:mb-8 text-sm text-[#0A0A0A]">
              {talla && (
                <p>Talla: <span className="font-medium">{talla}</span></p>
              )}
              {descripcion && (
                <p className="text-[#444] leading-relaxed">{descripcion}</p>
              )}
              {tags?.map(tag => (
                <p key={tag} className="text-[#666]">{tag}</p>
              ))}
            </div>

            {/* Botón */}
            {isAvailable ? (
              <button
                onClick={handleComprar}
                className="w-full py-4 bg-[#0A0A0A] text-white text-[11px] uppercase tracking-widest hover:bg-[#333] transition-colors"
              >
                Comprar por Instagram
              </button>
            ) : (
              <button
                disabled
                className="w-full py-4 bg-[#D1D1D1] text-white text-[11px] uppercase tracking-widest cursor-not-allowed"
              >
                Agotado
              </button>
            )}

            {/* Nota */}
            <p className="mt-3 text-[11px] text-[#aaa] text-center uppercase tracking-widest">
              Pago y envío coordinado por Instagram
            </p>
          </div>

        </div>
      </div>

      {/* Productos relacionados */}
      {related.length > 0 && (
        <div className="max-w-screen-xl mx-auto px-4 sm:px-8 md:px-10 py-10 sm:py-12 border-t border-[#eee]">
          <h2 className="text-[11px] uppercase tracking-widest text-[#0A0A0A] mb-6 sm:mb-8">
            También te puede gustar
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 sm:gap-4">
            {related.map(p => (
              <Link key={p.id} to={`/producto/${p.id}`} className="group block">
                <div className="bg-[#F2F2F2] aspect-[3/4] overflow-hidden mb-2">
                  <img
                    src={p.imagen_url || p.imagen}
                    alt={p.nombre}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                </div>
                <p className="text-[12px] text-[#0A0A0A]">{p.nombre}</p>
                <p className="text-[12px] text-[#0A0A0A]">{fmt(p.precio)}</p>
              </Link>
            ))}
          </div>
        </div>
      )}

    </div>
  )
}