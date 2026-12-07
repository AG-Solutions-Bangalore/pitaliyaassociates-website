import type { FormEvent } from 'react'
import { useEffect, useRef, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  Globe2,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
  Smartphone,
} from 'lucide-react'
import { Container, RollingText } from '@/components/ui'
import { company, getLinkTitles, siteTitles } from '@/constant/company'
import { CONTACT_FORM_WEBMCP } from '@/seo'

const contactLinks = getLinkTitles('/contact')

const contactDetails = [
  { icon: Mail, label: 'Email us', value: company.contact.email, href: `mailto:${company.contact.email}`, title: contactLinks.email },
  { icon: Phone, label: 'Call our office', value: company.contact.phone.display, href: company.contact.phone.href, title: contactLinks.phonePrimary },
  { icon: Smartphone, label: 'Speak to our team', value: company.contact.mobile.display, href: company.contact.mobile.href, title: contactLinks.phoneAlternate },
  { icon: MapPin, label: 'Visit our office', value: company.contact.address.full, href: company.contact.maps, title: contactLinks.googleMaps },
]

const inputClassName =
  'mt-2 h-12 w-full rounded-xl border border-line bg-canvas px-4 text-sm text-ink outline-none transition-all placeholder:text-ink-subtle focus:border-primary focus:bg-white focus:ring-4 focus:ring-primary/10 disabled:cursor-not-allowed disabled:opacity-60'

type SubmitState =
  | { status: 'idle' }
  | { status: 'submitting' }
  | { status: 'success'; message: string }
  | { status: 'error'; message: string }

