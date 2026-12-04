import { useRef } from 'react'
import { Briefcase, Scale, ShieldCheck } from 'lucide-react'
import { Container } from '@/components/ui'
import { gsap, useGSAP } from '@/lib/gsap'

const services = [
  {
    icon: Briefcase,
    title: 'Business advisory',
    description:
      'Structuring, planning, and decision support that keeps your business moving with confidence.',
  },
  {
    icon: ShieldCheck,
    title: 'Compliance & audit',
    description:
      'Accurate filings, timely audits, and controls that keep you ahead of regulatory changes.',
  },
  {
    icon: Scale,
    title: 'Tax & regulatory',
    description:
      'Practical tax strategy and representation, grounded in a clear reading of the rules.',
  },
]

export function ServicesSection() {
  const scope = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('[data-reveal]', {
          y: 32,
          opacity: 0,
          duration: 0.8,
          stagger: 0.1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: scope.current,
            start: 'top 80%',
            once: true,
          },
        })
      })

      return () => mm.revert()
    },
    { scope },
  )

  return (
    <section ref={scope} className="py-24 sm:py-32">
      <Container>
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-neutral-500">
            What we do
          </p>
          <h2 className="mt-4 font-serif text-3xl font-normal leading-tight tracking-tight text-neutral-900 sm:text-4xl">
            Focused expertise across the areas that matter most.
          </h2>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {services.map((service) => (
            <article
              key={service.title}
              data-reveal
              className="rounded-2xl border border-neutral-200 bg-white p-8 transition-shadow hover:shadow-sm"
            >
              <service.icon className="size-6 text-neutral-900" strokeWidth={1.5} />
              <h3 className="mt-6 text-lg font-semibold text-neutral-900">
                {service.title}
              </h3>
              <p className="mt-3 text-sm leading-6 text-neutral-600">
                {service.description}
              </p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  )
}
