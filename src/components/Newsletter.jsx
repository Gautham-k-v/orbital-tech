import { useState } from 'react'
import { Check } from 'lucide-react'
import { Button } from './ui'

const STORAGE_KEY = 'orbital-tech-newsletter'
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export default function Newsletter() {
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  function handleSubmit(event) {
    event.preventDefault()
    const value = email.trim()
    if (!value) {
      setSuccess('')
      setError('Enter your email address.')
      return
    }
    if (!EMAIL.test(value)) {
      setSuccess('')
      setError('Enter a valid email address.')
      return
    }

    const existing = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]')
    const list = Array.isArray(existing) ? existing : []
    const normalised = value.toLowerCase()
    if (!list.includes(normalised)) {
      list.push(normalised)
      localStorage.setItem(STORAGE_KEY, JSON.stringify(list))
      setSuccess('You’re on the list. We’ll send launches, offers, and technology worth your time.')
    } else {
      setSuccess('You’re already on the list. We’ll be in touch.')
    }
    setError('')
    setEmail('')
  }

  return (
    <section id="newsletter" className="pb-20 md:pb-28" aria-labelledby="newsletter-heading">
      <div className="shell">
        <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-[#17191D] px-5 py-12 sm:px-10 md:px-14 md:py-16">
          <div className="pointer-events-none absolute -top-24 -right-16 h-72 w-72 rounded-full bg-[#4F8DFF]/20 blur-3xl" />
          <div className="relative grid items-center gap-10 lg:grid-cols-2">
            <div>
              <p className="eyebrow">Newsletter</p>
              <h2 id="newsletter-heading" className="mt-3 font-display text-4xl tracking-[-0.03em] sm:text-5xl">
                Stay Ahead of the Curve.
              </h2>
              <p className="mt-4 max-w-md text-base leading-relaxed text-[#C8CDD4]">
                Discover new technology, exclusive launches, special offers, and the latest innovations.
              </p>
            </div>

            {success ? (
              <div role="status" className="flex items-start gap-3 rounded-3xl border border-[#4F8DFF]/30 bg-[#4F8DFF]/10 p-5">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#4F8DFF] text-white">
                  <Check size={18} aria-hidden="true" />
                </span>
                <p className="text-sm leading-relaxed text-[#F5F7FA]">{success}</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-3">
                <label htmlFor="newsletter-email" className="sr-only">
                  Email address
                </label>
                <div className="flex flex-col gap-3 sm:flex-row">
                  <input
                    id="newsletter-email"
                    type="email"
                    inputMode="email"
                    autoComplete="email"
                    placeholder="Email address"
                    value={email}
                    onChange={(event) => {
                      setEmail(event.target.value)
                      if (error) setError('')
                    }}
                    aria-invalid={Boolean(error)}
                    aria-describedby={error ? 'newsletter-error' : undefined}
                    className={`h-12 w-full rounded-full border bg-[#090A0C] px-5 text-sm text-white outline-none placeholder:text-[#9298A3] ${
                      error ? 'border-red-400/70' : 'border-white/10 focus:border-[#4F8DFF]'
                    }`}
                  />
                  <Button type="submit" className="w-full sm:w-auto">
                    Subscribe
                  </Button>
                </div>
                {error ? (
                  <p id="newsletter-error" role="alert" className="text-sm text-red-300">
                    {error}
                  </p>
                ) : (
                  <p className="text-xs text-[#9298A3]">No noise. Only launches, offers, and the occasional note.</p>
                )}
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
