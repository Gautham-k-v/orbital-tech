import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { Button } from './ui'

export default function Hero() {
  const reduce = useReducedMotion()
  const rise = (delay) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 24 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1], delay },
        }

  return (
    <section className="relative overflow-hidden" aria-label="Introduction">
      <div className="absolute inset-0">
        <div className="absolute inset-y-0 right-0 w-full lg:w-[64%]">
          <img
            src="/images/hero.jpg"
            alt="NovaBook Pro 16, a premium laptop in low cinematic light"
            className="h-full w-full object-cover object-[center_70%] lg:object-[72%_center]"
            fetchPriority="high"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#090A0C] via-[#090A0C]/55 to-[#090A0C]/25 lg:bg-gradient-to-r lg:from-[#090A0C] lg:via-[#090A0C]/45 lg:to-transparent" />
        </div>
        <div className="pointer-events-none absolute top-1/3 right-[6%] h-[38vw] w-[38vw] rounded-full bg-[#4F8DFF]/30 blur-[100px]" />
        <div className="pointer-events-none absolute right-[12%] bottom-[18%] h-48 w-48 rounded-full bg-[#7C5CFF]/25 blur-3xl" />
      </div>

      <div className="shell relative z-10 flex min-h-[calc(100svh-6.5rem)] flex-col justify-end py-16 sm:justify-center sm:py-20">
        <motion.p {...rise(0.05)} className="eyebrow">
          Technology. Elevated.
        </motion.p>
        <motion.h1
          {...rise(0.15)}
          className="mt-5 max-w-4xl font-display text-[2.05rem] leading-[0.92] tracking-[-0.04em] text-white min-[390px]:text-4xl sm:text-6xl lg:text-7xl xl:text-[5.25rem]"
        >
          Power Your
          <br />
          Next Dimension.
        </motion.h1>
        <motion.p {...rise(0.28)} className="mt-6 max-w-md text-base leading-relaxed text-[#C8CDD4] sm:text-lg">
          Discover technology designed to push boundaries, elevate performance, and redefine what’s possible.
        </motion.p>
        <motion.div {...rise(0.4)} className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Button to="/collections" className="w-full sm:w-auto">
            Explore Collection <ArrowRight size={16} aria-hidden="true" />
          </Button>
          <Button to="/new-arrivals" variant="secondary" className="w-full sm:w-auto">
            Discover What’s New
          </Button>
        </motion.div>
      </div>
    </section>
  )
}
