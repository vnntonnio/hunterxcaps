import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowDown, ArrowUpRight, Instagram } from 'lucide-react'
import { products } from '../../data/products'
import { instagramService } from '../../services/instagramService'

const heroItems = products.slice(0, 5)

export default function Hero() {
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setLoaded(true), 100)
    return () => clearTimeout(timer)
  }, [])

  return (
    <section className="relative min-h-screen bg-[#FAFAFA] pt-20 md:pt-24 overflow-hidden">
      <div className="mx-auto px-4 sm:px-5 md:px-8 lg:px-12 max-w-[1500px]">
        <div className="grid grid-cols-12 gap-3 md:gap-5 min-h-[calc(100vh-6rem)] pb-8">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: loaded ? 1 : 0, y: loaded ? 0 : 18 }}
            transition={{ duration: 0.75 }}
            className="col-span-12 lg:col-span-5 flex flex-col justify-between border-t border-[#0A0A0A] pt-4 md:pt-6"
          >
            <div>
              <div className="flex items-center justify-between gap-4 text-[10px] uppercase tracking-editorial text-[#606060]">
                <span>Archived caps</span>
                <span>Santiago, Chile</span>
              </div>

              <h1 className="mt-8 text-6xl font-medium uppercase leading-[0.86] text-[#0A0A0A] break-words sm:text-7xl md:text-8xl lg:text-9xl">
                Hunter
                <br />
                xCaps
              </h1>

              <p className="mt-8 max-w-sm text-sm md:text-base leading-relaxed text-[#606060] font-light">
                Curated headwear, vintage finds and one-of-one caps selected for
                shape, texture and daily wear.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-2 gap-3">
              <Link
                to="/catalogo"
                className="inline-flex items-center justify-between gap-3 border border-[#0A0A0A] bg-[#0A0A0A] px-4 py-4 text-[11px] font-medium uppercase tracking-editorial text-[#FAFAFA] transition-colors hover:bg-[#282828]"
              >
                Shop archive
                <ArrowUpRight size={14} strokeWidth={1.7} />
              </Link>
              <button
                onClick={instagramService.openProfile}
                className="inline-flex items-center justify-between gap-3 border border-[#D8D8D8] px-4 py-4 text-[11px] font-medium uppercase tracking-editorial text-[#0A0A0A] transition-all hover:border-[#0A0A0A]"
              >
                Instagram
                <Instagram size={14} strokeWidth={1.7} />
              </button>
            </div>
          </motion.div>

          <div className="col-span-12 lg:col-span-7 grid grid-cols-6 grid-rows-[repeat(10,minmax(32px,1fr))] gap-3 md:gap-5 min-h-[560px] lg:min-h-0">
            {heroItems.map((product, index) => {
              const placements = [
                'col-span-6 sm:col-span-3 row-span-5',
                'col-span-3 row-span-4',
                'col-span-3 row-span-6',
                'col-span-3 row-span-5',
                'col-span-3 row-span-5',
              ]

              return (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: loaded ? 1 : 0, y: loaded ? 0 : 24 }}
                  transition={{ duration: 0.75, delay: 0.12 + index * 0.07 }}
                  className={`group relative overflow-hidden bg-[#EFEFEF] ${placements[index]}`}
                >
                  <img
                    src={product.imagen}
                    alt={product.nombre}
                    className="h-full w-full object-cover grayscale transition duration-700 group-hover:scale-[1.03] group-hover:grayscale-0"
                    onLoad={() => setLoaded(true)}
                  />
                  <Link
                    to={`/producto/${product.id}`}
                    className="absolute inset-0 flex items-end bg-gradient-to-t from-[#0A0A0A]/65 via-transparent to-transparent p-3 md:p-4 opacity-100"
                  >
                    <div className="w-full">
                      <div className="mb-2 flex items-center justify-between text-[10px] uppercase tracking-editorial text-[#FAFAFA]/65">
                        <span>{String(index + 1).padStart(2, '0')}</span>
                        <span>{product.categoria}</span>
                      </div>
                      <p className="text-sm md:text-base font-light text-[#FAFAFA]">
                        {product.nombre}
                      </p>
                    </div>
                  </Link>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>

      <div className="absolute bottom-5 left-1/2 hidden -translate-x-1/2 md:flex items-center gap-2 text-[10px] uppercase tracking-editorial text-[#A8A8A8]">
        <ArrowDown size={13} strokeWidth={1.5} />
        Scroll
      </div>
    </section>
  )
}
