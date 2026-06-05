import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import ProductCard from '../products/ProductCard'
import { getFeaturedProducts } from '../../data/products'

export default function FeaturedProducts() {
  const featured = getFeaturedProducts()

  return (
    <section className="border-y border-[#0A0A0A] bg-[#FAFAFA] py-14 md:py-20">
      <div className="mx-auto px-4 sm:px-5 md:px-8 lg:px-12 max-w-[1500px]">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-10 flex flex-col gap-6 md:mb-14 md:flex-row md:items-end md:justify-between"
        >
          <div>
            <p className="mb-3 text-[10px] uppercase tracking-editorial text-[#606060]">
              Current archive
            </p>
            <h2 className="text-4xl font-medium uppercase leading-none text-[#0A0A0A] md:text-6xl">
              Latest selection
            </h2>
          </div>
          <Link
            to="/catalogo"
            className="hidden items-center gap-2 border-b border-[#0A0A0A] pb-1 text-[11px] uppercase tracking-editorial text-[#0A0A0A] transition-colors hover:text-[#606060] md:flex group"
          >
            View all
            <ArrowRight size={12} strokeWidth={1.5} className="transition-transform group-hover:translate-x-0.5" />
          </Link>
        </motion.div>

        <div className="grid grid-cols-1 gap-px border border-[#D8D8D8] bg-[#D8D8D8] sm:grid-cols-3">
          {featured.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>

        <div className="mt-10 md:hidden">
          <Link
            to="/catalogo"
            className="flex items-center justify-center gap-2 border border-[#0A0A0A] py-4 text-[11px] uppercase tracking-editorial text-[#0A0A0A] transition-all"
          >
            Ver catalogo completo
            <ArrowRight size={12} strokeWidth={1.5} />
          </Link>
        </div>
      </div>
    </section>
  )
}
