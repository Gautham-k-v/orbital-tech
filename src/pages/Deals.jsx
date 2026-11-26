import { getDeals } from '../data/products'
import { discountPercent } from '../utils/format'
import ProductCard from '../components/ProductCard'
import { PageHeader } from '../components/ui'

export default function Deals() {
  const deals = getDeals()

  return (
    <>
      <PageHeader
        eyebrow="Deals"
        title="Considered reductions."
        description="A short list of devices currently below their usual price. Same products. Same warranty."
      />
      <div className="shell grid grid-cols-1 gap-5 py-10 sm:grid-cols-2 md:py-14 xl:grid-cols-4">
        {deals.map((product) => (
          <ProductCard key={product.id} product={product} badge={`−${discountPercent(product)}%`} />
        ))}
      </div>
    </>
  )
}
