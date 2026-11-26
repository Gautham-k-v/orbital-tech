import { Link } from 'react-router-dom'
import Logo from './Logo'
import { footer } from '../data/site'

const socials = [
  {
    label: 'Instagram',
    href: 'https://www.instagram.com/',
    icon: (
      <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.7">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    label: 'YouTube',
    href: 'https://www.youtube.com/',
    icon: (
      <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true" fill="currentColor">
        <path d="M22 12.2s0-3.2-.4-4.6c-.2-.9-.9-1.6-1.8-1.8C18.2 5.4 12 5.4 12 5.4s-6.2 0-7.8.4c-.9.2-1.6.9-1.8 1.8C2 9 2 12.2 2 12.2s0 3.2.4 4.6c.2.9.9 1.6 1.8 1.8 1.6.4 7.8.4 7.8.4s6.2 0 7.8-.4c.9-.2 1.6-.9 1.8-1.8.4-1.4.4-4.6.4-4.6zM10 15.2V9.2l5.2 3-5.2 3z" />
      </svg>
    ),
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/',
    icon: (
      <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true" fill="currentColor">
        <path d="M4.7 3.3A1.8 1.8 0 1 0 4.7 7a1.8 1.8 0 0 0 0-3.7zM3.2 8.6h3V20.7h-3V8.6zM9.2 8.6h2.9v1.6h.1c.4-.8 1.4-1.7 3-1.7 3.2 0 3.8 2.1 3.8 4.8v7.4h-3v-6.6c0-1.6 0-3.6-2.2-3.6s-2.5 1.7-2.5 3.5v6.7h-3V8.6z" />
      </svg>
    ),
  },
  {
    label: 'X',
    href: 'https://x.com/',
    icon: (
      <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true" fill="currentColor">
        <path d="M14.7 10.3 21.4 3h-1.6l-5.8 6.4L9.3 3H3.4l7 10L3.4 21h1.6l6.2-6.8L14.7 21h5.9l-7.3-10.7zm-2.2 2.4-.7-1L5.6 4.2h2.4l4.5 6.3.7 1 6 8.3h-2.4l-4.8-6.7z" />
      </svg>
    ),
  },
]

function Column({ title, links }) {
  return (
    <div>
      <h2 className="text-[11px] font-semibold tracking-[0.2em] text-[#9298A3] uppercase">{title}</h2>
      <ul className="mt-4 space-y-2.5">
        {links.map((link) => (
          <li key={link.to}>
            <Link to={link.to} className="text-sm text-[#C8CDD4] transition hover:text-white">
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#0C0D10]">
      <div className="shell grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <Logo />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-[#C8CDD4]">Technology designed to move you forward.</p>
          <p className="mt-6 text-[11px] font-semibold tracking-[0.2em] text-[#9298A3] uppercase">Follow us</p>
          <div className="mt-3 flex gap-2">
            {socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noreferrer"
                aria-label={social.label}
                className="grid h-11 w-11 place-items-center rounded-full border border-white/10 text-[#C8CDD4] transition hover:border-[#4F8DFF]/50 hover:text-white"
              >
                {social.icon}
              </a>
            ))}
          </div>
        </div>
        <Column title="Products" links={footer.products} />
        <Column title="Company" links={footer.company} />
        <Column title="Support" links={footer.support} />
      </div>
      <div className="border-t border-white/10">
        <div className="shell flex flex-col gap-2 py-5 text-xs text-[#9298A3] sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} ORBITAL TECH. All rights reserved.</p>
          <p>Technology. Elevated.</p>
        </div>
      </div>
    </footer>
  )
}
