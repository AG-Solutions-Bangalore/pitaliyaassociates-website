import { Link } from 'react-router-dom'
import {
  ArrowUpRight,
  Building2,
  Calculator,
  FileCheck2,
  Laptop,
  LineChart,
  Mail,
  MapPin,
  Phone,
  PieChart,
  ReceiptText,
  ShieldCheck,
  Smartphone,
} from 'lucide-react'
import { Container, RollingText } from '@/components/ui'
import { company, getLinkTitles, services as companyServices, siteTitles } from '@/constant/company'
import type { ServiceIcon } from '@/constant/company'

const aboutLinks = getLinkTitles('/about')

const principles = [
  {
    number: '01',
    title: 'Clarity first',
    description:
      'Plain-language guidance, transparent scope, and structured reporting so you always understand your compliance position.',
  },
  {
    number: '02',
    title: 'Built for the long term',
    description:
      'Consistent accounting and tax planning designed to support sustainable operations beyond a single filing cycle.',
  },
  {
    number: '03',
    title: 'Accountable & responsive',
    description:
      'Direct communication with the professionals handling your engagements, with timely updates around statutory deadlines.',
  },
] as const

const serviceIcons: Record<ServiceIcon, typeof Calculator> = {
  calculator: Calculator,
  receipt: ReceiptText,
  laptop: Laptop,
  'file-check': FileCheck2,
  'line-chart': LineChart,
  'pie-chart': PieChart,
}

const services = companyServices.map((service) => ({
  ...service,
  Icon: serviceIcons[service.icon],
}))

