import { useState } from 'react'
import { Link } from 'react-router-dom'
import { faqs } from '../data/site'
import { Button, Field, PageHeader } from '../components/ui'

function Prose({ children }) {
  return <div className="shell max-w-3xl py-10 md:py-14">{children}</div>
}

export function About() {
  return (
    <>
      <PageHeader
        eyebrow="Company"
        title="About Us"
        description="Orbital Tech edits premium electronics for people who notice the difference."
      />
      <Prose>
        <img src="/images/earth.jpg" alt="Earth seen from orbit" className="mb-8 aspect-[16/8] w-full rounded-3xl object-cover" />
        <div className="space-y-4 text-base leading-relaxed text-[#C8CDD4]">
          <p>
            ORBITAL TECH is a house for machines that earn their place. Laptops, phones, audio, wearables, and gaming — chosen for how they feel after the unboxing, not how they read on a spec sheet.
          </p>
          <p>
            We sell authentic products, stand behind a two-year warranty, and keep the path from choice to doorstep short. Technology. Elevated. is not a slogan we print and forget. It is the filter.
          </p>
        </div>
      </Prose>
    </>
  )
}

export function Story() {
  return (
    <>
      <PageHeader eyebrow="Company" title="Our Story" description="A store built around restraint." />
      <Prose>
        <div className="space-y-4 text-base leading-relaxed text-[#C8CDD4]">
          <p>
            Orbital started as a private list: the devices a small group of engineers and editors would actually recommend to a friend. The list stayed short. The standard did not.
          </p>
          <p>
            We opened the doors so that list could live in one place — with honest pricing in rupees, real warranty support, and photography that shows the object instead of a lifestyle it cannot keep.
          </p>
          <p>
            The name is deliberate. Orbit is motion with discipline. Technology should move you forward without asking you to carry the noise.
          </p>
        </div>
      </Prose>
    </>
  )
}

export function Careers() {
  const roles = [
    { title: 'Retail Editor', place: 'Bengaluru', note: 'Shape the catalog. Write with precision. Say no often.' },
    { title: 'Support Specialist', place: 'Remote, India', note: 'Warranty, delivery, and the note a customer sends at 11pm.' },
    { title: 'Studio Producer', place: 'Mumbai', note: 'Photograph the work so it looks like itself.' },
  ]

  return (
    <>
      <PageHeader
        eyebrow="Company"
        title="Careers"
        description="We hire rarely, and deliberately. If the work sounds like yours, write to us."
      />
      <div className="shell grid gap-4 py-10 md:py-14">
        {roles.map((role) => (
          <article key={role.title} className="rounded-3xl border border-white/10 bg-[#17191D] p-6">
            <h2 className="font-display text-2xl">{role.title}</h2>
            <p className="mt-1 text-sm text-[#4F8DFF]">{role.place}</p>
            <p className="mt-3 text-sm text-[#C8CDD4]">{role.note}</p>
          </article>
        ))}
        <p className="text-sm text-[#9298A3]">
          Send a short note and a link to your work through the <Link to="/contact" className="text-white underline">contact form</Link>.
        </p>
      </div>
    </>
  )
}

export function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [errors, setErrors] = useState({})
  const [success, setSuccess] = useState('')

  function update(event) {
    setForm((prev) => ({ ...prev, [event.target.name]: event.target.value }))
    setErrors((prev) => ({ ...prev, [event.target.name]: '' }))
  }

  function submit(event) {
    event.preventDefault()
    const next = {}
    if (!form.name.trim()) next.name = 'Enter your name.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) next.email = 'Enter a valid email address.'
    if (form.message.trim().length < 8) next.message = 'Tell us a little more.'
    setErrors(next)
    if (Object.keys(next).length) {
      setSuccess('')
      return
    }
    setSuccess('Message received. This demonstration stores it on your device only — nothing is sent to a server.')
    const existing = JSON.parse(localStorage.getItem('orbital-tech-messages') || '[]')
    localStorage.setItem(
      'orbital-tech-messages',
      JSON.stringify([{ ...form, at: new Date().toISOString() }, ...(Array.isArray(existing) ? existing : [])].slice(0, 20)),
    )
    setForm({ name: '', email: '', message: '' })
  }

  return (
    <>
      <PageHeader eyebrow="Support" title="Contact" description="Orders, warranty, or a question about a device. We read everything." />
      <div className="shell max-w-xl py-10 md:py-14">
        {success ? (
          <p role="status" className="mb-6 rounded-2xl border border-[#4F8DFF]/30 bg-[#4F8DFF]/10 p-4 text-sm">
            {success}
          </p>
        ) : null}
        <form onSubmit={submit} noValidate className="space-y-5">
          <Field id="name" name="name" label="Name" value={form.name} onChange={update} error={errors.name} autoComplete="name" />
          <Field id="email" name="email" type="email" label="Email" value={form.email} onChange={update} error={errors.email} autoComplete="email" />
          <Field id="message" name="message" as="textarea" label="Message" value={form.message} onChange={update} error={errors.message} />
          <Button type="submit">Send message</Button>
        </form>
      </div>
    </>
  )
}

