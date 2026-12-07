import { Link } from 'react-router-dom'
import { ArrowUpRight, Mail, MapPin, Phone, ShieldCheck } from 'lucide-react'
import { Container } from '@/components/ui'
import { company, siteTitles } from '@/constant/company'

export interface LegalSectionItem {
  id: string
  title: string
  paragraphs: readonly string[]
  bullets?: readonly string[]
}

export interface LegalDocumentProps {
  eyebrow: string
  title: string
  highlight: string
  intro: string
  lastUpdated: string
  sections: readonly LegalSectionItem[]
  relatedLink: {
    label: string
    to: string
  }
}

/**
 * Shared layout for legal and compliance pages (Privacy Policy, Terms & Conditions).
 */
export function LegalDocumentSection({
  eyebrow,
  title,
  highlight,
  intro,
  lastUpdated,
  sections,
  relatedLink,
}: LegalDocumentProps) {
  return (
    <section className="bg-canvas py-6 sm:py-10 lg:py-12" aria-labelledby="legal-title">
      <Container>
        <div className="relative isolate overflow-hidden rounded-2xl bg-navy px-5 pt-8 pb-12 text-white shadow-[0_24px_70px_rgb(8_39_68_/_0.16)] sm:rounded-[2rem] sm:px-10 sm:pt-12 sm:pb-14 lg:px-14 lg:py-14">
          <div
            className="pointer-events-none absolute -right-24 -top-36 -z-10 h-[420px] w-[420px] rounded-full bg-primary/30 blur-3xl"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -bottom-44 left-1/3 -z-10 h-[360px] w-[560px] rounded-full border border-white/10"
            aria-hidden="true"
          />
          <div className="relative z-10 max-w-3xl">
            <p className="flex items-center gap-3 font-display text-[11px] font-extrabold uppercase tracking-[0.18em] text-white/75 after:h-px after:w-8 after:shrink-0 after:bg-white/45 sm:gap-4 sm:text-xs sm:tracking-[0.22em] sm:after:w-12">
              {eyebrow}
            </p>
            <h1
              id="legal-title"
              className="mt-4 font-serif text-[clamp(2rem,7.5vw,3.2rem)] font-semibold leading-[0.98] tracking-[-0.04em] sm:mt-5 sm:text-[clamp(2.6rem,4.8vw,4.4rem)] sm:leading-[0.94] sm:tracking-[-0.05em]"
            >
              {title} <em className="italic text-[#71bdff]">{highlight}</em>
            </h1>
            <p className="mt-4 max-w-2xl text-[14px] leading-6 text-white/80 sm:mt-5 sm:text-[15px] sm:leading-7">
              {intro}
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3 text-xs text-white/75">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-3.5 py-1.5 font-medium">
                <ShieldCheck size={14} className="text-[#71bdff]" />
                {company.name} · FRN {company.frn}
              </span>
              <span className="rounded-full border border-white/15 px-3.5 py-1.5">
                Last updated: {lastUpdated}
              </span>
            </div>
          </div>
        </div>

        <div className="relative z-20 mt-[-1.5rem] grid gap-6 sm:mt-[-2rem] lg:grid-cols-[0.72fr_1.48fr] lg:gap-8">
          <aside className="space-y-5 lg:sticky lg:top-28 lg:self-start">
            <div className="rounded-2xl bg-surface p-5 sm:rounded-[1.75rem] sm:p-7">
              <p className="font-display text-xs font-extrabold uppercase tracking-[0.2em] text-primary">
                On this page
              </p>
              <nav aria-label="Document sections" className="mt-4 grid gap-1.5">
                {sections.map((section, index) => (
                  <a
                    key={section.id}
                    href={`#${section.id}`}
                    title={section.title}
                    className="flex items-baseline gap-2.5 rounded-lg px-2.5 py-1.5 text-sm text-ink-muted transition-colors hover:bg-white hover:text-ink"
                  >
                    <span className="font-display text-[11px] font-bold text-primary">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span>{section.title}</span>
                  </a>
                ))}
              </nav>
            </div>

            <div className="rounded-2xl bg-white p-5 shadow-[0_14px_40px_rgb(8_39_68_/_0.06)] sm:rounded-[1.75rem] sm:p-7">
              <p className="font-display text-xs font-extrabold uppercase tracking-[0.2em] text-primary">
                Firm details
              </p>
              <p className="mt-2 font-serif text-lg font-semibold text-ink">
                {company.name}
              </p>
              <p className="text-xs text-ink-subtle">
                {company.profession} · FRN: {company.frn}
              </p>
              <div className="mt-4 grid gap-3 border-t border-line pt-4 text-xs leading-5 text-ink-muted">
                <a
                  href={`mailto:${company.contact.email}`}
                  title={siteTitles.links.email}
                  className="flex items-center gap-2.5 text-ink transition-colors hover:text-primary"
                >
                  <Mail size={15} className="shrink-0 text-primary" />
                  <span className="break-all">{company.contact.email}</span>
                </a>
                <a
                  href={company.contact.phone.href}
                  title={siteTitles.links.phonePrimary}
                  className="flex items-center gap-2.5 text-ink transition-colors hover:text-primary"
                >
                  <Phone size={15} className="shrink-0 text-primary" />
                  <span>
                    {company.contact.phone.display} / {company.contact.mobile.display}
                  </span>
                </a>
                <a
                  href={company.contact.maps}
                  target="_blank"
                  rel="noreferrer"
                  title={siteTitles.links.googleMaps}
                  className="flex items-start gap-2.5 text-ink-muted transition-colors hover:text-primary"
                >
                  <MapPin size={15} className="mt-0.5 shrink-0 text-primary" />
                  <span>{company.contact.address.full}</span>
                </a>
              </div>
              <Link
                to={relatedLink.to}
                title={
                  relatedLink.to === '/privacy-policy'
                    ? siteTitles.links.privacyPolicy
                    : siteTitles.links.termsAndConditions
                }
                className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold text-primary transition-colors hover:text-navy"
              >
                {relatedLink.label}
                <ArrowUpRight size={14} />
              </Link>
            </div>
          </aside>

          <article className="rounded-2xl bg-white p-6 shadow-[0_18px_55px_rgb(8_39_68_/_0.08)] sm:rounded-[1.75rem] sm:p-9 lg:p-11">
            <div className="divide-y divide-line">
              {sections.map((section, index) => (
                <section
                  key={section.id}
                  id={section.id}
                  className="scroll-mt-28 py-7 first:pt-0 last:pb-0"
                >
                  <div className="flex items-baseline gap-3">
                    <span className="font-display text-xs font-extrabold uppercase tracking-[0.16em] text-primary">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <h2 className="font-serif text-xl font-semibold tracking-[-0.02em] text-ink sm:text-2xl">
                      {section.title}
                    </h2>
                  </div>
                  <div className="mt-3.5 space-y-3 text-[15px] leading-7 text-ink-muted">
                    {section.paragraphs.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </div>
                  {section.bullets && section.bullets.length > 0 && (
                    <ul className="mt-4 space-y-2.5 pl-1 text-[14.5px] leading-6 text-ink-muted">
                      {section.bullets.map((bullet) => (
                        <li key={bullet} className="flex gap-3">
                          <span
                            aria-hidden="true"
                            className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary"
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </section>
              ))}
            </div>
          </article>
        </div>
      </Container>
    </section>
  )
}
