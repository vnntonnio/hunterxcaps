import { useEffect } from 'react'
import { Instagram } from 'lucide-react'
import ProductGrid from '../components/products/ProductGrid'
import { getFeaturedProducts, products } from '../data/products'
import { instagramService } from '../services/instagramService'

export default function Home() {
  const newArrivals = getFeaturedProducts()

  useEffect(() => {
    document.title = 'HunterXCaps - Catalogo'
  }, [])

  return (
    <div className="bg-[#FAFAFA]">
      <section className="mx-auto max-w-6xl px-4 pb-10 pt-12 text-center md:px-6 md:pb-14 md:pt-16">
        <h1 className="text-4xl font-medium uppercase tracking-[0.12em] text-[#0A0A0A] md:text-6xl">
          HunterXCaps
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-[#606060]">
          Catalogo de caps, gorros y piezas seleccionadas. Para comprar, toca el producto
          y te redirige directo al Instagram con el mensaje listo para enviar.
        </p>
        <button
          onClick={instagramService.openProfile}
          className="mt-6 inline-flex items-center gap-2 border border-[#0A0A0A] px-5 py-3 text-[11px] uppercase tracking-[0.18em] text-[#0A0A0A] hover:bg-[#0A0A0A] hover:text-[#FAFAFA]"
        >
          <Instagram size={14} strokeWidth={1.6} />
          {instagramService.getHandle()}
        </button>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-8 md:px-6" id="nuevos">
        <div className="mb-6 flex items-end justify-between border-b border-[#D8D8D8] pb-3">
          <div>
            <p className="text-[10px] uppercase tracking-[0.2em] text-[#888888]">
              New arrivals
            </p>
            <h2 className="mt-1 text-2xl font-medium uppercase tracking-[0.08em] text-[#0A0A0A]">
              Nuevos ingresos
            </h2>
          </div>
          <a href="#catalogo" className="text-[11px] uppercase tracking-[0.18em] text-[#606060] hover:text-[#0A0A0A]">
            Ver catalogo
          </a>
        </div>
        <ProductGrid products={newArrivals} />
      </section>

      <section className="mx-auto max-w-6xl px-4 py-10 md:px-6" id="catalogo">
        <div className="mb-6 border-b border-[#D8D8D8] pb-3">
          <p className="text-[10px] uppercase tracking-[0.2em] text-[#888888]">
            Full catalog
          </p>
          <h2 className="mt-1 text-2xl font-medium uppercase tracking-[0.08em] text-[#0A0A0A]">
            Catalogo
          </h2>
        </div>
        <ProductGrid products={products} />
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12 md:px-6" id="contacto">
        <div className="border-t border-[#D8D8D8] pt-8 text-center">
          <p className="text-[10px] uppercase tracking-[0.2em] text-[#888888]">
            Contact
          </p>
          <h2 className="mt-2 text-2xl font-medium uppercase tracking-[0.08em] text-[#0A0A0A]">
            Contacto
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-[#606060]">
            Todas las consultas, reservas y compras se coordinan por Instagram.
            Al tocar comprar, se copia el mensaje del producto y se abre el DM.
          </p>
          <button
            onClick={instagramService.openProfile}
            className="mt-6 inline-flex items-center gap-2 bg-[#0A0A0A] px-6 py-3 text-[11px] uppercase tracking-[0.18em] text-[#FAFAFA] hover:bg-[#282828]"
          >
            <Instagram size={14} strokeWidth={1.6} />
            Ir a Instagram
          </button>
        </div>
      </section>
    </div>
  )
}