export function FAQ() {
  return (
    <>
      <PageHeader eyebrow="Support" title="FAQs" description="Shipping, warranty, returns, and what this demonstration does not do." />
      <div className="shell max-w-3xl space-y-3 py-10 md:py-14">
        {faqs.map((item) => (
          <details key={item.question} className="group rounded-3xl border border-white/10 bg-[#17191D] px-5 py-4">
            <summary className="cursor-pointer list-none font-display text-lg text-white">
              <span className="flex items-center justify-between gap-4">
                {item.question}
                <span className="text-[#9298A3] group-open:rotate-45" aria-hidden="true">+</span>
              </span>
            </summary>
            <p className="mt-3 text-sm leading-relaxed text-[#C8CDD4]">{item.answer}</p>
          </details>
        ))}
      </div>
    </>
  )
}

export function Warranty() {
  return (
    <>
      <PageHeader eyebrow="Support" title="Warranty" description="Two years. Clear terms. A person at the other end." />
      <Prose>
        <div className="space-y-4 text-base leading-relaxed text-[#C8CDD4]">
          <p>Every Orbital Tech device includes a two-year limited warranty against manufacturing defects, in addition to any coverage the maker provides.</p>
          <p>The warranty covers faults in materials and workmanship under normal use. It does not cover accidental damage, liquid ingress beyond the stated rating, or wear from use.</p>
          <p>To start a claim, write through the contact form with your order number and a short description. We reply with the next step — repair, replacement, or a return label when that is the right outcome.</p>
        </div>
      </Prose>
    </>
  )
}

export function Shipping() {
  return (
    <>
      <PageHeader eyebrow="Support" title="Shipping & Returns" description="Free above ₹5,000. Straightforward everywhere else." />
      <Prose>
        <div className="space-y-4 text-base leading-relaxed text-[#C8CDD4]">
          <p>Orders of ₹5,000 and above ship free across India. Orders below that threshold include a flat shipping fee of ₹199, shown before you place the order.</p>
          <p>Metro deliveries typically arrive in 2–4 business days. The rest of India is usually 4–7 business days from the day we hand the parcel over.</p>
          <p>Unopened accessories may be returned within 7 days. Opened electronics follow the warranty if something is wrong, and we replace anything that arrives damaged or incorrect.</p>
          <p>This website is a front-end demonstration. Placing an order does not charge a card and does not dispatch a parcel.</p>
        </div>
      </Prose>
    </>
  )
}

export function Support() {
  const cards = [
    { title: 'Contact', to: '/contact', copy: 'A question about an order, a product, or a claim.' },
    { title: 'FAQs', to: '/faq', copy: 'Shipping thresholds, returns, and how checkout works here.' },
    { title: 'Warranty', to: '/warranty', copy: 'Two-year cover and how to start a claim.' },
    { title: 'Shipping & Returns', to: '/shipping', copy: 'Timelines, fees, and what can come back.' },
  ]

  return (
    <>
      <PageHeader eyebrow="Support" title="We stay after the sale." description="Choose the desk that matches the question." />
      <div className="shell grid gap-4 py-10 sm:grid-cols-2 md:py-14">
        {cards.map((card) => (
          <Link key={card.to} to={card.to} className="rounded-3xl border border-white/10 bg-[#17191D] p-6 transition hover:border-[#4F8DFF]/40">
            <h2 className="font-display text-2xl">{card.title}</h2>
            <p className="mt-2 text-sm text-[#C8CDD4]">{card.copy}</p>
          </Link>
        ))}
      </div>
    </>
  )
}
