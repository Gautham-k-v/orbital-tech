import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { categories } from '../data/products'
import { Reveal, SectionHeading } from './ui'

export default function CategorySection() {
  return (
    <section id="categories" className="py-20 md:py-28" aria-labelledby="categories-heading">
      <div className="shell">
        <SectionHeading
          id="categories-heading"
          eyebrow="Shop by category"
          title="Explore the Universe of Technology."
          description="Five rooms. One standard. Choose where you want to begin."
        />
        <div className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 md:mx-0 md:grid md:grid-cols-3 md:overflow-visible md:px-0 lg:grid-cols-5">
          {categories.map((category, index) => (
            <Reveal key={category.id} delay={index * 0.05} className="min-w-[220px] snap-start md:min-w-0">
              <Link
                to={`/products?category=${encodeURIComponent(category.id)}`}
                className="group relative block aspect-[3/4] overflow-hidden rounded-3xl bg-[#17191D]"
              >
                <img
                  src={category.image}
                  alt={category.alt}
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#090A0C] via-[#090A0C]/25 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <h3 className="font-display text-2xl tracking-tight text-white">{category.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-[#C8CDD4]">{category.description}</p>
                  <span className="mt-3 inline-flex items-center gap-1 text-[11px] font-semibold tracking-[0.16em] text-white uppercase transition duration-300 md:translate-y-2 md:opacity-0 md:group-hover:translate-y-0 md:group-hover:opacity-100">
                    Shop <ArrowRight size={14} aria-hidden="true" />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
