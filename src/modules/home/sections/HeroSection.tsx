import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { buttonVariants, Container } from '@/components/ui'
import { gsap, useGSAP } from '@/lib/gsap'

const stats = [
  { value: '15+', label: 'Years of experience' },
  { value: '500+', label: 'Clients served' },
  { value: '24h', label: 'Response time' },
]

export function HeroSection() {
  const scope = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('[data-hero-reveal]', {
          y: 28,
          opacity: 0,
          duration: 0.9,
          stagger: 0.12,
          ease: 'power3.out',
          clearProps: 'all',
        })
      })

      return () => mm.revert()
    },
    { scope },
  )

  return (
    <section ref={scope} className="border-b border-neutral-200 bg-neutral-50">
      <Container className="grid gap-12 py-24 sm:py-32 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
        <div>
          <p
            data-hero-reveal
            className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-neutral-500"
          >
            Advisory · Compliance · Growth
          </p>
          <h1
            data-hero-reveal
            className="mt-6 max-w-2xl font-serif text-5xl font-normal leading-[1.05] tracking-tight text-neutral-900 sm:text-6xl"
          >
            Professional guidance, delivered with precision.
          </h1>
          <p
            data-hero-reveal
            className="mt-6 max-w-xl text-lg leading-8 text-neutral-600"
          >
            Pitaliya & Associates partners with individuals and businesses to make
            confident decisions — from day-to-day compliance to long-term strategy.
          </p>
          <div data-hero-reveal className="mt-10 flex flex-wrap items-center gap-4">
            <Link to="/contact" className={buttonVariants({ size: 'lg' })}>
              Book a consultation
              <ArrowRight className="size-4" />
            </Link>
            <Link
              to="/about"
              className={buttonVariants({ variant: 'secondary', size: 'lg' })}
            >
              Learn about us
            </Link>
          </div>
        </div>

        <dl data-hero-reveal className="grid grid-cols-3 gap-6 border-t border-neutral-300 pt-8">
          {stats.map((stat) => (
            <div key={stat.label} className="flex flex-col-reverse">
              <dt className="mt-1 text-sm leading-5 text-neutral-500">{stat.label}</dt>
              <dd className="font-serif text-4xl font-normal tracking-tight text-neutral-900">
                {stat.value}
              </dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  )
}
