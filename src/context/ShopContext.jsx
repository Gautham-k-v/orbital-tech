import { createContext, useContext, useEffect, useMemo, useRef, useState } from 'react'
import { getProduct, shippingFor } from '../data/products'

const STORAGE_KEY = 'orbital-tech-shop'
const ShopContext = createContext(null)

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return { cart: [], wishlist: [] }
    const data = JSON.parse(raw)
    const cart = Array.isArray(data.cart)
      ? data.cart
          .filter((item) => item && getProduct(item.id) && Number(item.qty) > 0)
          .map((item) => ({ id: item.id, qty: Math.min(9, Math.round(Number(item.qty))) }))
      : []
    const wishlist = Array.isArray(data.wishlist)
      ? data.wishlist.filter((id) => typeof id === 'string' && getProduct(id))
      : []
    return { cart, wishlist }
  } catch {
    return { cart: [], wishlist: [] }
  }
}

export function ShopProvider({ children }) {
  const [cart, setCart] = useState(loadState().cart)
  const [wishlist, setWishlist] = useState(loadState().wishlist)
  const [searchOpen, setSearchOpen] = useState(false)
  const [cartOpen, setCartOpen] = useState(false)
  const [wishlistOpen, setWishlistOpen] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [toast, setToast] = useState(null)
  const toastTimer = useRef(null)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ cart, wishlist }))
  }, [cart, wishlist])

  useEffect(() => {
    const onStorage = (event) => {
      if (event.key !== STORAGE_KEY) return
      const next = loadState()
      setCart(next.cart)
      setWishlist(next.wishlist)
    }
    window.addEventListener('storage', onStorage)
    return () => window.removeEventListener('storage', onStorage)
  }, [])

  const overlayOpen = searchOpen || cartOpen || wishlistOpen || menuOpen

  useEffect(() => {
    document.body.style.overflow = overlayOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [overlayOpen])

  const showToast = (message) => {
    setToast({ id: Date.now(), message })
    window.clearTimeout(toastTimer.current)
    toastTimer.current = window.setTimeout(() => setToast(null), 2800)
  }

  const closeOverlays = () => {
    setSearchOpen(false)
    setCartOpen(false)
    setWishlistOpen(false)
    setMenuOpen(false)
  }

  useEffect(() => {
    const onKey = (event) => {
      if (event.key === 'Escape') closeOverlays()
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        setMenuOpen(false)
        setCartOpen(false)
        setWishlistOpen(false)
        setSearchOpen((open) => !open)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const addToCart = (id, qty = 1) => {
    if (!getProduct(id)) return
    setCart((prev) => {
      const found = prev.find((item) => item.id === id)
      if (!found) return [...prev, { id, qty: Math.min(9, qty) }]
      return prev.map((item) =>
        item.id === id ? { ...item, qty: Math.min(9, item.qty + qty) } : item,
      )
    })
    setSearchOpen(false)
    setWishlistOpen(false)
    setMenuOpen(false)
    setCartOpen(true)
    showToast('Added to bag')
  }

  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id))
  }

  const setQty = (id, qty) => {
    setCart((prev) =>
      prev.map((item) => (item.id === id ? { ...item, qty: Math.max(1, Math.min(9, qty)) } : item)),
    )
  }

  const clearCart = () => setCart([])

  const toggleWishlist = (id) => {
    if (!getProduct(id)) return
    const exists = wishlist.includes(id)
    setWishlist((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]))
    showToast(exists ? 'Removed from wishlist' : 'Saved to wishlist')
  }

  const isWishlisted = (id) => wishlist.includes(id)

  const cartItems = useMemo(
    () =>
      cart
        .map((item) => {
          const product = getProduct(item.id)
          return product ? { ...product, qty: item.qty } : null
        })
        .filter(Boolean),
    [cart],
  )

  const wishlistItems = useMemo(
    () => wishlist.map((id) => getProduct(id)).filter(Boolean),
    [wishlist],
  )

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.qty, 0)
  const shipping = shippingFor(subtotal)
  const total = subtotal + shipping
  const cartCount = cartItems.reduce((sum, item) => sum + item.qty, 0)

  const value = {
    cartItems,
    wishlistItems,
    cartCount,
    wishlistCount: wishlistItems.length,
    subtotal,
    shipping,
    total,
    addToCart,
    removeFromCart,
    setQty,
    clearCart,
    toggleWishlist,
    isWishlisted,
    searchOpen,
    setSearchOpen,
    cartOpen,
    setCartOpen,
    wishlistOpen,
    setWishlistOpen,
    menuOpen,
    setMenuOpen,
    closeOverlays,
    toast,
    showToast,
    dismissToast: () => setToast(null),
  }

  return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>
}

export function useShop() {
  const context = useContext(ShopContext)
  if (!context) throw new Error('useShop must be used within ShopProvider')
  return context
}
