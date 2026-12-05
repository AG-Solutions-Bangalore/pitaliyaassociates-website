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
    <section id="about" data-motion-section className="bg-canvas py-10 sm:py-14 lg:py-16" aria-labelledby="about-title">
      <Container className="grid items-center gap-8 md:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] md:gap-[5vw] lg:gap-[7vw]">
        <div className="relative aspect-[16/10] min-h-[220px] overflow-hidden rounded-2xl bg-navy sm:rounded-[28px] md:aspect-auto md:min-h-[318px]">
          <img
            src="/images/about-office-pitaliya.webp"
            srcSet="/images/about-office-pitaliya-sm.webp 540w, /images/about-office-pitaliya.webp 1080w"
            sizes="(max-width: 767px) 92vw, 480px"
            width={1080}
            height={720}
            alt={`${company.name} office reception with branded navy feature wall`}
            title={`${company.name} office reception`}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover object-[62%_center] md:min-h-[318px]"
          />
        </div>
        <div className="max-w-147.5">
          <p className="flex items-center gap-4 font-display text-xs font-extrabold uppercase tracking-[0.2em] text-ink after:h-px after:w-11 after:bg-ink">About us</p>
          <h2 id="about-title" className="mt-4 font-serif text-[clamp(2rem,7.2vw,3.1rem)] font-semibold leading-[0.95] tracking-[-0.04em] md:text-[clamp(2.25rem,3.6vw,3.3rem)] md:leading-[0.94] md:tracking-[-0.05em]">A Chartered Accountancy Firm Focused on <em className="italic text-primary">Your Growth</em></h2>
          <p className="mt-4 max-w-[545px] text-[15px] leading-[1.52] text-ink-muted sm:mt-5 sm:text-base sm:leading-[1.48] sm:text-ink">We help businesses and individuals maintain accurate accounts, meet their tax obligations and stay compliant with applicable regulations — with practical, reliable and professional support.</p>
          <div className="mt-6 grid grid-cols-3 gap-2 sm:flex sm:flex-wrap sm:items-center sm:gap-3.5">
            {values.map(({ icon: Icon, title, detail }, index) => (
              <div className={`flex items-center gap-1.5 text-primary sm:gap-2.5 ${index > 0 ? 'sm:border-l sm:border-line sm:pl-3.5' : ''}`} key={title}>
                <Icon className="shrink-0" size={20} strokeWidth={1.7} aria-hidden="true" />
                <span className="grid font-display text-[10px] leading-[1.15] text-ink sm:text-[11px]">
                  <strong>{title}</strong>
                  <strong>{detail}</strong>
                </span>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  )
}
