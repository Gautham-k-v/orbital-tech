import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Heart, X } from 'lucide-react'
import { formatPrice } from '../utils/format'
import { useShop } from '../context/ShopContext'
import { Button } from './ui'

export function WishlistRow({ product }) {
  const { addToCart, toggleWishlist } = useShop()

  return (
    <article className="flex gap-3 border-b border-white/10 py-4">
      <Link to={`/products/${product.id}`} className="shrink-0">
        <img src={product.image} alt="" className="h-20 w-20 rounded-2xl object-cover" />
      </Link>
      <div className="min-w-0 flex-1">
        <Link to={`/products/${product.id}`} className="line-clamp-2 font-display text-base text-white hover:text-[#C8CDD4]">
          {product.name}
        </Link>
        <p className="mt-1 text-sm text-[#C8CDD4]">{formatPrice(product.price)}</p>
        <div className="mt-3 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => addToCart(product.id)}
            className="h-11 rounded-full bg-[#F5F7FA] px-4 text-[11px] font-semibold tracking-[0.14em] text-[#090A0C] uppercase"
          >
            Add to cart
          </button>
          <button
            type="button"
            onClick={() => toggleWishlist(product.id)}
            className="h-11 rounded-full border border-white/15 px-4 text-[11px] font-semibold tracking-[0.14em] text-white uppercase"
          >
            Remove
          </button>
        </div>
      </div>
    </article>
  )
}

export default function WishlistPanel() {
  const { wishlistOpen, setWishlistOpen, wishlistItems } = useShop()

  useEffect(() => {
    if (!wishlistOpen) return undefined
    document.getElementById('wishlist-close')?.focus()
    return undefined
  }, [wishlistOpen])

  return (
    <AnimatePresence>
      {wishlistOpen ? (
        <>
          <motion.div
            className="fixed inset-0 z-50 bg-black/65 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setWishlistOpen(false)}
          />
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label="Wishlist"
            className="fixed top-0 right-0 z-50 flex h-full w-full max-w-md flex-col border-l border-white/10 bg-[#17191D]"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
              <h2 className="font-display text-xl">Wishlist ({wishlistItems.length})</h2>
              <button
                id="wishlist-close"
                type="button"
                aria-label="Close wishlist"
                onClick={() => setWishlistOpen(false)}
                className="grid h-11 w-11 place-items-center rounded-full"
              >
                <X size={18} />
              </button>
            </div>
            {wishlistItems.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
                <span className="grid h-14 w-14 place-items-center rounded-full border border-white/10 text-[#4F8DFF]">
                  <Heart size={22} aria-hidden="true" />
                </span>
                <p className="mt-5 font-display text-2xl">Nothing saved yet.</p>
                <p className="mt-2 text-sm text-[#9298A3]">Tap the heart on a product to keep it here.</p>
                <Button to="/products" className="mt-6" onClick={() => setWishlistOpen(false)}>
                  Browse products
                </Button>
              </div>
            ) : (
              <>
                <div className="flex-1 overflow-y-auto px-5">
                  {wishlistItems.map((product) => (
                    <WishlistRow key={product.id} product={product} />
                  ))}
                </div>
                <div className="border-t border-white/10 px-5 py-5">
                  <Link
                    to="/wishlist"
                    onClick={() => setWishlistOpen(false)}
                    className="block text-center text-[12px] font-semibold tracking-[0.14em] text-[#C8CDD4] uppercase hover:text-white"
                  >
                    Open wishlist
                  </Link>
                </div>
              </>
            )}
          </motion.aside>
        </>
      ) : null}
    </AnimatePresence>
  )
}
