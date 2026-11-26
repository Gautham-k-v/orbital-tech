import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Heart } from 'lucide-react'
import { getProduct, relatedProducts } from '../data/products'
import { formatPrice } from '../utils/format'
import { useShop } from '../context/ShopContext'
import ProductCard from '../components/ProductCard'
import { Button, Stars } from '../components/ui'
import NotFound from './NotFound'

export default function ProductDetail() {
  const { id } = useParams()
  const product = getProduct(id)
  const { addToCart, toggleWishlist, isWishlisted } = useShop()
  const [image, setImage] = useState(0)
  const [qty, setQty] = useState(1)

  useEffect(() => {
    setImage(0)
    setQty(1)
  }, [id])

  if (!product) return <NotFound />

  const saved = isWishlisted(product.id)
  const gallery = product.images?.length ? product.images : [product.image]
  const related = relatedProducts(product)

  return (
    <div className="shell py-10 md:py-14">
      <nav aria-label="Breadcrumb" className="text-sm text-[#9298A3]">
        <ol className="flex flex-wrap items-center gap-2">
          <li>
            <Link to="/" className="hover:text-white">Home</Link>
          </li>
          <li aria-hidden="true">/</li>
          <li>
            <Link to={`/products?category=${encodeURIComponent(product.category)}`} className="hover:text-white">
              {product.category}
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li className="text-[#F5F7FA]">{product.name}</li>
        </ol>
      </nav>

      <div className="mt-8 grid items-start gap-10 lg:grid-cols-2">
        <div>
          <div className="overflow-hidden rounded-3xl border border-white/10 bg-[#17191D]">
            <img src={gallery[image]} alt={product.alt} className="aspect-[5/4] w-full object-cover" />
          </div>
          {gallery.length > 1 ? (
            <div className="mt-3 flex gap-3">
              {gallery.map((src, index) => (
                <button
                  key={src}
                  type="button"
                  onClick={() => setImage(index)}
                  aria-label={`Show image ${index + 1} of ${product.name}`}
                  className={`overflow-hidden rounded-2xl border ${index === image ? 'border-[#4F8DFF]' : 'border-white/10'}`}
                >
                  <img src={src} alt="" className="h-20 w-20 object-cover" />
                </button>
              ))}
            </div>
          ) : null}
        </div>

        <div>
          <p className="text-[11px] font-semibold tracking-[0.18em] text-[#4F8DFF] uppercase">{product.badge}</p>
          <h1 className="mt-3 font-display text-4xl tracking-[-0.03em] sm:text-5xl">{product.name}</h1>
          <div className="mt-4 flex items-center gap-3">
            <Stars value={product.rating} />
            <span className="text-sm text-[#9298A3]">
              {product.rating.toFixed(1)} · {product.reviews} reviews
            </span>
          </div>
          <div className="mt-6 flex items-end gap-3">
            <p className="font-display text-3xl">{formatPrice(product.price)}</p>
            {product.originalPrice ? (
              <p className="mb-1 text-[#9298A3] line-through">{formatPrice(product.originalPrice)}</p>
            ) : null}
          </div>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-[#C8CDD4]">{product.details}</p>

          <div className="mt-6 flex items-center gap-3">
            <label htmlFor="qty" className="text-[11px] font-semibold tracking-[0.16em] text-[#9298A3] uppercase">
              Qty
            </label>
            <select
              id="qty"
              value={qty}
              onChange={(event) => setQty(Number(event.target.value))}
              className="h-11 rounded-full border border-white/10 bg-[#17191D] px-4 text-sm outline-none"
            >
              {Array.from({ length: 9 }, (_, index) => index + 1).map((value) => (
                <option key={value} value={value}>
                  {value}
                </option>
              ))}
            </select>
          </div>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Button className="w-full sm:flex-1" onClick={() => addToCart(product.id, qty)}>
              Add to cart
            </Button>
            <button
              type="button"
              aria-pressed={saved}
              onClick={() => toggleWishlist(product.id)}
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-white/15 px-5 text-[11px] font-semibold tracking-[0.14em] uppercase"
            >
              <Heart size={16} className={saved ? 'fill-white' : ''} aria-hidden="true" />
              {saved ? 'Saved' : 'Save'}
            </button>
          </div>
          <p className="mt-4 text-sm text-[#9298A3]">Complimentary shipping on orders above ₹5,000. Two-year limited warranty.</p>

          <dl className="mt-10 grid grid-cols-1 gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/10 sm:grid-cols-2">
            {product.specs.map((spec) => (
              <div key={spec.label} className="bg-[#17191D] px-5 py-4">
                <dt className="text-[11px] font-semibold tracking-[0.16em] text-[#9298A3] uppercase">{spec.label}</dt>
                <dd className="mt-1 text-sm text-white">{spec.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <section className="mt-16 md:mt-24" aria-labelledby="related-heading">
        <h2 id="related-heading" className="font-display text-3xl tracking-tight sm:text-4xl">
          Also in orbit
        </h2>
        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {related.map((item) => (
            <ProductCard key={item.id} product={item} />
          ))}
        </div>
      </section>
    </div>
  )
}
