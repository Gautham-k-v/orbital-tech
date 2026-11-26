import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { formatPrice } from '../utils/format'
import { useShop } from '../context/ShopContext'
import { Button, Field, PageHeader } from '../components/ui'

const PROFILE_KEY = 'orbital-tech-account'
const ORDER_KEY = 'orbital-tech-order'

export default function Account() {
  const { cartCount, wishlistCount } = useShop()
  const [profile, setProfile] = useState(null)
  const [form, setForm] = useState({ name: '', email: '' })
  const [errors, setErrors] = useState({})
  const [order, setOrder] = useState(null)

  useEffect(() => {
    const saved = localStorage.getItem(PROFILE_KEY)
    const last = localStorage.getItem(ORDER_KEY)
    if (saved) setProfile(JSON.parse(saved))
    if (last) setOrder(JSON.parse(last))
  }, [])

  function submit(event) {
    event.preventDefault()
    const next = {}
    if (!form.name.trim()) next.name = 'Enter your name.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) next.email = 'Enter a valid email address.'
    setErrors(next)
    if (Object.keys(next).length) return
    const value = { name: form.name.trim(), email: form.email.trim() }
    localStorage.setItem(PROFILE_KEY, JSON.stringify(value))
    setProfile(value)
  }

  function signOut() {
    localStorage.removeItem(PROFILE_KEY)
    setProfile(null)
    setForm({ name: '', email: '' })
  }

  return (
    <>
      <PageHeader
        eyebrow="Account"
        title={profile ? `Hello, ${profile.name.split(' ')[0]}.` : 'Your account'}
        description="Profiles stay on this device. There is no password and no remote account."
      />
      <div className="shell grid gap-6 py-10 md:grid-cols-2 md:py-14">
        <section className="rounded-3xl border border-white/10 bg-[#17191D] p-6">
          {profile ? (
            <>
              <h2 className="font-display text-2xl">{profile.name}</h2>
              <p className="mt-1 text-sm text-[#C8CDD4]">{profile.email}</p>
              <dl className="mt-6 grid grid-cols-2 gap-3 text-sm">
                <div className="rounded-2xl bg-[#090A0C] p-4">
                  <dt className="text-[#9298A3]">Bag</dt>
                  <dd className="mt-1 font-display text-2xl">{cartCount}</dd>
                </div>
                <div className="rounded-2xl bg-[#090A0C] p-4">
                  <dt className="text-[#9298A3]">Wishlist</dt>
                  <dd className="mt-1 font-display text-2xl">{wishlistCount}</dd>
                </div>
              </dl>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link to="/wishlist" className="text-sm text-white underline">View wishlist</Link>
                <Link to="/cart" className="text-sm text-white underline">View bag</Link>
              </div>
              <button type="button" onClick={signOut} className="mt-6 text-sm text-[#9298A3] hover:text-white">
                Sign out
              </button>
            </>
          ) : (
            <form onSubmit={submit} noValidate className="space-y-5">
              <Field id="account-name" label="Name" value={form.name} error={errors.name} autoComplete="name" onChange={(event) => setForm((prev) => ({ ...prev, name: event.target.value }))} />
              <Field id="account-email" type="email" label="Email" value={form.email} error={errors.email} autoComplete="email" onChange={(event) => setForm((prev) => ({ ...prev, email: event.target.value }))} />
              <Button type="submit">Save profile</Button>
            </form>
          )}
        </section>
        <section className="rounded-3xl border border-white/10 bg-[#17191D] p-6">
          <h2 className="font-display text-2xl">Latest order</h2>
          {order ? (
            <div className="mt-4 text-sm text-[#C8CDD4]">
              <p className="text-white">{order.id}</p>
              <p className="mt-1">{order.email}</p>
              <p className="mt-3">{formatPrice(order.total)}</p>
              <ul className="mt-3 space-y-1">
                {order.items.map((item) => (
                  <li key={item.id}>
                    {item.name} × {item.qty}
                  </li>
                ))}
              </ul>
            </div>
          ) : (
            <p className="mt-4 text-sm text-[#9298A3]">No orders on this device yet.</p>
          )}
        </section>
      </div>
    </>
  )
}
