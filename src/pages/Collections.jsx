import { Link, useParams } from 'react-router-dom'
import { collections, getCollection, getCollectionProducts } from '../data/products'
import ProductCard from '../components/ProductCard'
import { PageHeader } from '../components/ui'
import NotFound from './NotFound'

export default function Collections() {
  return (
    <>
      <PageHeader
        eyebrow="Collections"
        title="Edited, not assembled."
        description="Five ways through the catalog. Each one is a point of view, not a discount bin."
      />
      <div className="shell grid gap-5 py-10 md:grid-cols-2 md:py-14">
        {collections.map((collection) => (
          <Link
            key={collection.slug}
            to={`/collections/${collection.slug}`}
            className="group relative block min-h-[280px] overflow-hidden rounded-3xl sm:min-h-[340px]"
          >
            <img
              src={collection.image}
              alt={collection.alt}
              className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#090A0C] via-[#090A0C]/40 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-6 md:p-8">
              <h2 className="font-display text-3xl tracking-tight">{collection.title}</h2>
              <p className="mt-2 max-w-sm text-sm text-[#C8CDD4]">{collection.description}</p>
            </div>
          </Link>
        ))}
      </div>
    </>
  )
}

export function CollectionDetail() {
  const { slug } = useParams()
  const collection = getCollection(slug)
  if (!collection) return <NotFound />
  const items = getCollectionProducts(slug)

  return (
    <>
      <PageHeader eyebrow="Collection" title={collection.title} description={collection.description} />
      <div className="shell py-10 md:py-14">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {items.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </>
  )
}
