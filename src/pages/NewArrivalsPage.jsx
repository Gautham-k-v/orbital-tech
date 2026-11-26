import { getNewArrivals } from '../data/products'
import ProductCard from '../components/ProductCard'
import { PageHeader } from '../components/ui'

export default function NewArrivalsPage() {
  const products = getNewArrivals()

  return (
    <>
      <PageHeader
        eyebrow="Just landed"
        title="New Arrivals."
        description="The latest to enter the catalog — including the Titan Gaming Laptop, Echo Soundbar, Pulse X, and NovaBook Pro 16."
      />
      <div className="shell grid grid-cols-1 gap-5 py-10 sm:grid-cols-2 md:py-14 xl:grid-cols-4">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} badge="New" />
        ))}
      </div>
    </>
  )
}
