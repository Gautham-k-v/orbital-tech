import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import { Heart } from 'lucide-react'
import { discountPercent, formatPrice } from '../utils/format'
import { useShop } from '../context/ShopContext'
import { Stars } from './ui'

export default function ProductCard({ product, badge }) {
  const { addToCart, toggleWishlist, isWishlisted } = useShop()
  const saved = isWishlisted(product.id)
  const reduce = useReducedMotion()
  const [failed, setFailed] = useState(false)
  const discount = discountPercent(product)
  const label = badge || (discount && product.badge === 'Sale' ? `−${discount}%` : product.badge)

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-white/8 bg-[#17191D] transition duration-500 hover:-translate-y-1.5 hover:border-[#4F8DFF]/40 hover:shadow-[0_24px_60px_rgba(0,0,0,0.35)]">
      <div className="relative aspect-[5/4] overflow-hidden bg-[#101216]">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(79,141,255,0.18),transparent_68%)]" />
        <Link to={`/products/${product.id}`} className="relative block h-full" tabIndex={-1} aria-hidden="true">
          {failed ? (
            <div className="grid h-full place-items-center font-display text-4xl text-[#4F8DFF]">{product.name.slice(0, 1)}</div>
          ) : (
            <img
              src={product.image}
              alt={product.alt}
              className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
              loading="lazy"
              onError={() => setFailed(true)}
            />
          )}
        </Link>
        {label ? (
          <span className="absolute top-3 left-3 rounded-full bg-[#090A0C]/75 px-3 py-1 text-[10px] font-semibold tracking-[0.16em] text-white uppercase backdrop-blur">
            {label}
          </span>
        ) : null}
        <motion.button
          type="button"
          aria-label={saved ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
          aria-pressed={saved}
          onClick={() => toggleWishlist(product.id)}
          whileTap={reduce ? undefined : { scale: 0.9 }}
          className="absolute top-3 right-3 grid h-11 w-11 place-items-center rounded-full border border-white/10 bg-[#090A0C]/70 text-white backdrop-blur"
        >
          <Heart size={16} className={saved ? 'fill-white text-white' : 'text-white'} />
        </motion.button>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <p className="text-[11px] font-semibold tracking-[0.18em] text-[#9298A3] uppercase">{product.category}</p>
        <h3 className="mt-2 font-display text-xl tracking-tight text-white">
          <Link to={`/products/${product.id}`} className="hover:text-[#C8CDD4]">
            {product.name}
          </Link>
        </h3>
        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[#9298A3]">{product.description}</p>
        <div className="mt-3 flex items-center gap-2">
          <Stars value={product.rating} />
          <span className="text-xs text-[#9298A3]">
            {product.rating.toFixed(1)} ({product.reviews})
          </span>
        </div>
        <div className="mt-5 flex items-center justify-between gap-3">
          <div>
            <p className="font-display text-lg text-white">{formatPrice(product.price)}</p>
            {product.originalPrice ? (
              <p className="text-xs text-[#9298A3] line-through">{formatPrice(product.originalPrice)}</p>
            ) : null}
          </div>
          <button
            type="button"
            onClick={() => addToCart(product.id)}
            className="h-11 shrink-0 rounded-full bg-[#F5F7FA] px-4 text-[11px] font-semibold tracking-[0.14em] text-[#090A0C] uppercase transition hover:bg-[#4F8DFF] hover:text-white"
          >
            Add to cart
          </button>
        </div>
      </div>
    </article>
  )
}
