import { motion, useReducedMotion } from 'framer-motion'
import { benefits } from '../data/site'
import { SectionHeading } from './ui'

export default function BenefitsSection() {
  const reduce = useReducedMotion()

  return (
    <section id="benefits" className="py-20 md:py-28" aria-labelledby="benefits-heading">
      <div className="shell">
        <SectionHeading
          id="benefits-heading"
          eyebrow="Why Orbital Tech"
          title="More Than Technology."
          description="The hardware is the start. The standard around it is the point."
        />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon
            return (
              <motion.article
                key={benefit.title}
                initial={reduce ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.06, duration: 0.5 }}
                className="group rounded-3xl border border-white/8 bg-[#17191D] p-6 transition duration-300 hover:-translate-y-1 hover:border-[#4F8DFF]/40"
              >
                <div className="grid h-12 w-12 place-items-center rounded-2xl border border-[#4F8DFF]/30 bg-[#4F8DFF]/10 text-[#4F8DFF] transition group-hover:bg-[#4F8DFF] group-hover:text-white">
                  <Icon size={20} aria-hidden="true" />
                </div>
                <h3 className="mt-6 font-display text-lg tracking-[0.04em] text-white uppercase">{benefit.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-[#C8CDD4]">{benefit.description}</p>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
