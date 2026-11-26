import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { categories, products, searchProducts } from '../data/products'
import ProductCard from '../components/ProductCard'
import { PageHeader } from '../components/ui'

const sorts = [
  { id: 'featured', label: 'Featured' },
  { id: 'price-asc', label: 'Price: Low to high' },
  { id: 'price-desc', label: 'Price: High to low' },
  { id: 'rating', label: 'Top rated' },
]

export default function Products() {
  const [params, setParams] = useSearchParams()
  const category = params.get('category') || 'All'
  const query = params.get('q') || ''
  const [sort, setSort] = useState('featured')

  const filtered = useMemo(() => {
    const base = query ? searchProducts(query) : products
    const byCategory = category === 'All' ? base : base.filter((product) => product.category === category)
    const next = [...byCategory]
    if (sort === 'price-asc') next.sort((a, b) => a.price - b.price)
    if (sort === 'price-desc') next.sort((a, b) => b.price - a.price)
    if (sort === 'rating') next.sort((a, b) => b.rating - a.rating)
    return next
  }, [category, query, sort])

  const setCategory = (next) => {
    const updated = new URLSearchParams(params)
    if (next === 'All') updated.delete('category')
    else updated.set('category', next)
    setParams(updated)
  }

  return (
    <>
      <PageHeader
        eyebrow="Catalog"
        title={query ? `Results for “${query}”` : category === 'All' ? 'All Products' : category}
        description="Laptops, phones, sound, wearables, and gaming — edited to a single standard."
      />
      <div className="shell py-10 md:py-14">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 lg:mx-0 lg:flex-wrap lg:px-0" role="tablist" aria-label="Filter by category">
            {['All', ...categories.map((item) => item.id)].map((item) => {
              const active = category === item
              return (
                <button
                  key={item}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setCategory(item)}
                  className={`h-11 shrink-0 rounded-full px-4 text-sm transition ${
                    active ? 'bg-[#F5F7FA] text-[#090A0C]' : 'border border-white/10 text-[#C8CDD4] hover:text-white'
                  }`}
                >
                  {item}
                </button>
              )
            })}
          </div>
          <label className="flex items-center gap-3 text-sm text-[#9298A3]">
            Sort
            <select
              value={sort}
              onChange={(event) => setSort(event.target.value)}
              className="h-11 rounded-full border border-white/10 bg-[#17191D] px-4 text-sm text-white outline-none"
            >
              {sorts.map((option) => (
                <option key={option.id} value={option.id}>
                  {option.label}
                </option>
              ))}
            </select>
          </label>
        </div>

        <p className="mt-6 text-sm text-[#9298A3]">
          {filtered.length} {filtered.length === 1 ? 'product' : 'products'}
        </p>

        {filtered.length === 0 ? (
          <div className="py-20 text-center">
            <p className="font-display text-3xl">Nothing in this orbit yet.</p>
            <button type="button" onClick={() => setCategory('All')} className="mt-6 text-sm text-[#4F8DFF]">
              Clear filters
            </button>
          </div>
        ) : (
          <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {filtered.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </>
  )
}
