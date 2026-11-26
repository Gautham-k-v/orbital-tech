import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { getArticle } from '../data/site'
import { getCollection, getProduct } from '../data/products'
import { useShop } from '../context/ShopContext'
import AnnouncementBar from './AnnouncementBar'
import Navbar from './Navbar'
import MobileMenu from './MobileMenu'
import Footer from './Footer'
import SearchModal from './SearchModal'
import CartDrawer from './CartDrawer'
import WishlistPanel from './WishlistPanel'

const titles = {
  '/': 'ORBITAL TECH — Technology. Elevated.',
  '/products': 'Products — ORBITAL TECH',
  '/collections': 'Collections — ORBITAL TECH',
  '/new-arrivals': 'New Arrivals — ORBITAL TECH',
  '/deals': 'Deals — ORBITAL TECH',
  '/support': 'Support — ORBITAL TECH',
  '/about': 'About Us — ORBITAL TECH',
  '/story': 'Our Story — ORBITAL TECH',
  '/journal': 'Tech Journal — ORBITAL TECH',
  '/careers': 'Careers — ORBITAL TECH',
  '/contact': 'Contact — ORBITAL TECH',
  '/faq': 'FAQs — ORBITAL TECH',
  '/warranty': 'Warranty — ORBITAL TECH',
  '/shipping': 'Shipping & Returns — ORBITAL TECH',
  '/account': 'Account — ORBITAL TECH',
  '/cart': 'Bag — ORBITAL TECH',
  '/wishlist': 'Wishlist — ORBITAL TECH',
  '/checkout': 'Checkout — ORBITAL TECH',
  '/order-confirmation': 'Order confirmed — ORBITAL TECH',
}

export default function Layout() {
  const { pathname, hash } = useLocation()
  const { closeOverlays, toast, dismissToast } = useShop()

  useEffect(() => {
    closeOverlays()
    if (hash) {
      const node = document.querySelector(hash)
      if (node) {
        window.setTimeout(() => node.scrollIntoView({ behavior: 'smooth' }), 40)
        return
      }
    }
    window.scrollTo(0, 0)
  }, [pathname, hash])

  useEffect(() => {
    const productMatch = pathname.match(/^\/products\/([^/]+)/)
    if (productMatch) {
      const product = getProduct(productMatch[1])
      document.title = product ? `${product.name} — ORBITAL TECH` : 'Product — ORBITAL TECH'
      return
    }
    const articleMatch = pathname.match(/^\/journal\/([^/]+)/)
    if (articleMatch) {
      const article = getArticle(articleMatch[1])
      document.title = article ? `${article.title} — ORBITAL TECH` : 'Journal — ORBITAL TECH'
      return
    }
    const collectionMatch = pathname.match(/^\/collections\/([^/]+)/)
    if (collectionMatch) {
      const collection = getCollection(collectionMatch[1])
      document.title = collection ? `${collection.title} — ORBITAL TECH` : 'Collection — ORBITAL TECH'
      return
    }
    document.title = titles[pathname] || 'ORBITAL TECH — Technology. Elevated.'
  }, [pathname])

  return (
    <div className="flex min-h-screen flex-col bg-[#090A0C] text-[#F5F7FA]">
      <a href="#content" className="skip-link">
        Skip to content
      </a>
      <header className="sticky top-0 z-40">
        <AnnouncementBar />
        <Navbar />
      </header>
      <main id="content" className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <MobileMenu />
      <SearchModal />
      <CartDrawer />
      <WishlistPanel />
      <AnimatePresence>
        {toast ? (
          <motion.div
            key={toast.id}
            role="status"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            className="fixed bottom-5 left-1/2 z-[70] w-[min(92vw,420px)] -translate-x-1/2 rounded-full border border-white/10 bg-[#17191D] px-5 py-3 text-center text-sm text-white shadow-2xl"
            onClick={dismissToast}
          >
            {toast.message}
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  )
}
