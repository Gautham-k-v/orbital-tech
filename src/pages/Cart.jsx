import { Link } from 'react-router-dom'
import { useShop } from '../context/ShopContext'
import { Button, PageHeader } from '../components/ui'
import { CartLine, CartTotals, ShippingMeter } from '../components/CartWidgets'

export default function Cart() {
  const { cartItems, subtotal, clearCart } = useShop()

  return (
    <>
      <PageHeader eyebrow="Bag" title="Your bag" description="Review quantities before checkout. Nothing leaves this device." />
      <div className="shell py-10 md:py-14">
        {cartItems.length === 0 ? (
          <div className="rounded-3xl border border-white/10 bg-[#17191D] px-6 py-16 text-center">
            <p className="font-display text-3xl">Your bag is empty.</p>
            <Button to="/products" className="mx-auto mt-6">
              Explore the collection
            </Button>
          </div>
        ) : (
          <div className="grid items-start gap-10 lg:grid-cols-[1.4fr_0.8fr]">
            <div>
              {cartItems.map((item) => (
                <CartLine key={item.id} item={item} />
              ))}
              <button type="button" onClick={clearCart} className="mt-4 text-sm text-[#9298A3] hover:text-white">
                Clear bag
              </button>
            </div>
            <aside className="rounded-3xl border border-white/10 bg-[#17191D] p-6">
              <ShippingMeter subtotal={subtotal} />
              <div className="mt-5">
                <CartTotals />
              </div>
              <Button to="/checkout" className="mt-6 w-full">
                Checkout
              </Button>
              <Link to="/products" className="mt-4 block text-center text-sm text-[#C8CDD4] hover:text-white">
                Continue shopping
              </Link>
            </aside>
          </div>
        )}
      </div>
    </>
  )
}
