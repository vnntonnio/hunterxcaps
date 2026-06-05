import { Instagram } from 'lucide-react'
import Badge from '../ui/Badge'
import { formatPrice } from '../../data/products'
import { instagramService } from '../../services/instagramService'

export default function ProductCard({ product }) {
  const { id, nombre, precio, talla, estado, imagen } = product
  const isAvailable = estado === 'Disponible'

  return (
    <article className="bg-[#FAFAFA]">
      <div className="relative aspect-[4/5] overflow-hidden bg-[#F1F1F1]">
        <img
          src={imagen}
          alt={nombre}
          className="h-full w-full object-cover object-center"
          loading="lazy"
        />
        <div className="absolute left-2 top-2">
          <Badge variant={isAvailable ? 'available' : 'sold'}>{estado}</Badge>
        </div>
      </div>

      <div className="pt-3">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="text-sm font-medium text-[#0A0A0A]">{nombre}</h3>
            <p className="mt-1 text-[11px] uppercase tracking-[0.16em] text-[#888888]">
              ID {String(id).padStart(2, '0')} / {talla}
            </p>
          </div>
          <p className="whitespace-nowrap text-sm text-[#0A0A0A]">{formatPrice(precio)}</p>
        </div>

        <button
          onClick={() => instagramService.consultProduct(nombre, id)}
          disabled={!isAvailable}
          className="mt-3 flex w-full items-center justify-center gap-2 border border-[#0A0A0A] px-3 py-2.5 text-[11px] uppercase tracking-[0.16em] text-[#0A0A0A] transition-colors hover:bg-[#0A0A0A] hover:text-[#FAFAFA] disabled:border-[#D8D8D8] disabled:text-[#A8A8A8] disabled:hover:bg-transparent"
        >
          <Instagram size={13} strokeWidth={1.6} />
          {isAvailable ? 'Comprar por Instagram' : 'Vendido'}
        </button>
      </div>
    </article>
  )
}
