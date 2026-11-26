import { Button } from '../components/ui'

export default function NotFound() {
  return (
    <div className="shell py-24 text-center md:py-32">
      <p className="eyebrow">404</p>
      <h1 className="mt-4 font-display text-4xl tracking-[-0.03em] sm:text-6xl">This page left orbit.</h1>
      <p className="mx-auto mt-4 max-w-md text-[#C8CDD4]">The link may be old, or the product is no longer in the catalog.</p>
      <Button to="/" className="mx-auto mt-8">
        Back home
      </Button>
    </div>
  )
}
