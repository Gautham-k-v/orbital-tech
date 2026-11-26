import { useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Search, X } from 'lucide-react'
import { searchProducts } from '../data/products'
import { formatPrice } from '../utils/format'
import { useShop } from '../context/ShopContext'

const suggestions = ['Computers', 'Audio', 'Gaming', 'Smartphones', 'Wearables']

export default function SearchModal() {
  const { searchOpen, setSearchOpen } = useShop()
  const [query, setQuery] = useState('')
  const [active, setActive] = useState(0)
  const inputRef = useRef(null)
  const navigate = useNavigate()
  const results = useMemo(() => searchProducts(query).slice(0, 8), [query])

  useEffect(() => {
    if (!searchOpen) return undefined
    setQuery('')
    setActive(0)
    const timer = window.setTimeout(() => inputRef.current?.focus(), 40)
    return () => window.clearTimeout(timer)
  }, [searchOpen])

  useEffect(() => {
    setActive(0)
  }, [query])

  const close = () => setSearchOpen(false)

  const go = (id) => {
    close()
    navigate(`/products/${id}`)
  }

  const onKeyDown = (event) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault()
      setActive((index) => Math.min(results.length - 1, index + 1))
    }
    if (event.key === 'ArrowUp') {
      event.preventDefault()
      setActive((index) => Math.max(0, index - 1))
    }
    if (event.key === 'Enter' && results[active]) {
      event.preventDefault()
      go(results[active].id)
    }
  }

  return (
    <AnimatePresence>
      {searchOpen ? (
        <motion.div
          className="fixed inset-0 z-50 flex items-start justify-center bg-black/70 px-4 pt-[12vh] backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onMouseDown={close}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Search products"
            className="w-full max-w-2xl overflow-hidden rounded-3xl border border-white/10 bg-[#17191D] shadow-2xl"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            onMouseDown={(event) => event.stopPropagation()}
          >
            <div className="flex items-center gap-3 border-b border-white/10 px-4">
              <Search size={18} className="shrink-0 text-[#9298A3]" aria-hidden="true" />
              <label htmlFor="site-search" className="sr-only">
                Search by product or category
              </label>
              <input
                id="site-search"
                ref={inputRef}
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                onKeyDown={onKeyDown}
                placeholder="Search products or categories"
                className="h-14 w-full bg-transparent text-base text-white outline-none placeholder:text-[#9298A3]"
                role="combobox"
                aria-expanded="true"
                aria-controls="search-results"
                aria-activedescendant={results[active] ? `search-option-${results[active].id}` : undefined}
                autoComplete="off"
              />
              <button type="button" onClick={close} aria-label="Close search" className="grid h-11 w-11 place-items-center text-[#C8CDD4]">
                <X size={18} />
              </button>
            </div>

            <div className="max-h-[50vh] overflow-y-auto p-2">
              {!query.trim() ? (
                <div className="px-3 py-4">
                  <p className="text-[11px] font-semibold tracking-[0.18em] text-[#9298A3] uppercase">Try a category</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {suggestions.map((item) => (
                      <button
                        key={item}
                        type="button"
                        onClick={() => setQuery(item)}
                        className="h-10 rounded-full border border-white/10 px-4 text-sm text-[#C8CDD4] hover:border-[#4F8DFF]/40 hover:text-white"
                      >
                        {item}
                      </button>
                    ))}
                  </div>
                </div>
              ) : results.length === 0 ? (
                <div className="px-4 py-10 text-center">
                  <p className="font-display text-2xl">No matches for “{query.trim()}”.</p>
                  <p className="mt-2 text-sm text-[#9298A3]">Try a product name or a category like Audio, Gaming, or Wearables.</p>
                </div>
              ) : (
                <ul id="search-results" role="listbox" aria-label="Search results">
                  {results.map((product, index) => (
                    <li key={product.id}>
                      <button
                        id={`search-option-${product.id}`}
                        type="button"
                        role="option"
                        aria-selected={index === active}
                        onMouseEnter={() => setActive(index)}
                        onClick={() => go(product.id)}
                        className={`flex w-full items-center gap-3 rounded-2xl px-3 py-2 text-left ${
                          index === active ? 'bg-white/5' : ''
                        }`}
                      >
                        <img src={product.image} alt="" className="h-14 w-14 rounded-xl object-cover" />
                        <span className="min-w-0 flex-1">
                          <span className="block truncate text-sm text-white">{product.name}</span>
                          <span className="block text-xs text-[#9298A3]">{product.category}</span>
                        </span>
                        <span className="text-sm text-[#C8CDD4]">{formatPrice(product.price)}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
            <div className="flex items-center justify-between border-t border-white/10 px-4 py-3 text-[11px] tracking-wide text-[#9298A3] uppercase">
              <span>Esc to close</span>
              {query.trim() && results.length > 0 ? (
                <button
                  type="button"
                  className="text-[#C8CDD4] hover:text-white"
                  onClick={() => {
                    close()
                    navigate(`/products?q=${encodeURIComponent(query.trim())}`)
                  }}
                >
                  View all results
                </button>
              ) : (
                <span>⌘K</span>
              )}
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}
