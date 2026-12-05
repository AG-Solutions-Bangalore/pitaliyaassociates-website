import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, BarChart3, Check, ChevronRight, ShieldCheck } from 'lucide-react'
import { Container, RollingText } from '@/components/ui'
import { company } from '@/constant/company'
import { gsap, useGSAP } from '@/lib/gsap'

const highlights = [
  { icon: Check, title: 'Accurate', detail: 'Reporting' },
  { icon: ShieldCheck, title: 'Regulatory', detail: 'Compliance' },
  { icon: BarChart3, title: 'Business', detail: 'Advisory' },
]

export function HeroSection() {
  const scope = useRef<HTMLElement>(null)
  useGSAP(() => {
    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const accent = scope.current?.querySelector<HTMLElement>('[data-hero-accent]')
      if (!accent) return

      gsap.fromTo(accent,
        { backgroundPosition: '100% 50%' },
        { backgroundPosition: '0% 50%', duration: 1.25, delay: 0.2, ease: 'power3.out' },
      )
    })
    return () => mm.revert()
  }, { scope })

  return (
    <section
      ref={scope}
      className="relative isolate overflow-clip bg-canvas"
      aria-labelledby="hero-title"
    >
      {/* Responsive LCP hero image (preloaded in <head> on /) */}
      <picture
        className="pointer-events-none absolute inset-x-0 top-0 z-0 h-[65svh] min-h-[390px] max-h-[560px] md:inset-0 md:h-full md:min-h-0 md:max-h-none"
        aria-hidden="true"
      >
        <source
          media="(min-width: 768px)"
          srcSet="/images/hero_section_hero_image.webp"
          width={1600}
          height={533}
        />
        <img
          src="/images/hero_section_hero_image-mobile.webp"
          width={900}
          height={578}
          alt="Pitalia & Associates Chartered Accountants firm professional hero image"
          title="Pitalia & Associates Chartered Accountants Vidisha"
          fetchPriority="high"
          decoding="sync"
          className="h-full w-full object-cover object-center md:object-right"
        />
      </picture>

      {/* Mobile top/bottom scrims */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 z-0 h-[65svh] min-h-[390px] max-h-[560px] md:hidden"
        aria-hidden="true"
      >
        <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-canvas/85 via-canvas/35 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-canvas via-canvas/90 to-transparent" />
      </div>

      {/* Desktop: horizontal fade from canvas on the left to image on the right */}
      <div
        className="pointer-events-none absolute inset-0 z-0 hidden bg-gradient-to-r from-canvas via-canvas/80 to-transparent md:block lg:via-canvas/70"
        aria-hidden="true"
      />

      <Container className="grid min-h-[100svh] items-end md:min-h-[600px] md:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)] md:items-center lg:min-h-[660px] lg:grid-cols-[minmax(0,1.12fr)_minmax(0,0.88fr)]">
        <div className="relative z-10 max-w-[680px] pt-[48svh] pb-8 sm:pt-[50svh] sm:pb-10 md:py-24 lg:py-28">
          <p
            data-hero-reveal
            className="font-display text-[11px] font-extrabold uppercase tracking-[0.2em] text-eyebrow md:text-xs md:text-ink"
          >
            {company.profession}
          </p>
          <h1
            data-hero-reveal
            id="hero-title"
            className="mt-2.5 max-w-[660px] font-serif text-[clamp(1.5rem,7vw,2.65rem)] font-semibold leading-[0.98] tracking-[-0.045em] text-ink md:mt-3 md:text-[clamp(2.9rem,4.8vw,4.95rem)] md:leading-[0.9] md:tracking-[-0.06em]"
          >
            <span className="md:block">Accounting, </span>
            <span className="md:block">Taxation &amp;</span>
            <span
              data-hero-accent
              className="block whitespace-nowrap pb-[0.06em] bg-[linear-gradient(110deg,#1262ac_0%,#1262ac_38%,#71bdff_52%,#1262ac_68%,#1262ac_100%)] bg-[length:230%_100%] bg-clip-text italic text-transparent md:-mb-[0.06em]"
            >
              Compliance
            </span>
          </h1>
          <p
            data-hero-reveal
            className="mt-4 max-w-[460px] text-[15px] leading-[1.5] text-ink-muted md:mt-6 md:text-[17px] md:leading-[1.45] md:text-ink"
          >
            {company.heroIntro}
          </p>
          <div
            data-hero-reveal
            className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-3.5"
          >
            <Link
              className="group glass-border inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-navy px-5 font-display text-[14px] font-bold text-white shadow-[0_10px_24px_rgb(8_35_62_/_0.18)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-primary sm:min-h-11 sm:w-auto sm:text-[13px] md:shadow-none"
              to="/contact"
            >
              <RollingText>Book a Consultation</RollingText>{' '}
              <ArrowUpRight size={17} strokeWidth={2.2} />
            </Link>
            <a
              className="group inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full border border-navy px-5 font-display text-[13px] font-bold text-navy transition-all duration-200 hover:-translate-y-0.5 hover:bg-white sm:w-auto"
              href="#services"
            >
              <span className="grid h-6 w-6 place-items-center rounded-full border border-navy">
                <ChevronRight size={14} fill="currentColor" />
              </span>
              <RollingText>Explore Services</RollingText>
            </a>
          </div>
          <div
            data-hero-reveal
            className="mt-6 grid grid-cols-3 gap-2 sm:flex sm:flex-wrap sm:items-center sm:gap-3.5 md:mt-7"
            aria-label="Firm strengths"
          >
            {highlights.map(({ icon: Icon, title, detail }, index) => (
              <div className="flex items-center gap-1.5 sm:gap-2" key={title}>
                <Icon
                  className="shrink-0 text-primary"
                  size={20}
                  strokeWidth={1.8}
                  aria-hidden="true"
                />
                <span className="grid font-display text-[10px] leading-[1.15] text-ink sm:text-[11px]">
                  <strong>{title}</strong>
                  <strong>{detail}</strong>
                </span>
                {index < highlights.length - 1 && (
                  <i
                    className="hidden h-8 w-px bg-line sm:ml-1.5 sm:block"
                    aria-hidden="true"
                  />
                )}
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  )
}
