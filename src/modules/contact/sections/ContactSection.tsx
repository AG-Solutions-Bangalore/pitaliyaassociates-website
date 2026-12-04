import type { FormEvent } from 'react'
import { useRef } from 'react'
import { ArrowUpRight, CheckCircle2, Globe2, Mail, MapPin, Phone, Send, Smartphone } from 'lucide-react'
import { Container, RollingText } from '@/components/ui'
import { company } from '@/constant/company'
import { gsap, useGSAP } from '@/lib/gsap'

const CONTACT_EMAIL = company.contact.email

const contactDetails = [
  { icon: Mail, label: 'Email us', value: company.contact.email, href: `mailto:${company.contact.email}` },
  { icon: Phone, label: 'Call our office', value: company.contact.phone.display, href: company.contact.phone.href },
  { icon: Smartphone, label: 'Speak to our team', value: company.contact.mobile.display, href: company.contact.mobile.href },
  { icon: MapPin, label: 'Visit our office', value: company.contact.address.full, href: company.contact.maps },
]

const inputClassName = 'mt-2 h-12 w-full rounded-xl border border-line bg-canvas px-4 text-sm text-ink outline-none transition-all placeholder:text-ink-subtle focus:border-primary focus:bg-white focus:ring-4 focus:ring-primary/10'

