import { Route, Routes } from 'react-router-dom'
import { ShopProvider } from './context/ShopContext'
import Layout from './components/Layout'
import Home from './pages/Home'
import Products from './pages/Products'
import ProductDetail from './pages/ProductDetail'
import Collections, { CollectionDetail } from './pages/Collections'
import NewArrivalsPage from './pages/NewArrivalsPage'
import Deals from './pages/Deals'
import Journal from './pages/Journal'
import Article from './pages/Article'
import Account from './pages/Account'
import Cart from './pages/Cart'
import Wishlist from './pages/Wishlist'
import Checkout, { OrderConfirmation } from './pages/Checkout'
import NotFound from './pages/NotFound'
import { About, Careers, Contact, FAQ, Shipping, Story, Support, Warranty } from './pages/InfoPages'

export default function App() {
  return (
    <ShopProvider>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="products" element={<Products />} />
          <Route path="products/:id" element={<ProductDetail />} />
          <Route path="collections" element={<Collections />} />
          <Route path="collections/:slug" element={<CollectionDetail />} />
          <Route path="new-arrivals" element={<NewArrivalsPage />} />
          <Route path="deals" element={<Deals />} />
          <Route path="support" element={<Support />} />
          <Route path="about" element={<About />} />
          <Route path="story" element={<Story />} />
          <Route path="careers" element={<Careers />} />
          <Route path="contact" element={<Contact />} />
          <Route path="faq" element={<FAQ />} />
          <Route path="warranty" element={<Warranty />} />
          <Route path="shipping" element={<Shipping />} />
          <Route path="journal" element={<Journal />} />
          <Route path="journal/:slug" element={<Article />} />
          <Route path="account" element={<Account />} />
          <Route path="cart" element={<Cart />} />
          <Route path="wishlist" element={<Wishlist />} />
          <Route path="checkout" element={<Checkout />} />
          <Route path="order-confirmation" element={<OrderConfirmation />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </ShopProvider>
  )
}
