import { categories } from '../../data/products'

export default function ProductFilters({ activeCategory, onCategoryChange }) {
  return (
    <div className="flex gap-2 overflow-x-auto pb-1 hide-scrollbar">
      {categories.map((cat) => {
        const isActive = activeCategory === cat.id
        return (
          <button
            key={cat.id}
            onClick={() => onCategoryChange(cat.id)}
            className={`flex-shrink-0 border px-3 py-2 text-[11px] uppercase tracking-[0.16em] transition-colors ${
              isActive
                ? 'border-[#0A0A0A] bg-[#0A0A0A] text-[#FAFAFA]'
                : 'border-[#D8D8D8] text-[#606060] hover:border-[#0A0A0A] hover:text-[#0A0A0A]'
            }`}
          >
            {cat.label}
          </button>
        )
      })}
    </div>
  )
}