export function ContactSection() {
  const scope = useRef<HTMLElement>(null)
  const [searchParams] = useSearchParams()
  const selectedService = searchParams.get('service') ?? ''
  const [submitState, setSubmitState] = useState<SubmitState>({ status: 'idle' })

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (media.matches) return

    let cancelled = false
    let cleanup: (() => void) | undefined

    void import('@/lib/gsap').then(({ gsap }) => {
      if (cancelled || !scope.current) return

      const ctx = gsap.context(() => {
        gsap.from('[data-contact-reveal]', {
          y: 20,
          duration: 0.65,
          stagger: 0.06,
          ease: 'power3.out',
          clearProps: 'transform',
        })
        gsap.from('[data-contact-art]', {
          y: 20,
          scale: 0.92,
          rotation: -2,
          duration: 0.85,
          delay: 0.1,
          ease: 'back.out(1.2)',
          clearProps: 'transform',
        })
      }, scope)

      cleanup = () => ctx.revert()
    })

    return () => {
      cancelled = true
      cleanup?.()
    }
  }, [])

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)

    const userName = String(data.get('userName') ?? '').trim()
    const userEmail = String(data.get('userEmail') ?? '').trim()
    const userMobile = String(data.get('userMobile') ?? '').trim()
    const userMessage = String(data.get('userMessage') ?? '').trim()

    if (!userName || !userEmail || !userMobile || !userMessage) {
      setSubmitState({
        status: 'error',
        message: 'Please fill in all required fields before submitting.',
      })
      return
    }

    const payload = new FormData()
    payload.append('userName', userName)
    payload.append('userEmail', userEmail)
    payload.append('userMobile', userMobile)
    payload.append('userMessage', userMessage)

    setSubmitState({ status: 'submitting' })

    try {
      const response = await fetch(company.contact.enquiryEndpoint, {
        method: 'POST',
        body: payload,
      })

      const contentType = response.headers.get('content-type') ?? ''
      let serverMessage = ''

      if (contentType.includes('application/json')) {
        const json = (await response.json()) as {
          success?: boolean
          status?: string
          message?: string
          error?: string
        }
        serverMessage = json.message ?? json.error ?? ''
        if (!response.ok || json.success === false || json.status === 'error') {
          throw new Error(serverMessage || 'Unable to send your enquiry right now.')
        }
      } else {
        const text = (await response.text()).trim()
        if (!response.ok) {
          throw new Error(text || 'Unable to send your enquiry right now.')
        }
        serverMessage = text
      }

      form.reset()
      setSubmitState({
        status: 'success',
        message:
          serverMessage && serverMessage.length < 180
            ? serverMessage
            : 'Thank you. Your enquiry has been sent to our team.',
      })
    } catch (error) {
      setSubmitState({
        status: 'error',
        message:
          error instanceof Error
            ? `${error.message} You can also reach us directly at ${company.contact.email} or ${company.contact.phone.display}.`
            : `Unable to send your enquiry right now. Please contact us at ${company.contact.email}.`,
      })
    }
  }

  const isSubmitting = submitState.status === 'submitting'

  return (
    <section ref={scope} className="bg-canvas py-6 sm:py-10 lg:py-12" aria-labelledby="contact-title">
      <Container>
        <div className="relative isolate overflow-hidden rounded-2xl bg-navy px-5 pt-8 pb-12 text-white shadow-[0_24px_70px_rgb(8_39_68_/_0.16)] sm:rounded-[2rem] sm:px-10 sm:pt-12 sm:pb-14 lg:px-14 lg:py-14">
          <div className="pointer-events-none absolute -right-24 -top-36 -z-10 h-[420px] w-[420px] rounded-full bg-primary/30 blur-3xl" aria-hidden="true" />
          <div className="pointer-events-none absolute -bottom-44 left-1/3 -z-10 h-[360px] w-[560px] rounded-full border border-white/10" aria-hidden="true" />
          <div className="relative z-10 grid items-center gap-8 lg:grid-cols-[1fr_0.92fr] lg:gap-4">
            <div className="max-w-147.5">
              <p data-contact-reveal className="flex items-center gap-3 font-display text-[11px] font-extrabold uppercase tracking-[0.18em] text-white/75 after:h-px after:w-8 after:shrink-0 after:bg-white/45 sm:gap-4 sm:text-xs sm:tracking-[0.22em] sm:after:w-12">Contact {company.name}</p>
              <h1 data-contact-reveal id="contact-title" className="mt-4 max-w-[600px] font-serif text-[clamp(2.1rem,8.5vw,3.4rem)] font-semibold leading-[0.95] tracking-[-0.04em] sm:mt-5 sm:text-[clamp(2.8rem,5.5vw,5.2rem)] sm:leading-[0.9] sm:tracking-[-0.06em]">Let&apos;s make your next <em className="italic text-[#71bdff]">financial decision</em> clearer.</h1>
              <p data-contact-reveal className="mt-4 max-w-[480px] text-[14px] leading-6 text-white/75 sm:mt-6 sm:text-[15px] sm:leading-7">Tell us what you&apos;re working on. We&apos;ll help you find the right accounting, taxation, compliance or advisory support.</p>
              <div data-contact-reveal className="mt-6 flex flex-col gap-3 sm:mt-7 sm:flex-row sm:flex-wrap">
                <a href={company.contact.phone.href} title={contactLinks.phonePrimary} className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-white px-5 font-display text-[13px] font-bold text-navy transition-transform hover:-translate-y-0.5 sm:min-h-11 sm:w-auto"><Phone size={16} />Call our office <ArrowUpRight size={15} /></a>
                <a href={`mailto:${company.contact.email}`} title={contactLinks.email} className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full border border-white/30 px-5 font-display text-[13px] font-bold text-white transition-colors hover:border-white hover:bg-white/10 sm:w-auto"><Mail size={16} />Send an email</a>
              </div>
            </div>
            <div data-contact-art className="relative mx-auto w-full max-w-[270px] sm:max-w-[380px] lg:-mr-8 lg:max-w-[540px]">
              <div className="absolute inset-8 rounded-full bg-primary/20 blur-3xl" aria-hidden="true" />
              <img src="/images/contact-consultation-3d.webp" width={1080} height={720} fetchPriority="high" decoding="sync" alt="3D illustration of a financial document, envelope, chat bubble and approval checkmark" title={siteTitles.images.consultation} className="relative z-10 h-auto w-full drop-shadow-[0_30px_30px_rgb(0_0_0_/_0.28)]" />
            </div>
          </div>
        </div>

        <div className="relative z-20 mt-[-1.5rem] grid gap-5 sm:mt-[-2rem] lg:grid-cols-[0.78fr_1.22fr] lg:gap-7">
          <aside data-contact-reveal className="hidden rounded-2xl bg-surface p-5 sm:rounded-[1.75rem] sm:p-8 md:block">
            <div className="flex items-start justify-between gap-4">
              <div><p className="font-display text-xs font-extrabold uppercase tracking-[0.2em] text-primary">Start a conversation</p><h2 className="mt-3 max-w-[280px] font-serif text-2xl font-semibold leading-[0.95] tracking-[-0.04em] text-ink sm:text-3xl sm:tracking-[-0.05em]">We&apos;re here to help.</h2></div>
              <span className="grid size-11 shrink-0 place-items-center rounded-full bg-white text-primary shadow-sm"><CheckCircle2 size={22} /></span>
            </div>
            <p className="mt-4 text-sm leading-6 text-ink-muted sm:mt-5">Choose the easiest way to reach our team and we&apos;ll take it from there.</p>
            <div className="mt-6 grid divide-y divide-line border-y border-line sm:grid-cols-2 sm:gap-4 sm:divide-y-0 sm:py-5 lg:mt-7 lg:grid-cols-1 lg:gap-0 lg:divide-y lg:py-0">
              {contactDetails.map(({ icon: Icon, label, value, href, title }) => <div className="flex gap-3.5 py-4 first:pt-5 last:pb-5 sm:py-1 lg:py-4 lg:first:pt-5 lg:last:pb-5" key={label}><span className="grid size-9 shrink-0 place-items-center rounded-xl bg-white text-primary shadow-sm"><Icon size={17} strokeWidth={1.8} /></span><div className="min-w-0"><p className="font-display text-[11px] font-extrabold uppercase tracking-[0.12em] text-ink-subtle">{label}</p><a href={href} title={title} className="mt-1 block break-words text-sm font-medium leading-5 text-ink transition-colors hover:text-primary">{value}</a></div></div>)}
            </div>
            <a href={company.contact.website} target="_blank" rel="noreferrer" title={contactLinks.officialWebsite} className="mt-5 inline-flex min-h-10 items-center gap-2 text-sm font-bold text-primary transition-colors hover:text-navy"><Globe2 size={17} />{company.contact.website.replace(/^https?:\/\//, '')} <ArrowUpRight size={14} /></a>
          </aside>

          <form
            data-contact-reveal
            action={company.contact.enquiryEndpoint}
            method="POST"
            onSubmit={handleSubmit}
            {...CONTACT_FORM_WEBMCP.form}
            className="rounded-2xl bg-white p-5 shadow-[0_18px_55px_rgb(8_39_68_/_0.1)] sm:rounded-[1.75rem] sm:p-8 lg:p-10"
          >
            <div className="flex flex-col justify-between gap-2.5 sm:flex-row sm:items-end sm:gap-3">
              <div>
                <p className="font-display text-xs font-extrabold uppercase tracking-[0.2em] text-primary">Enquiry form</p>
                <h2 className="mt-3 font-serif text-2xl font-semibold leading-none tracking-[-0.04em] text-ink sm:text-4xl sm:tracking-[-0.05em]">Tell us what you need.</h2>
              </div>
              <p className="text-left text-xs leading-5 text-ink-muted sm:max-w-[210px] sm:text-right">Your details go directly to our consultation team.</p>
            </div>

            <div className="mt-6 grid gap-4 sm:mt-8 sm:grid-cols-2 sm:gap-5">
              <div>
                <label htmlFor="userName" className="font-display text-xs font-extrabold uppercase tracking-[0.12em] text-ink">
                  Full name<span className="text-primary">*</span>
                </label>
                <input
                  id="userName"
                  name="userName"
                  type="text"
                  required
                  disabled={isSubmitting}
                  autoComplete="name"
                  placeholder="Your full name"
                  {...CONTACT_FORM_WEBMCP.fields.userName}
                  className={inputClassName}
                />
              </div>
              <div>
                <label htmlFor="userMobile" className="font-display text-xs font-extrabold uppercase tracking-[0.12em] text-ink">
                  Mobile number<span className="text-primary">*</span>
                </label>
                <input
                  id="userMobile"
                  name="userMobile"
                  type="tel"
                  required
                  disabled={isSubmitting}
                  autoComplete="tel"
                  inputMode="tel"
                  placeholder="Your mobile number"
                  {...CONTACT_FORM_WEBMCP.fields.userMobile}
                  className={inputClassName}
                />
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="userEmail" className="font-display text-xs font-extrabold uppercase tracking-[0.12em] text-ink">
                  Your email<span className="text-primary">*</span>
                </label>
                <input
                  id="userEmail"
                  name="userEmail"
                  type="email"
                  required
                  disabled={isSubmitting}
                  autoComplete="email"
                  placeholder="Your email address"
                  {...CONTACT_FORM_WEBMCP.fields.userEmail}
                  className={inputClassName}
                />
              </div>
            </div>

            <div className="mt-4 sm:mt-5">
              <label htmlFor="userMessage" className="font-display text-xs font-extrabold uppercase tracking-[0.12em] text-ink">
                Message<span className="text-primary">*</span>
              </label>
              <textarea
                id="userMessage"
                name="userMessage"
                key={selectedService}
                defaultValue={selectedService ? `Enquiry regarding ${selectedService}: ` : ''}
                required
                disabled={isSubmitting}
                rows={5}
                placeholder="Enter your message"
                {...CONTACT_FORM_WEBMCP.fields.userMessage}
                className={`${inputClassName} h-auto py-3 leading-6`}
              />
            </div>

            {submitState.status === 'success' && (
              <div
                role="status"
                className="mt-5 flex items-start gap-2.5 rounded-xl border border-primary/25 bg-accent-soft px-4 py-3 text-sm text-navy"
              >
                <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-primary" aria-hidden="true" />
                <span>{submitState.message}</span>
              </div>
            )}

            {submitState.status === 'error' && (
              <div
                role="alert"
                className="mt-5 flex items-start gap-2.5 rounded-xl border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-900"
              >
                <AlertCircle size={18} className="mt-0.5 shrink-0 text-red-600" aria-hidden="true" />
                <span>{submitState.message}</span>
              </div>
            )}

            <div className="mt-6 flex flex-col gap-3 sm:mt-7 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-xs leading-5 text-ink-muted">We use these details only to respond to your enquiry.</p>
              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-navy px-6 font-display text-sm font-bold text-white transition-all hover:-translate-y-0.5 hover:bg-primary disabled:pointer-events-none disabled:opacity-70 sm:w-auto"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 size={16} className="animate-spin" aria-hidden="true" />
                    <span>Sending...</span>
                  </>
                ) : (
                  <>
                    <RollingText>Send enquiry</RollingText>
                    <Send size={16} aria-hidden="true" />
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </Container>
    </section>
  )
}
