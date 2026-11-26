import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import { getNewArrivals } from '../data/products'
import ProductCard from './ProductCard'
import { Button } from './ui'

export default function NewArrivals() {
  const products = getNewArrivals()
  const reduce = useReducedMotion()

  return (
    <section id="new" className="border-y border-white/10 bg-[#101216] py-20 md:py-28" aria-labelledby="new-heading">
      <div className="shell grid gap-10 lg:grid-cols-[0.8fr_1.6fr] lg:items-start">
        <div className="lg:sticky lg:top-32">
          <p className="eyebrow">New arrivals</p>
          <h2 id="new-heading" className="mt-3 font-display text-[2rem] leading-[1.05] tracking-[-0.03em] sm:text-4xl md:text-5xl">
            Just Landed.
          </h2>
          <p className="mt-4 max-w-sm text-base leading-relaxed text-[#C8CDD4]">
            The latest machines, sound, and devices to enter the orbit. Fresh stock, same standard.
          </p>
          <Button to="/new-arrivals" variant="secondary" className="mt-8 w-full sm:w-auto">
            View new arrivals
          </Button>
        </div>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              initial={reduce ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ delay: index * 0.06, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            >
              <ProductCard product={product} badge="New" />
            </motion.div>
          ))}
        </div>
        <p className="sr-only">
          Includes the Titan Gaming Laptop, Echo Soundbar, Pulse X Smartphone, and NovaBook Pro 16.{' '}
          <Link to="/new-arrivals">Browse the full list</Link>
        </p>
      </div>
    </section>
  )
}
