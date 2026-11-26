import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ShoppingBag, X } from 'lucide-react'
import { useShop } from '../context/ShopContext'
import { Button } from './ui'
import { CartLine, CartTotals, ShippingMeter } from './CartWidgets'

export default function CartDrawer() {
  const { cartOpen, setCartOpen, cartItems, cartCount, subtotal } = useShop()

  useEffect(() => {
    if (!cartOpen) return undefined
    document.getElementById('cart-close')?.focus()
    return undefined
  }, [cartOpen])

  return (
    <AnimatePresence>
      {cartOpen ? (
        <>
          <motion.div
            className="fixed inset-0 z-50 bg-black/65 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setCartOpen(false)}
          />
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label="Shopping bag"
            className="fixed top-0 right-0 z-50 flex h-full w-full max-w-md flex-col border-l border-white/10 bg-[#17191D]"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
              <h2 className="font-display text-xl">Bag ({cartCount})</h2>
              <button id="cart-close" type="button" aria-label="Close shopping bag" onClick={() => setCartOpen(false)} className="grid h-11 w-11 place-items-center rounded-full">
                <X size={18} />
              </button>
            </div>

            {cartItems.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
                <span className="grid h-14 w-14 place-items-center rounded-full border border-white/10 text-[#4F8DFF]">
                  <ShoppingBag size={22} aria-hidden="true" />
                </span>
                <p className="mt-5 font-display text-2xl">Your bag is empty.</p>
                <p className="mt-2 text-sm text-[#9298A3]">The collection is ready when you are.</p>
                <Button to="/products" className="mt-6" onClick={() => setCartOpen(false)}>
                  Explore the collection
                </Button>
              </div>
            ) : (
              <>
                <div className="flex-1 overflow-y-auto px-5">
                  {cartItems.map((item) => (
                    <CartLine key={item.id} item={item} />
                  ))}
                </div>
                <div className="border-t border-white/10 px-5 py-5">
                  <ShippingMeter subtotal={subtotal} />
                  <div className="mt-4">
                    <CartTotals />
                  </div>
                  <Button to="/checkout" className="mt-5 w-full" onClick={() => setCartOpen(false)}>
                    Checkout
                  </Button>
                  <Link
                    to="/cart"
                    onClick={() => setCartOpen(false)}
                    className="mt-3 block text-center text-[12px] font-semibold tracking-[0.14em] text-[#C8CDD4] uppercase hover:text-white"
                  >
                    Review bag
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
