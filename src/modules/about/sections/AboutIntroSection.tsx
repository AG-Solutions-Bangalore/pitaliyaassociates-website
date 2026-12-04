import { Container } from '@/components/ui'

const principles = [
  {
    title: 'Clarity first',
    description:
      'Plain-language advice, transparent scope, and no surprises — you always know where things stand.',
  },
  {
    title: 'Built for the long term',
    description:
      'We plan beyond the current filing, so today’s decisions support where you want to be.',
  },
  {
    title: 'Responsive by default',
    description:
      'Direct access to the people doing the work, with replies that respect your time.',
  },
]

export function AboutIntroSection() {
  return (
    <section className="py-24 sm:py-32">
      <Container>
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-neutral-500">
            About the firm
          </p>
          <h1 className="mt-4 font-serif text-4xl font-normal leading-[1.08] tracking-tight text-neutral-900 sm:text-5xl">
            A practice built on trust, precision, and accountability.
          </h1>
          <p className="mt-6 text-lg leading-8 text-neutral-600">
            Pitaliya & Associates is a professional advisory firm serving individuals,
            families, and growing businesses. We combine technical depth with a
            practical, relationship-led approach.
          </p>
        </div>

        <div className="mt-16 grid gap-8 border-t border-neutral-200 pt-10 md:grid-cols-3">
          {principles.map((principle) => (
            <div key={principle.title}>
              <h2 className="text-lg font-semibold text-neutral-900">
                {principle.title}
              </h2>
              <p className="mt-3 text-sm leading-6 text-neutral-600">
                {principle.description}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  )
}
