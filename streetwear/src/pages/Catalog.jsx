import { useState, useEffect, useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import ProductGrid from '../components/products/ProductGrid'
import ProductFilters from '../components/products/ProductFilters'
import { getProductsByCategory } from '../data/products'

export default function Catalog() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [activeCategory, setActiveCategory] = useState(
    searchParams.get('categoria') || 'all'
  )

  useEffect(() => {
    document.title = 'Catalogo - HunterXCaps'
  }, [])

  const filtered = useMemo(
    () => getProductsByCategory(activeCategory),
    [activeCategory]
  )

  const handleCategoryChange = (cat) => {
    setActiveCategory(cat)
    if (cat === 'all') {
      setSearchParams({})
    } else {
      setSearchParams({ categoria: cat })
    }
  }

  return (
    <div className="min-h-screen bg-[#FAFAFA]">
      <section className="mx-auto max-w-6xl px-4 py-10 md:px-6 md:py-14">
        <div className="mb-6 border-b border-[#D8D8D8] pb-4">
          <p className="text-[10px] uppercase tracking-[0.2em] text-[#888888]">
            Full catalog
          </p>
          <h1 className="mt-1 text-3xl font-medium uppercase tracking-[0.08em] text-[#0A0A0A]">
            Catalogo
          </h1>
          <p className="mt-3 text-sm text-[#606060]">
            {filtered.length} {filtered.length === 1 ? 'producto' : 'productos'}
          </p>
        </div>

        <div className="mb-8">
          <ProductFilters activeCategory={activeCategory} onCategoryChange={handleCategoryChange} />
        </div>

        <ProductGrid products={filtered} />
      </section>
    </div>
  )
}
