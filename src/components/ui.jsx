import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import { Star } from 'lucide-react'

const variants = {
  primary:
    'bg-[#4F8DFF] text-white hover:bg-[#6C9DFF] shadow-[0_8px_30px_rgba(79,141,255,0.28)]',
  secondary:
    'border border-white/20 bg-white/5 text-white backdrop-blur-md hover:border-white/40 hover:bg-white/10',
  inverse: 'bg-[#F5F7FA] text-[#090A0C] hover:bg-[#4F8DFF] hover:text-white',
  ghost: 'text-[#C8CDD4] hover:text-white',
}

export function Button({
  to,
  type = 'button',
  variant = 'primary',
  className = '',
  children,
  ...props
}) {
  const reduce = useReducedMotion()
  const interaction = reduce ? {} : { whileHover: { y: -2 }, whileTap: { scale: 0.98 } }
  const inner = `inline-flex h-12 w-full items-center justify-center gap-2 rounded-full px-6 text-[11px] font-semibold tracking-[0.16em] uppercase transition-colors duration-300 disabled:pointer-events-none disabled:opacity-40 ${variants[variant]}`

  if (to) {
    return (
      <motion.div {...interaction} className={`inline-flex max-w-full ${className}`}>
        <Link to={to} className={inner} {...props}>
          {children}
        </Link>
      </motion.div>
    )
  }

  return (
    <motion.button type={type} className={`${inner} ${className}`} {...interaction} {...props}>
      {children}
    </motion.button>
  )
}

export function Stars({ value, className = '' }) {
  return (
    <div className={`flex items-center gap-0.5 ${className}`} aria-label={`Rated ${value} out of 5`}>
      {[1, 2, 3, 4, 5].map((star) => {
        const filled = value >= star - 0.25
        return (
          <Star
            key={star}
            size={14}
            aria-hidden="true"
            className={filled ? 'fill-[#4F8DFF] text-[#4F8DFF]' : 'text-[#292D33]'}
          />
        )
      })}
    </div>
  )
}

export function SectionHeading({ id, eyebrow, title, description, action }) {
  return (
    <div className="mb-10 flex flex-col gap-6 md:mb-14 md:flex-row md:items-end md:justify-between">
      <div className="max-w-2xl">
        {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
        <h2 id={id} className="mt-3 font-display text-[2rem] leading-[1.05] tracking-[-0.03em] text-[#F5F7FA] sm:text-4xl md:text-5xl">
          {title}
        </h2>
        {description ? (
          <p className="mt-4 max-w-xl text-base leading-relaxed text-[#C8CDD4] md:text-lg">{description}</p>
        ) : null}
      </div>
      {action}
    </div>
  )
}

export function PageHeader({ eyebrow, title, description }) {
  return (
    <header className="border-b border-white/10 py-12 md:py-16">
      <div className="shell">
        {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
        <h1 className="mt-4 max-w-3xl font-display text-4xl leading-[1.02] tracking-[-0.03em] sm:text-5xl md:text-6xl">
          {title}
        </h1>
        {description ? (
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#C8CDD4] md:text-lg">{description}</p>
        ) : null}
      </div>
    </header>
  )
}

export function Reveal({ children, className = '', delay = 0 }) {
  const reduce = useReducedMotion()
  if (reduce) return <div className={className}>{children}</div>
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay }}
    >
      {children}
    </motion.div>
  )
}

export function Field({ id, label, error, as = 'input', className = '', ...props }) {
  const inputClass = `w-full rounded-2xl border bg-[#090A0C] px-4 text-sm text-[#F5F7FA] outline-none transition placeholder:text-[#9298A3] ${
    error ? 'border-red-400/70' : 'border-white/10 focus:border-[#4F8DFF]'
  } ${as === 'textarea' ? 'min-h-32 py-3' : 'h-12'} ${className}`

  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-[11px] font-semibold tracking-[0.16em] text-[#9298A3] uppercase">
        {label}
      </label>
      {as === 'textarea' ? (
        <textarea id={id} className={inputClass} {...props} />
      ) : (
        <input id={id} className={inputClass} {...props} />
      )}
      {error ? (
        <p role="alert" className="mt-2 text-sm text-red-300">
          {error}
        </p>
      ) : null}
    </div>
  )
}
