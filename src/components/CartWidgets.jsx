import { Link } from 'react-router-dom'
import { Minus, Plus, Trash2 } from 'lucide-react'
import { FREE_SHIPPING_THRESHOLD } from '../data/products'
import { formatPrice } from '../utils/format'
import { useShop } from '../context/ShopContext'

export function CartLine({ item }) {
  const { setQty, removeFromCart } = useShop()

  return (
    <article className="flex gap-3 border-b border-white/10 py-4">
      <Link to={`/products/${item.id}`} className="shrink-0">
        <img src={item.image} alt="" className="h-20 w-20 rounded-2xl object-cover" />
      </Link>
      <div className="min-w-0 flex-1">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <Link to={`/products/${item.id}`} className="line-clamp-2 font-display text-base text-white hover:text-[#C8CDD4]">
              {item.name}
            </Link>
            <p className="mt-1 text-sm text-[#C8CDD4]">{formatPrice(item.price)}</p>
          </div>
          <button
            type="button"
            onClick={() => removeFromCart(item.id)}
            aria-label={`Remove ${item.name}`}
            className="grid h-11 w-11 shrink-0 place-items-center rounded-full text-[#9298A3] hover:text-white"
          >
            <Trash2 size={16} />
          </button>
        </div>
        <div className="mt-3 inline-flex items-center rounded-full border border-white/10">
          <button
            type="button"
            aria-label={`Decrease quantity of ${item.name}`}
            disabled={item.qty <= 1}
            onClick={() => setQty(item.id, item.qty - 1)}
            className="grid h-11 w-11 place-items-center disabled:opacity-30"
          >
            <Minus size={14} />
          </button>
          <span className="w-6 text-center text-sm" aria-live="polite">
            {item.qty}
          </span>
          <button
            type="button"
            aria-label={`Increase quantity of ${item.name}`}
            disabled={item.qty >= 9}
            onClick={() => setQty(item.id, item.qty + 1)}
            className="grid h-11 w-11 place-items-center disabled:opacity-30"
          >
            <Plus size={14} />
          </button>
        </div>
      </div>
    </article>
  )
}

export function ShippingMeter({ subtotal }) {
  const progress = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100)
  const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal)

  return (
    <div>
      <p className="text-xs text-[#C8CDD4]">
        {remaining === 0 ? 'You have free shipping.' : `Add ${formatPrice(remaining)} for free shipping.`}
      </p>
      <div className="mt-2 h-1 overflow-hidden rounded-full bg-white/10" aria-hidden="true">
        <div className="h-full bg-[#4F8DFF]" style={{ width: `${progress}%` }} />
      </div>
    </div>
  )
}

export function CartTotals() {
  const { subtotal, shipping, total } = useShop()

  return (
    <dl className="space-y-3 text-sm">
      <div className="flex justify-between gap-4">
        <dt className="text-[#9298A3]">Subtotal</dt>
        <dd>{formatPrice(subtotal)}</dd>
      </div>
      <div className="flex justify-between gap-4">
        <dt className="text-[#9298A3]">Shipping</dt>
        <dd>{shipping === 0 ? 'Free' : formatPrice(shipping)}</dd>
      </div>
      <div className="flex justify-between gap-4 border-t border-white/10 pt-3 font-display text-lg text-white">
        <dt>Total</dt>
        <dd>{formatPrice(total)}</dd>
      </div>
    </dl>
  )
}
