import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { getProduct } from '../data/products'
import { formatPrice } from '../utils/format'
import { Button } from './ui'

export default function GamingCampaign() {
  const titan = getProduct('titan-gaming')
  const reduce = useReducedMotion()

  return (
    <section id="gaming" className="relative overflow-hidden" aria-labelledby="gaming-heading">
      <img
        src="/images/gaming.jpg"
        alt=""
        className="absolute inset-0 h-full w-full object-cover opacity-50"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#090A0C] via-[#090A0C]/88 to-[#090A0C]/35" />
      <div className="pointer-events-none absolute top-1/2 right-[8%] h-[420px] w-[420px] -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(79,141,255,0.5),rgba(124,92,255,0.18),transparent_70%)] blur-2xl" />

      <div className="shell relative z-10 flex min-h-[680px] flex-col justify-center py-20 lg:min-h-[760px]">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="max-w-xl"
        >
          <p className="eyebrow">Gaming</p>
          <h2
            id="gaming-heading"
            className="mt-4 font-display text-[2.6rem] leading-[0.92] tracking-[-0.04em] sm:text-6xl lg:text-7xl"
          >
            Enter Your
            <br />
            Next Reality.
          </h2>
          <p className="mt-6 max-w-md text-base leading-relaxed text-[#C8CDD4] sm:text-lg">
            Uncompromising power. Precision performance. Designed for those who play beyond limits.
          </p>
          <Button to="/products?category=Gaming" className="mt-8 w-full sm:w-auto">
            Explore Gaming <ArrowRight size={16} aria-hidden="true" />
          </Button>
        </motion.div>

        <Link
          to={`/products/${titan.id}`}
          className="mt-12 flex max-w-md items-center gap-4 rounded-3xl border border-white/15 bg-black/45 p-3 backdrop-blur-md transition hover:border-[#4F8DFF]/50"
        >
          <img src={titan.image} alt="" className="h-20 w-20 shrink-0 rounded-2xl object-cover sm:h-24 sm:w-24" />
          <div className="min-w-0">
            <p className="text-[11px] font-semibold tracking-[0.18em] text-[#4F8DFF] uppercase">Now featured</p>
            <p className="mt-1 truncate font-display text-lg text-white sm:text-xl">{titan.name}</p>
            <p className="text-sm text-[#C8CDD4]">{formatPrice(titan.price)}</p>
          </div>
        </Link>
      </div>
    </section>
  )
}
