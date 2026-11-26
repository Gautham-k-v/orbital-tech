import { Link, useParams } from 'react-router-dom'
import { articles, getArticle } from '../data/site'
import NotFound from './NotFound'

export default function Article() {
  const { slug } = useParams()
  const article = getArticle(slug)
  if (!article) return <NotFound />
  const more = articles.filter((item) => item.slug !== article.slug)

  return (
    <article>
      <header className="shell max-w-3xl py-10 md:py-14">
        <p className="eyebrow">{article.category}</p>
        <h1 className="mt-4 font-display text-4xl tracking-[-0.03em] sm:text-6xl">{article.title}</h1>
        <p className="mt-4 text-sm text-[#9298A3]">
          {article.date} · {article.read} read
        </p>
      </header>
      <div className="shell">
        <img src={article.image} alt={article.alt} className="aspect-[16/8] max-h-[520px] w-full rounded-3xl object-cover" />
      </div>
      <div className="shell max-w-3xl space-y-5 py-10 text-base leading-relaxed text-[#C8CDD4] md:py-14">
        {article.body.map((paragraph) => (
          <p key={paragraph.slice(0, 24)}>{paragraph}</p>
        ))}
        <Link to="/journal" className="inline-block pt-4 text-[12px] font-semibold tracking-[0.16em] text-white uppercase">
          Back to the journal
        </Link>
      </div>
      <aside className="shell pb-16">
        <h2 className="font-display text-2xl">Continue reading</h2>
        <div className="mt-5 grid gap-4 md:grid-cols-2">
          {more.map((item) => (
            <Link key={item.slug} to={`/journal/${item.slug}`} className="rounded-3xl border border-white/10 bg-[#17191D] p-5">
              <p className="text-[11px] font-semibold tracking-[0.16em] text-[#4F8DFF] uppercase">{item.category}</p>
              <p className="mt-2 font-display text-xl">{item.title}</p>
            </Link>
          ))}
        </div>
      </aside>
    </article>
  )
}
