import { Headphones, MessageCircle, SearchCheck, Settings2 } from 'lucide-react'
import { Container } from '@/components/ui'

const steps = [
  { number: '01', icon: MessageCircle, title: 'Consultation', copy: 'Understand your requirements and objectives.' },
  { number: '02', icon: SearchCheck, title: 'Review', copy: 'Analyze your financials and tax position.' },
  { number: '03', icon: Settings2, title: 'Execution', copy: 'Implement the right solutions, filings and compliances.' },
  { number: '04', icon: Headphones, title: 'Ongoing Support', copy: 'Continuous guidance for compliance and growth.' },
]

export function ProcessSection() {
  return (
    <section id="process" data-motion-section className="bg-canvas py-8 pb-14 sm:py-10 sm:pb-16" aria-labelledby="process-title">
      <Container className="grid items-start gap-8 md:gap-10 lg:grid-cols-[minmax(220px,0.65fr)_minmax(0,1.6fr)]">
        <div>
          <p className="flex items-center gap-4 font-display text-xs font-extrabold uppercase tracking-[0.2em] text-ink after:h-px after:w-11 after:bg-ink">Our process</p>
          <h2 id="process-title" className="mt-4 font-serif text-[clamp(2rem,7.2vw,3.1rem)] font-semibold leading-[0.95] tracking-[-0.04em] lg:max-w-[275px] lg:text-[clamp(2.25rem,3.6vw,3.3rem)] lg:leading-[0.94] lg:tracking-[-0.05em]">A Simple &amp; Transparent <em className="italic text-primary">Working Process</em></h2>
        </div>
        <div className="relative grid grid-cols-1 gap-x-5 gap-y-7 pt-2 min-[420px]:grid-cols-2 sm:grid-cols-4 sm:gap-5">
          <div className="absolute left-2 right-2 top-[30px] hidden h-px bg-line sm:block" aria-hidden="true" />
          {steps.map(({ number, icon: Icon, title, copy }) => (
            <article className="relative z-10 flex items-start gap-3.5 min-[420px]:block" key={number}>
              <div className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-primary bg-canvas text-primary shadow-[0_0_0_6px_var(--color-canvas)] min-[420px]:mb-4"><Icon size={22} strokeWidth={1.8} /></div>
              <div>
                <p className="m-0 font-serif text-[19px] font-bold leading-none">{number}</p>
                <h3 className="mt-1 font-display text-base font-bold tracking-[-0.03em]">{title}</h3>
                <p className="mt-1.5 text-[13px] leading-[1.4] text-ink-muted sm:max-w-[165px]">{copy}</p>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  )
}
