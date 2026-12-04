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
      gsap.from('[data-hero-reveal]', { y: 18, duration: 0.7, stagger: 0.08, ease: 'power3.out', clearProps: 'transform' })

      const accent = scope.current?.querySelector<HTMLElement>('[data-hero-accent]')
      if (!accent) return

      gsap.fromTo(accent,
        { backgroundPosition: '100% 50%', scale: 0.96, y: 4 },
        { backgroundPosition: '0% 50%', scale: 1, y: 0, duration: 1.25, delay: 0.28, ease: 'power3.out', clearProps: 'transform' },
      )
    })
    return () => mm.revert()
  }, { scope })

  return (
    <section ref={scope} className="relative isolate overflow-clip bg-canvas bg-[url('/images/hero_section_hero_image.png')] bg-[length:auto_100%] bg-[position:right_center] bg-no-repeat" aria-labelledby="hero-title">
      <div className="absolute inset-0 z-0 bg-gradient-to-r from-canvas via-canvas/70 to-transparent" aria-hidden="true" />
      <Container className="grid min-h-[660px] items-center md:grid-cols-[minmax(0,1.12fr)_minmax(0,0.88fr)]">
        <div className="relative z-10 max-w-[680px] py-28 md:py-28">
          <p data-hero-reveal className="font-display text-xs font-extrabold uppercase tracking-[0.2em] text-ink">{company.profession}</p>
          <h1 data-hero-reveal id="hero-title" className="mt-3 max-w-[660px] font-serif text-[clamp(3.25rem,5.1vw,4.95rem)] font-semibold leading-[0.9] tracking-[-0.06em] text-ink"><span className="block">Accounting,</span><span className="block">Taxation &amp;</span><span data-hero-accent className="block whitespace-nowrap bg-[linear-gradient(110deg,#1262ac_0%,#1262ac_38%,#71bdff_52%,#1262ac_68%,#1262ac_100%)] bg-[length:230%_100%] bg-clip-text italic text-transparent">Compliance</span></h1>
          <p data-hero-reveal className="mt-6 max-w-[460px] text-[17px] leading-[1.45] text-ink">{company.heroIntro}</p>
          <div data-hero-reveal className="mt-6 flex flex-wrap gap-3.5">
            <Link className="group glass-border inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-navy px-5 font-display text-[13px] font-bold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-primary" to="/contact"><RollingText>Book a Consultation</RollingText> <ArrowUpRight size={17} strokeWidth={2.2} /></Link>
            <a className="group inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-navy px-5 font-display text-[13px] font-bold text-navy transition-all duration-200 hover:-translate-y-0.5 hover:bg-white" href="#services"><span className="grid h-6 w-6 place-items-center rounded-full border border-navy"><ChevronRight size={14} fill="currentColor" /></span><RollingText>Explore Services</RollingText></a>
          </div>
          <div data-hero-reveal className="mt-7 flex items-center gap-3.5" aria-label="Firm strengths">
            {highlights.map(({ icon: Icon, title, detail }, index) => <div className="flex items-center gap-2" key={title}><Icon className="text-primary" size={25} strokeWidth={1.8} aria-hidden="true" /><span className="grid font-display text-[11px] leading-[1.15] text-ink"><strong>{title}</strong><strong>{detail}</strong></span>{index < highlights.length - 1 && <i className="h-8 w-px bg-line" aria-hidden="true" />}</div>)}
          </div>
        </div>
      </Container>
    </section>
  )
}
