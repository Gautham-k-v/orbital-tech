import { Link } from 'react-router-dom'
import { articles } from '../data/site'
import { PageHeader } from '../components/ui'

export default function Journal() {
  return (
    <>
      <PageHeader eyebrow="Tech Journal" title="Inside the Future." description="Notes on computing, intelligence, and the desk in between." />
      <div className="shell grid gap-5 py-10 md:grid-cols-3 md:py-14">
        {articles.map((article) => (
          <article key={article.slug} className="overflow-hidden rounded-3xl border border-white/10 bg-[#17191D]">
            <Link to={`/journal/${article.slug}`}>
              <img src={article.image} alt={article.alt} className="aspect-[16/10] w-full object-cover" />
            </Link>
            <div className="p-5">
              <p className="text-[11px] font-semibold tracking-[0.18em] text-[#4F8DFF] uppercase">{article.category}</p>
              <h2 className="mt-2 font-display text-2xl">
                <Link to={`/journal/${article.slug}`}>{article.title}</Link>
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#9298A3]">{article.description}</p>
              <p className="mt-4 text-xs text-[#9298A3]">
                {article.date} · {article.read}
              </p>
            </div>
          </article>
        ))}
      </div>
    </>
  )
}
