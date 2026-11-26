import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { getFeaturedProducts } from '../data/products'
import ProductCard from './ProductCard'
import { SectionHeading } from './ui'

const list = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
}

const item = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } },
}

export default function FeaturedProducts() {
  const products = getFeaturedProducts()
  const reduce = useReducedMotion()

  return (
    <section id="featured" className="pb-20 md:pb-28" aria-labelledby="featured-heading">
      <div className="shell">
        <SectionHeading
          id="featured-heading"
          eyebrow="Featured"
          title="Engineered for Excellence."
          description="Four devices we would put on our own desks."
          action={
            <Link
              to="/products"
              className="inline-flex items-center gap-2 text-[12px] font-semibold tracking-[0.16em] text-[#C8CDD4] uppercase hover:text-white"
            >
              View all <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          }
        />
        <motion.div
          className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4"
          variants={reduce ? undefined : list}
          initial={reduce ? false : 'hidden'}
          whileInView={reduce ? undefined : 'show'}
          viewport={{ once: true, margin: '-60px' }}
        >
          {products.map((product) => (
            <motion.div key={product.id} variants={reduce ? undefined : item} className="h-full">
              <ProductCard product={product} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
