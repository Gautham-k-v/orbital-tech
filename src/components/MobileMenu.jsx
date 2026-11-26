import { useEffect } from 'react'
import { NavLink } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Heart, User, X } from 'lucide-react'
import Logo from './Logo'
import { footer, navLinks } from '../data/site'
import { useShop } from '../context/ShopContext'

export default function MobileMenu() {
  const { menuOpen, setMenuOpen, setWishlistOpen, wishlistCount } = useShop()

  useEffect(() => {
    if (!menuOpen) return undefined
    const close = document.getElementById('mobile-menu-close')
    close?.focus()
    return undefined
  }, [menuOpen])

  return (
    <AnimatePresence>
      {menuOpen ? (
        <motion.div
          className="fixed inset-0 z-50 bg-[#090A0C]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          role="dialog"
          aria-modal="true"
          aria-label="Mobile menu"
        >
          <div className="shell flex h-16 items-center justify-between">
            <Logo />
            <button
              id="mobile-menu-close"
              type="button"
              aria-label="Close menu"
              onClick={() => setMenuOpen(false)}
              className="grid h-11 w-11 place-items-center rounded-full text-white"
            >
              <X size={20} />
            </button>
          </div>
          <div className="shell flex h-[calc(100%-4rem)] flex-col pb-10">
            <nav className="mt-6" aria-label="Mobile">
              <ul className="space-y-2">
                {navLinks.map((link, index) => (
                  <motion.li
                    key={link.to}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.05 * index }}
                  >
                    <NavLink
                      to={link.to}
                      end={link.end}
                      onClick={() => setMenuOpen(false)}
                      className="block py-2 font-display text-4xl tracking-[-0.03em] text-white"
                    >
                      {link.label}
                    </NavLink>
                  </motion.li>
                ))}
              </ul>
            </nav>
            <div className="mt-auto space-y-4 border-t border-white/10 pt-6">
              <NavLink to="/account" onClick={() => setMenuOpen(false)} className="flex items-center gap-3 text-[#C8CDD4]">
                <User size={18} /> Account
              </NavLink>
              <button
                type="button"
                className="flex items-center gap-3 text-[#C8CDD4]"
                onClick={() => {
                  setMenuOpen(false)
                  setWishlistOpen(true)
                }}
              >
                <Heart size={18} /> Wishlist{wishlistCount ? ` (${wishlistCount})` : ''}
              </button>
              <div className="flex flex-wrap gap-x-4 gap-y-2 pt-2 text-sm text-[#9298A3]">
                {footer.support.map((link) => (
                  <NavLink key={link.to} to={link.to} onClick={() => setMenuOpen(false)} className="hover:text-white">
                    {link.label}
                  </NavLink>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}
