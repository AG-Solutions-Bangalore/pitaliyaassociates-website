import { BadgeCheck, Handshake, Layers3 } from 'lucide-react'
import { Container } from '@/components/ui'
import { company } from '@/constant/company'

const values = [
  { icon: BadgeCheck, title: 'Professional', detail: 'Expertise' },
  { icon: Handshake, title: 'Client-Centric', detail: 'Approach' },
  { icon: Layers3, title: 'Integrity &', detail: 'Transparency' },
]

export function AboutSection() {
  return (
    <section id="about" data-motion-section className="bg-canvas py-14 sm:py-16" aria-labelledby="about-title">
      <Container className="grid items-center gap-9 md:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] md:gap-[7vw]">
        <div className="relative min-h-[260px] overflow-hidden rounded-r-[28px] bg-navy md:min-h-[318px]">
          <img src="/images/about-office-pitaliya.png" alt={`${company.name} office reception with branded navy feature wall`} loading="lazy" decoding="async" className="min-h-[260px] h-full w-full object-cover object-[62%_center] md:min-h-[318px]" />
        </div>
        <div className="max-w-[590px]">
          <p className="flex items-center gap-4 font-display text-xs font-extrabold uppercase tracking-[0.2em] text-ink after:h-px after:w-11 after:bg-ink">About us</p>
          <h2 id="about-title" className="mt-4 font-serif text-[clamp(2.25rem,4vw,3.3rem)] font-semibold leading-[0.94] tracking-[-0.05em]">A Chartered Accountancy Firm Focused on <em className="italic text-primary">Your Growth</em></h2>
          <p className="mt-5 max-w-[545px] text-base leading-[1.48]">We help businesses and individuals maintain accurate accounts, meet their tax obligations and stay compliant with applicable regulations — with practical, reliable and professional support.</p>
          <div className="mt-6 flex flex-wrap gap-3.5">
            {values.map(({ icon: Icon, title, detail }, index) => <div className={`flex items-center gap-2.5 text-primary ${index > 0 ? 'border-l border-line pl-3.5' : ''}`} key={title}><Icon size={24} strokeWidth={1.7} aria-hidden="true" /><span className="grid font-display text-[11px] leading-[1.15] text-ink"><strong>{title}</strong><strong>{detail}</strong></span></div>)}
          </div>
        </div>
      </Container>
    </section>
  )
}