function handleSubmit(event: FormEvent<HTMLFormElement>) {
  event.preventDefault()
  const data = new FormData(event.currentTarget)
  const name = String(data.get('name') ?? '')
  const lastName = String(data.get('lastName') ?? '')
  const email = String(data.get('email') ?? '')
  const message = String(data.get('message') ?? '')
  const subject = encodeURIComponent(`Contact request — ${name} ${lastName}`)
  const body = encodeURIComponent(`Name: ${name} ${lastName}\nEmail: ${email}\n\n${message}`)
  window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`
}

export function ContactSection() {
  const scope = useRef<HTMLElement>(null)

  useGSAP(() => {
    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.from('[data-contact-reveal]', { y: 24, duration: 0.75, stagger: 0.08, ease: 'power3.out', clearProps: 'transform' })
      gsap.from('[data-contact-art]', { y: 24, scale: 0.9, rotation: -3, duration: 1, delay: 0.15, ease: 'back.out(1.25)', clearProps: 'transform' })
    })
    return () => mm.revert()
  }, { scope })

  return (
    <section ref={scope} className="bg-canvas py-12" aria-labelledby="contact-title">
      <Container>
        <div className="relative isolate overflow-hidden rounded-[2rem] bg-navy px-6 py-10 text-white shadow-[0_24px_70px_rgb(8_39_68_/_0.16)] sm:px-10 sm:py-12 lg:px-14 lg:py-14">
          <div className="pointer-events-none absolute -right-24 -top-36 -z-10 h-[420px] w-[420px] rounded-full bg-primary/30 blur-3xl" aria-hidden="true" />
          <div className="pointer-events-none absolute -bottom-44 left-1/3 -z-10 h-[360px] w-[560px] rounded-full border border-white/10" aria-hidden="true" />
          <div className="relative z-10 grid items-center gap-8 lg:grid-cols-[1fr_0.92fr] lg:gap-4">
            <div className="max-w-[590px]">
              <p data-contact-reveal className="flex items-center gap-4 font-display text-xs font-extrabold uppercase tracking-[0.22em] text-white/75 after:h-px after:w-12 after:bg-white/45">Contact Pitaliya &amp; Associates</p>
              <h1 data-contact-reveal id="contact-title" className="mt-5 max-w-[600px] font-serif text-[clamp(2.9rem,5.5vw,5.2rem)] font-semibold leading-[0.9] tracking-[-0.06em]">Let&apos;s make your next <em className="italic text-[#71bdff]">financial decision</em> clearer.</h1>
              <p data-contact-reveal className="mt-6 max-w-[480px] text-[15px] leading-7 text-white/75">Tell us what you&apos;re working on. We&apos;ll help you find the right accounting, taxation, compliance or advisory support.</p>
              <div data-contact-reveal className="mt-7 flex flex-wrap gap-3">
                <a href={company.contact.phone.href} className="inline-flex min-h-11 items-center gap-2 rounded-full bg-white px-5 text-[13px] font-bold text-navy transition-transform hover:-translate-y-0.5"><Phone size={16} />Call our office <ArrowUpRight size={15} /></a>
                <a href={`mailto:${company.contact.email}`} className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/30 px-5 text-[13px] font-bold text-white transition-colors hover:border-white hover:bg-white/10"><Mail size={16} />Send an email</a>
              </div>
            </div>
            <div data-contact-art className="relative mx-auto w-full max-w-[540px] lg:-mr-8">
              <div className="absolute inset-8 rounded-full bg-primary/20 blur-3xl" aria-hidden="true" />
              <img src="/images/contact-consultation-3d.png" alt="3D illustration of a financial document, envelope, chat bubble and approval checkmark" className="relative z-10 w-full drop-shadow-[0_30px_30px_rgb(0_0_0_/_0.28)]" />
            </div>
          </div>
        </div>

        <div className="relative z-20 mt-[-2rem] grid gap-5 lg:grid-cols-[0.78fr_1.22fr] lg:gap-7">
          <aside data-contact-reveal className="rounded-[1.75rem] bg-surface p-6 sm:p-8">
            <div className="flex items-start justify-between gap-4">
              <div><p className="font-display text-xs font-extrabold uppercase tracking-[0.2em] text-primary">Start a conversation</p><h2 className="mt-3 max-w-[280px] font-serif text-3xl font-semibold leading-[0.95] tracking-[-0.05em] text-ink">We&apos;re here to help.</h2></div>
              <span className="grid size-11 shrink-0 place-items-center rounded-full bg-white text-primary shadow-sm"><CheckCircle2 size={22} /></span>
            </div>
            <p className="mt-5 text-sm leading-6 text-ink-muted">Choose the easiest way to reach our team and we&apos;ll take it from there.</p>
            <div className="mt-7 divide-y divide-line border-y border-line">
              {contactDetails.map(({ icon: Icon, label, value, href }) => <div className="flex gap-3.5 py-4 first:pt-5 last:pb-5" key={label}><span className="grid size-9 shrink-0 place-items-center rounded-xl bg-white text-primary shadow-sm"><Icon size={17} strokeWidth={1.8} /></span><div className="min-w-0"><p className="font-display text-[11px] font-extrabold uppercase tracking-[0.12em] text-ink-subtle">{label}</p><a href={href} className="mt-1 block break-words text-sm font-medium leading-5 text-ink transition-colors hover:text-primary">{value}</a></div></div>)}
            </div>
            <a href={company.contact.website} className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-primary transition-colors hover:text-navy"><Globe2 size={17} />pitalia.in <ArrowUpRight size={14} /></a>
          </aside>

          <form data-contact-reveal onSubmit={handleSubmit} className="rounded-[1.75rem] bg-white p-6 shadow-[0_18px_55px_rgb(8_39_68_/_0.1)] sm:p-8 lg:p-10">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end"><div><p className="font-display text-xs font-extrabold uppercase tracking-[0.2em] text-primary">Enquiry form</p><h2 className="mt-3 font-serif text-3xl font-semibold leading-none tracking-[-0.05em] text-ink sm:text-4xl">Tell us what you need.</h2></div><p className="max-w-[210px] text-right text-xs leading-5 text-ink-muted">Your details go directly to our consultation team.</p></div>
            <div className="mt-8 grid gap-5 sm:grid-cols-2">
              <div><label htmlFor="name" className="font-display text-xs font-extrabold uppercase tracking-[0.12em] text-ink">Name</label><input id="name" name="name" type="text" required autoComplete="given-name" placeholder="Your name" className={inputClassName} /></div>
              <div><label htmlFor="lastName" className="font-display text-xs font-extrabold uppercase tracking-[0.12em] text-ink">Last name</label><input id="lastName" name="lastName" type="text" required autoComplete="family-name" placeholder="Your last name" className={inputClassName} /></div>
              <div className="sm:col-span-2"><label htmlFor="email" className="font-display text-xs font-extrabold uppercase tracking-[0.12em] text-ink">Your email<span className="text-primary">*</span></label><input id="email" name="email" type="email" required autoComplete="email" placeholder="Your email address" className={inputClassName} /></div>
            </div>
            <div className="mt-5"><label htmlFor="message" className="font-display text-xs font-extrabold uppercase tracking-[0.12em] text-ink">Message<span className="text-primary">*</span></label><textarea id="message" name="message" required rows={5} placeholder="Enter your message" className={`${inputClassName} h-auto py-3 leading-6`} /></div>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between"><p className="text-xs leading-5 text-ink-muted">By sending this enquiry, you&apos;ll open your default email app.</p><button type="submit" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-navy px-6 font-display text-sm font-bold text-white transition-all hover:-translate-y-0.5 hover:bg-primary"><RollingText>Send enquiry</RollingText><Send size={16} /></button></div>
          </form>
        </div>
      </Container>
    </section>
  )
}
