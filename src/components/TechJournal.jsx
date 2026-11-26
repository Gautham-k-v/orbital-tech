import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { articles } from '../data/site'
import { Reveal, SectionHeading } from './ui'

export default function TechJournal() {
  return (
    <section id="journal" className="pb-20 md:pb-28" aria-labelledby="journal-heading">
      <div className="shell">
        <SectionHeading
          id="journal-heading"
          eyebrow="Tech Journal"
          title="Inside the Future."
          action={
            <Link
              to="/journal"
              className="inline-flex items-center gap-2 text-[12px] font-semibold tracking-[0.16em] text-[#C8CDD4] uppercase hover:text-white"
            >
              All stories <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          }
        />
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {articles.map((article, index) => (
            <Reveal key={article.slug} delay={index * 0.06}>
              <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-white/8 bg-[#17191D]">
                <Link to={`/journal/${article.slug}`} className="block overflow-hidden">
                  <img
                    src={article.image}
                    alt={article.alt}
                    className="aspect-[16/10] w-full object-cover transition duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                </Link>
                <div className="flex flex-1 flex-col p-5 md:p-6">
                  <p className="text-[11px] font-semibold tracking-[0.18em] text-[#4F8DFF] uppercase">{article.category}</p>
                  <h3 className="mt-3 font-display text-2xl tracking-tight text-white">
                    <Link to={`/journal/${article.slug}`} className="hover:text-[#C8CDD4]">
                      {article.title}
                    </Link>
                  </h3>
                  <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-[#9298A3]">{article.description}</p>
                  <Link
                    to={`/journal/${article.slug}`}
                    className="mt-5 inline-flex items-center gap-1 text-[12px] font-semibold tracking-[0.14em] text-white uppercase"
                  >
                    Read more
                    <ArrowUpRight size={15} className="transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