export function AboutIntroSection() {
  return (
    <section className="bg-canvas py-6 sm:py-10 lg:py-12" aria-labelledby="about-page-title">
      <Container>
        <div className="relative isolate overflow-hidden rounded-2xl bg-navy px-4 pt-7 pb-12 text-white shadow-[0_24px_70px_rgb(8_39_68_/_0.16)] sm:rounded-[2rem] sm:px-10 sm:pt-12 sm:pb-16 lg:px-14 lg:py-14">
          <div
            className="pointer-events-none absolute -right-24 -top-36 -z-10 h-[420px] w-[420px] rounded-full bg-primary/30 blur-3xl"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -bottom-44 left-1/3 -z-10 h-[360px] w-[560px] rounded-full border border-white/10"
            aria-hidden="true"
          />

          <div className="relative z-10 grid items-center gap-7 lg:grid-cols-[1.08fr_0.92fr] lg:gap-10">
            <div className="min-w-0 max-w-2xl">
              <p className="flex items-center gap-2.5 font-display text-[11px] font-extrabold uppercase tracking-[0.16em] text-white/75 after:hidden after:h-px after:w-6 after:shrink-0 after:bg-white/45 min-[360px]:after:block sm:gap-4 sm:text-xs sm:tracking-[0.22em] sm:after:w-12">
                About {company.name}
              </p>
              <h1
                id="about-page-title"
                className="mt-4 font-serif text-[clamp(1.9rem,7.4vw,3.1rem)] font-semibold leading-[0.98] tracking-[-0.04em] sm:mt-5 sm:text-[clamp(2.6rem,4.8vw,4.6rem)] sm:leading-[0.92] sm:tracking-[-0.055em]"
              >
                A practice built on{' '}
                <em className="italic text-[#71bdff]">clarity, precision &amp; accountability.</em>
              </h1>
              <p className="mt-4 max-w-xl text-[14px] leading-6 text-white/80 sm:mt-6 sm:text-[15px] sm:leading-7">
                {company.about}
              </p>
              <div className="mt-5 flex flex-wrap items-center gap-2 text-xs text-white/85 sm:mt-6 sm:gap-2.5">
                <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-3 py-1.5 font-medium sm:px-3.5">
                  <ShieldCheck size={14} className="shrink-0 text-[#71bdff]" aria-hidden="true" />
                  ICAI Registered · FRN {company.frn}
                </span>
                <span className="inline-flex items-center gap-2 rounded-full border border-white/15 px-3 py-1.5 sm:px-3.5">
                  <MapPin size={14} className="shrink-0 text-[#71bdff]" aria-hidden="true" />
                  {company.contact.address.locality}, {company.contact.address.region}
                </span>
              </div>
            </div>

            <div className="relative min-w-0 overflow-hidden rounded-2xl border border-white/15 bg-navy-dark shadow-[0_24px_50px_rgb(0_0_0_/_0.28)] sm:rounded-[1.5rem]">
              <img
                src="/images/about-office-pitaliya.webp"
                srcSet="/images/about-office-pitaliya-sm.webp 540w, /images/about-office-pitaliya.webp 1080w"
                sizes="(max-width: 767px) 92vw, 480px"
                width={1080}
                height={720}
                fetchPriority="high"
                decoding="sync"
                alt={`${company.name} office reception in ${company.contact.address.locality}`}
                title={siteTitles.images.aboutOffice}
                className="aspect-[16/10] h-auto w-full object-cover object-[62%_center] sm:aspect-[3/2]"
              />
            </div>
          </div>
        </div>

        <div className="relative z-20 mt-[-1.25rem] grid gap-5 sm:mt-[-2rem] sm:gap-6 lg:grid-cols-[0.78fr_1.22fr] lg:gap-8">
          <aside className="order-2 min-w-0 space-y-5 lg:order-1 lg:sticky lg:top-28 lg:self-start">
            <div className="rounded-2xl bg-surface p-5 sm:rounded-[1.75rem] sm:p-8">
              <div className="flex items-start justify-between gap-4">
                <div className="min-w-0">
                  <p className="font-display text-xs font-extrabold uppercase tracking-[0.2em] text-primary">
                    Firm profile
                  </p>
                  <h2 className="mt-3 font-serif text-2xl font-semibold leading-[0.96] tracking-[-0.04em] text-ink sm:text-3xl">
                    {company.legalName}
                  </h2>
                </div>
                <span className="grid size-11 shrink-0 place-items-center rounded-full bg-white text-primary shadow-sm">
                  <Building2 size={20} aria-hidden="true" />
                </span>
              </div>

              <dl className="mt-6 grid divide-y divide-line border-y border-line text-sm sm:grid-cols-2 sm:gap-x-6 sm:divide-y-0 sm:py-4 lg:block lg:divide-y lg:py-0">
                <div className="py-3.5 sm:py-2.5 lg:py-3.5">
                  <dt className="font-display text-[11px] font-extrabold uppercase tracking-[0.12em] text-ink-subtle">
                    Profession
                  </dt>
                  <dd className="mt-1 font-medium text-ink">{company.profession}</dd>
                </div>
                <div className="py-3.5 sm:py-2.5 lg:py-3.5">
                  <dt className="font-display text-[11px] font-extrabold uppercase tracking-[0.12em] text-ink-subtle">
                    Firm Registration No. (FRN)
                  </dt>
                  <dd className="mt-1 font-mono text-xs font-semibold text-ink">{company.frn}</dd>
                </div>
                <div className="py-3.5 sm:py-2.5 lg:py-3.5">
                  <dt className="font-display text-[11px] font-extrabold uppercase tracking-[0.12em] text-ink-subtle">
                    Office Address
                  </dt>
                  <dd className="mt-1 leading-6 text-ink-muted">
                    <a
                      href={company.contact.maps}
                      target="_blank"
                      rel="noreferrer"
                      title={aboutLinks.googleMaps}
                      className="break-words transition-colors hover:text-primary"
                    >
                      {company.contact.address.full}
                    </a>
                  </dd>
                </div>
                <div className="space-y-2 py-3.5 sm:py-2.5 lg:py-3.5">
                  <dt className="font-display text-[11px] font-extrabold uppercase tracking-[0.12em] text-ink-subtle">
                    Direct Contact
                  </dt>
                  <dd className="grid gap-1 text-ink">
                    <a
                      href={company.contact.phone.href}
                      title={aboutLinks.phonePrimary}
                      className="inline-flex min-h-9 items-center gap-2 transition-colors hover:text-primary"
                    >
                      <Phone size={14} className="shrink-0 text-primary" aria-hidden="true" />
                      <span>{company.contact.phone.display}</span>
                    </a>
                    <a
                      href={company.contact.mobile.href}
                      title={aboutLinks.phoneAlternate}
                      className="inline-flex min-h-9 items-center gap-2 transition-colors hover:text-primary"
                    >
                      <Smartphone size={14} className="shrink-0 text-primary" aria-hidden="true" />
                      <span>{company.contact.mobile.display}</span>
                    </a>
                    <a
                      href={`mailto:${company.contact.email}`}
                      title={aboutLinks.email}
                      className="inline-flex min-h-9 items-center gap-2 break-all transition-colors hover:text-primary"
                    >
                      <Mail size={14} className="shrink-0 text-primary" aria-hidden="true" />
                      <span>{company.contact.email}</span>
                    </a>
                  </dd>
                </div>
              </dl>

              <Link
                to="/contact"
                title={aboutLinks.contact}
                className="group glass-border mt-6 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-navy px-5 font-display text-sm font-bold text-white transition-all hover:-translate-y-0.5 hover:bg-primary"
              >
                <RollingText>Get a Consultation</RollingText>
                <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </aside>

          <div className="order-1 min-w-0 space-y-5 sm:space-y-6 lg:order-2">
            <div className="rounded-2xl bg-white p-5 shadow-[0_18px_55px_rgb(8_39_68_/_0.08)] sm:rounded-[1.75rem] sm:p-8 lg:p-10">
              <p className="font-display text-xs font-extrabold uppercase tracking-[0.2em] text-primary">
                Our approach
              </p>
              <h2 className="mt-3 font-serif text-2xl font-semibold leading-tight tracking-[-0.04em] text-ink sm:text-3xl">
                Practical advisory grounded in regulatory accuracy.
              </h2>
              <p className="mt-4 text-[14px] leading-6 text-ink-muted sm:text-[15px] sm:leading-7">
                {company.description}
              </p>

              <div className="mt-6 grid gap-5 border-t border-line pt-6 sm:mt-7 sm:pt-7 md:grid-cols-3">
                {principles.map((principle) => (
                  <article className="min-w-0" key={principle.title}>
                    <p className="font-serif text-lg font-bold text-primary">{principle.number}</p>
                    <h3 className="mt-1 font-display text-base font-bold tracking-[-0.02em] text-ink">
                      {principle.title}
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-ink-muted">
                      {principle.description}
                    </p>
                  </article>
                ))}
              </div>
            </div>

            <div className="rounded-2xl bg-white p-5 shadow-[0_18px_55px_rgb(8_39_68_/_0.08)] sm:rounded-[1.75rem] sm:p-8 lg:p-10">
              <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
                <div className="min-w-0">
                  <p className="font-display text-xs font-extrabold uppercase tracking-[0.2em] text-primary">
                    Areas of practice
                  </p>
                  <h2 className="mt-3 font-serif text-2xl font-semibold leading-tight tracking-[-0.04em] text-ink sm:text-3xl">
                    Professional services we provide.
                  </h2>
                </div>
                <Link
                  to="/contact"
                  title={aboutLinks.contact}
                  className="inline-flex min-h-9 w-fit items-center gap-1.5 font-display text-xs font-extrabold uppercase tracking-[0.14em] text-primary transition-colors hover:text-navy"
                >
                  Enquire <ArrowUpRight size={14} aria-hidden="true" />
                </Link>
              </div>

              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {services.map(({ title, image, Icon }) => (
                  <Link
                    key={title}
                    to={`/contact?service=${encodeURIComponent(title)}`}
                    title={aboutLinks.serviceEnquiry(title)}
                    className="group flex min-w-0 items-center gap-3 rounded-2xl border border-line/80 bg-surface-card/65 p-3 transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/30 hover:bg-surface-card sm:gap-3.5"
                  >
                    <img
                      src={image}
                      width={160}
                      height={160}
                      alt={`${title} illustration`}
                      title={siteTitles.serviceImage(title)}
                      loading="lazy"
                      decoding="async"
                      className="size-11 shrink-0 object-contain transition-transform duration-200 group-hover:scale-105 sm:size-12"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-1.5">
                        <Icon size={15} className="shrink-0 text-primary" aria-hidden="true" />
                        <h3 className="font-display text-[13px] font-bold leading-snug text-ink sm:text-sm">
                          {title}
                        </h3>
                      </div>
                    </div>
                    <ArrowUpRight
                      size={15}
                      className="shrink-0 text-ink-subtle transition-colors group-hover:text-primary"
                      aria-hidden="true"
                    />
                  </Link>
                ))}
              </div>
            </div>

            <p className="rounded-2xl border border-line bg-surface/70 px-4 py-4 text-xs leading-6 text-ink-muted sm:px-5">
              Information on this page is provided for general informational purposes in accordance
              with Institute of Chartered Accountants of India (ICAI) guidelines and does not
              constitute solicitation or specific professional advice.
            </p>
          </div>
        </div>
      </Container>
    </section>
  )
}
