import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useShop } from '../context/ShopContext'
import { formatPrice } from '../utils/format'
import { Button, Field, PageHeader } from '../components/ui'
import { CartTotals } from '../components/CartWidgets'

const empty = { name: '', email: '', phone: '', address: '', city: '', pincode: '' }

export default function Checkout() {
  const { cartItems, total, clearCart } = useShop()
  const [form, setForm] = useState(empty)
  const [errors, setErrors] = useState({})
  const navigate = useNavigate()

  function update(event) {
    setForm((prev) => ({ ...prev, [event.target.name]: event.target.value }))
    setErrors((prev) => ({ ...prev, [event.target.name]: '' }))
  }

  function submit(event) {
    event.preventDefault()
    const next = {}
    if (!form.name.trim()) next.name = 'Enter your name.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) next.email = 'Enter a valid email address.'
    if (!/^\d{10}$/.test(form.phone.trim())) next.phone = 'Enter a 10-digit phone number.'
    if (form.address.trim().length < 5) next.address = 'Enter a delivery address.'
    if (!form.city.trim()) next.city = 'Enter a city.'
    if (!/^\d{6}$/.test(form.pincode.trim())) next.pincode = 'Enter a 6-digit PIN code.'
    setErrors(next)
    if (Object.keys(next).length || cartItems.length === 0) return

    const order = {
      id: `ORB-${Math.floor(100000 + Math.random() * 900000)}`,
      ...form,
      total,
      items: cartItems.map((item) => ({ id: item.id, name: item.name, qty: item.qty, price: item.price })),
      placedAt: new Date().toISOString(),
    }
    localStorage.setItem('orbital-tech-order', JSON.stringify(order))
    clearCart()
    navigate('/order-confirmation', { state: { order } })
  }

  if (cartItems.length === 0) {
    return (
      <>
        <PageHeader eyebrow="Checkout" title="Your bag is empty." description="Add a device before checkout." />
        <div className="shell py-10">
          <Button to="/products">Browse products</Button>
        </div>
      </>
    )
  }

  return (
    <>
      <PageHeader
        eyebrow="Checkout"
        title="Delivery details"
        description="This is a demonstration. No payment is taken and nothing is shipped."
      />
      <div className="shell grid items-start gap-10 py-10 lg:grid-cols-[1.1fr_0.9fr] md:py-14">
        <form onSubmit={submit} noValidate className="space-y-5">
          <Field id="checkout-name" name="name" label="Full name" value={form.name} onChange={update} error={errors.name} autoComplete="name" />
          <Field id="checkout-email" name="email" type="email" label="Email" value={form.email} onChange={update} error={errors.email} autoComplete="email" />
          <Field id="checkout-phone" name="phone" inputMode="numeric" label="Phone" value={form.phone} onChange={update} error={errors.phone} autoComplete="tel" />
          <Field id="checkout-address" name="address" label="Address" value={form.address} onChange={update} error={errors.address} autoComplete="street-address" />
          <div className="grid gap-5 sm:grid-cols-2">
            <Field id="checkout-city" name="city" label="City" value={form.city} onChange={update} error={errors.city} autoComplete="address-level2" />
            <Field id="checkout-pin" name="pincode" inputMode="numeric" label="PIN code" value={form.pincode} onChange={update} error={errors.pincode} autoComplete="postal-code" />
          </div>
          <Button type="submit" className="w-full sm:w-auto">
            Place order
          </Button>
        </form>
        <aside className="rounded-3xl border border-white/10 bg-[#17191D] p-6">
          <h2 className="font-display text-xl">Order summary</h2>
          <ul className="mt-4 space-y-3 text-sm">
            {cartItems.map((item) => (
              <li key={item.id} className="flex justify-between gap-4">
                <span className="text-[#C8CDD4]">
                  {item.name} × {item.qty}
                </span>
                <span>{formatPrice(item.price * item.qty)}</span>
              </li>
            ))}
          </ul>
          <div className="mt-5">
            <CartTotals />
          </div>
          <Link to="/cart" className="mt-4 inline-block text-sm text-[#9298A3] hover:text-white">
            Edit bag
          </Link>
        </aside>
      </div>
    </>
  )
}

export function OrderConfirmation() {
  const stored = typeof window !== 'undefined' ? localStorage.getItem('orbital-tech-order') : null
  let order = null
  try {
    order = stored ? JSON.parse(stored) : null
  } catch {
    order = null
  }

  if (!order) {
    return (
      <>
        <PageHeader eyebrow="Checkout" title="No order to show." />
        <div className="shell py-10">
          <Button to="/products">Return to products</Button>
        </div>
      </>
    )
  }

  return (
    <div className="shell max-w-2xl py-16 md:py-24">
      <p className="eyebrow">Confirmed</p>
      <h1 className="mt-4 font-display text-4xl tracking-[-0.03em] sm:text-6xl">Order recorded.</h1>
      <p className="mt-4 text-[#C8CDD4]">
        Order <span className="text-white">{order.id}</span> is recorded on this device. No payment was captured.
      </p>
      <ul className="mt-8 space-y-2 text-sm text-[#C8CDD4]">
        {order.items.map((item) => (
          <li key={item.id} className="flex justify-between gap-4 border-b border-white/10 py-3">
            <span>
              {item.name} × {item.qty}
            </span>
            <span>{formatPrice(item.price * item.qty)}</span>
          </li>
        ))}
      </ul>
      <p className="mt-4 font-display text-2xl">{formatPrice(order.total)}</p>
      <p className="mt-2 text-sm text-[#9298A3]">
        Deliver to {order.name}, {order.city} {order.pincode}
      </p>
      <Button to="/products" className="mt-8">
        Continue browsing
      </Button>
    </div>
  )
}
