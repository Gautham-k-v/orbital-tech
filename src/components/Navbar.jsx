import { NavLink } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Heart, Menu, Search, ShoppingBag, User } from 'lucide-react'
import Logo from './Logo'
import { navLinks } from '../data/site'
import { useShop } from '../context/ShopContext'

function IconButton({ label, onClick, children, count }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={count ? `${label}, ${count} items` : label}
      className="relative grid h-11 w-11 place-items-center rounded-full text-[#C8CDD4] transition hover:bg-white/5 hover:text-white"
    >
      {children}
      {count > 0 ? (
        <motion.span
          key={count}
          initial={{ scale: 0.6 }}
          animate={{ scale: 1 }}
          className="absolute top-1 right-1 grid h-4 min-w-4 place-items-center rounded-full bg-[#4F8DFF] px-1 text-[10px] font-semibold text-white"
        >
          {count > 9 ? '9+' : count}
        </motion.span>
      ) : null}
    </button>
  )
}

export default function Navbar() {
  const { cartCount, wishlistCount, setSearchOpen, setCartOpen, setWishlistOpen, setMenuOpen } = useShop()

  return (
    <nav className="relative border-b border-white/10 bg-[#090A0C]/80 backdrop-blur-xl" aria-label="Primary">
      <div className="shell flex h-16 items-center gap-2">
        <div className="flex items-center gap-1">
          <button
            type="button"
            className="grid h-11 w-11 place-items-center rounded-full text-white lg:hidden"
            aria-label="Open menu"
            onClick={() => setMenuOpen(true)}
          >
            <Menu size={20} />
          </button>
          <Logo compact />
        </div>

        <ul className="hidden flex-1 items-center justify-center gap-6 lg:flex xl:gap-8">
          {navLinks.map((link) => (
            <li key={link.to}>
              <NavLink
                to={link.to}
                end={link.end}
                className={({ isActive }) =>
                  `text-[13px] tracking-wide transition ${isActive ? 'text-white' : 'text-[#9298A3] hover:text-white'}`
                }
              >
                {link.label}
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="ml-auto flex items-center lg:ml-0">
          <IconButton label="Search" onClick={() => setSearchOpen(true)}>
            <Search size={18} />
          </IconButton>
          <NavLink
            to="/account"
            aria-label="Account"
            className="hidden h-11 w-11 place-items-center rounded-full text-[#C8CDD4] transition hover:bg-white/5 hover:text-white sm:grid"
          >
            <User size={18} />
          </NavLink>
          <span className="hidden sm:contents">
            <IconButton label="Wishlist" count={wishlistCount} onClick={() => setWishlistOpen(true)}>
              <Heart size={18} />
            </IconButton>
          </span>
          <IconButton label="Shopping bag" count={cartCount} onClick={() => setCartOpen(true)}>
            <ShoppingBag size={18} />
          </IconButton>
        </div>
      </div>
    </nav>
  )
}
