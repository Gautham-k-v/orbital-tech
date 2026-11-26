import { useShop } from '../context/ShopContext'
import { Button, PageHeader } from '../components/ui'
import { WishlistRow } from '../components/WishlistPanel'

export default function Wishlist() {
  const { wishlistItems } = useShop()

  return (
    <>
      <PageHeader eyebrow="Wishlist" title="Saved for later" description="Devices you marked. They stay on this device until you remove them." />
      <div className="shell py-10 md:py-14">
        {wishlistItems.length === 0 ? (
          <div className="rounded-3xl border border-white/10 bg-[#17191D] px-6 py-16 text-center">
            <p className="font-display text-3xl">Nothing saved yet.</p>
            <Button to="/products" className="mx-auto mt-6">
              Browse products
            </Button>
          </div>
        ) : (
          <div className="mx-auto max-w-2xl">
            {wishlistItems.map((product) => (
              <WishlistRow key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </>
  )
}
