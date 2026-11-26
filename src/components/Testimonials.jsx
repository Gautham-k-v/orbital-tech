import { motion, useReducedMotion } from 'framer-motion'
import { testimonials } from '../data/site'
import { SectionHeading, Stars } from './ui'

export default function Testimonials() {
  const reduce = useReducedMotion()

  return (
    <section id="reviews" className="pb-20 md:pb-28" aria-labelledby="reviews-heading">
      <div className="shell">
        <SectionHeading id="reviews-heading" eyebrow="Reviews" title="Trusted by Technology Enthusiasts." />
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
          {testimonials.map((item, index) => (
            <motion.figure
              key={item.name}
              initial={reduce ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08, duration: 0.55 }}
              className="relative flex h-full flex-col rounded-3xl border border-white/8 bg-[#17191D] p-6 md:p-8"
            >
              <span className="font-display text-5xl leading-none text-[#4F8DFF]/50" aria-hidden="true">
                “
              </span>
              <blockquote className="mt-3 flex-1 text-base leading-relaxed text-[#F5F7FA]">{item.review}</blockquote>
              <figcaption className="mt-6 border-t border-white/10 pt-5">
                <Stars value={item.rating} />
                <p className="mt-3 font-display text-lg text-white">{item.name}</p>
                <p className="text-sm text-[#9298A3]">
                  {item.city} · {item.product}
                </p>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  )
}
