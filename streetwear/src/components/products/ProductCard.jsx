import { Link } from 'react-router-dom'

export default function ProductCard({ product }) {
  const { id, nombre, precio, estado, imagen, imagen_url } = product
  const img = imagen_url || imagen
  const isAvailable = estado === 'Disponible'

  const fmt = (n) =>
    new Intl.NumberFormat('es-CL', { style: 'currency', currency: 'CLP' }).format(n)

  return (
    <Link to={`/producto/${id}`} className="group block">
      <div className="relative overflow-hidden bg-[#F2F2F2] aspect-[3/4] mb-2 sm:mb-3">
        <img
          src={img}
          alt={nombre}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          loading="lazy"
        />
        {!isAvailable && (
          <div className="absolute inset-0 bg-white/60 flex items-center justify-center">
            <span className="text-[10px] uppercase tracking-widest text-[#888]">
              Agotado
            </span>
          </div>
        )}
      </div>
      <p className="text-[12px] sm:text-[13px] text-[#0A0A0A] mb-0.5">{nombre}</p>
      <p className="text-[12px] sm:text-[13px] text-[#0A0A0A]">{fmt(precio)}</p>
    </Link>
  )
}