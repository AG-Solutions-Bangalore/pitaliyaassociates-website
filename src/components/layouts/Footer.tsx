import type { ComponentType, SVGProps } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ArrowUpRight, CalendarDays, Mail, MapPin, Phone, Smartphone } from 'lucide-react'
import { Container, FacebookIcon, InstagramIcon, LinkedInIcon, RollingText, XIcon, YouTubeIcon } from '@/components/ui'
import { company, services as companyServices, siteTitles } from '@/constant/company'
import type { SocialId } from '@/constant/company'
import { cn } from '@/lib/utils'

const currentYear = new Date().getFullYear()

type SocialIcon = ComponentType<SVGProps<SVGSVGElement>>

const socialIcons: Record<SocialId, { Icon: SocialIcon; className: string; iconClassName?: string }> = {
  facebook: { Icon: FacebookIcon, className: 'bg-[#1877F2] text-white' },
  linkedin: { Icon: LinkedInIcon, className: 'bg-[#0A66C2] text-white' },
  instagram: { Icon: InstagramIcon, className: 'bg-gradient-to-tr from-[#f09433] via-[#dc2743] to-[#bc1888] text-white' },
  youtube: { Icon: YouTubeIcon, className: 'bg-[#FF0000] text-white' },
  x: { Icon: XIcon, className: 'bg-white text-black', iconClassName: 'h-3.5 w-3.5' },
}

export function Footer() {
  const { pathname } = useLocation()
  const isHome = pathname === '/'

  return (
    <footer className="relative overflow-hidden bg-navy-deep text-white">
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-[13%] right-[-8%] h-[280px] w-[780px] rotate-[-18deg] rounded-[50%] border border-primary/55 shadow-[0_0_0_10px_rgb(57_139_220_/_0.08),0_0_0_22px_rgb(57_139_220_/_0.05)]" />
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-[18%] right-[-11%] h-[260px] w-[720px] rotate-[-18deg] rounded-[50%] border border-primary/25" />
      <Container className="relative z-10 grid gap-9 py-10 sm:py-11 md:grid-cols-[1.35fr_repeat(3,minmax(0,1fr))] md:gap-x-6 md:gap-y-10 lg:grid-cols-[1.4fr_1fr_0.9fr_0.9fr_1.25fr] lg:gap-0 lg:py-12">
        <div className="md:border-r md:border-white/15 md:pr-6 lg:pr-10">
          <Link to="/" title={siteTitles.links.home} className="flex items-center gap-3 text-white">
            <span className="grid h-12 w-10 place-items-center -skew-x-6 font-serif text-[48px] font-bold italic leading-none text-white sm:text-[52px]">{company.shortName.charAt(0)}</span>
            <span className="grid gap-1 font-gotham leading-none"><strong className="text-[18px] font-extrabold tracking-[-0.045em] sm:text-[19px]">{company.name}</strong><small className="text-[9px] font-bold uppercase tracking-[0.19em] text-white/75">{company.profession}</small></span>
          </Link>
          <p className="mt-4 max-w-[300px] text-[13px] leading-[1.65] text-white/80 sm:mt-5">{company.shortDescription}</p>
          <div className="mt-5 flex flex-wrap gap-2.5" aria-label="Social media">
            {company.socials.map((social) => {
              const { Icon, className, iconClassName } = socialIcons[social.id]
              return (
                <a key={social.id} href={social.href} target="_blank" rel="noreferrer" title={siteTitles.social(social.label)} aria-label={social.label} className={cn('liquid-glass grid h-10 w-10 place-items-center rounded-full transition-transform duration-200 hover:-translate-y-0.5', className)}>
                  <Icon className={cn('h-[18px] w-[18px]', iconClassName)} />
                </a>
              )
            })}
          </div>
        </div>
        <div className="grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-3 md:col-span-3 md:grid-cols-3 md:gap-6 lg:contents">
          <div className="lg:px-7">
            <h2 className="mb-3 font-display text-[13px] font-bold">Services</h2>
            {companyServices.map((service) => <Link key={service.title} to={`/contact?service=${encodeURIComponent(service.title)}`} title={siteTitles.serviceEnquiry(service.title)} className="mt-2 block w-fit text-[12px] text-white/80 transition-colors hover:text-white">{service.title}</Link>)}
          </div>
          <div className="lg:px-7">
            <h2 className="mb-3 font-display text-[13px] font-bold">Quick Links</h2>
            <Link to="/" title={siteTitles.links.home} className="mt-2 block w-fit text-[12px] text-white/80 transition-colors hover:text-white">Home</Link>
            <Link to="/#process" title={siteTitles.process(isHome)} className="mt-2 block w-fit text-[12px] text-white/80 transition-colors hover:text-white">Working Process</Link>
            <Link to="/privacy-policy" title={siteTitles.links.privacyPolicy} className="mt-2 block w-fit text-[12px] text-white/80 transition-colors hover:text-white">Privacy Policy</Link>
            <Link to="/terms-and-conditions" title={siteTitles.links.termsAndConditions} className="mt-2 block w-fit text-[12px] text-white/80 transition-colors hover:text-white">Terms &amp; Conditions</Link>
          </div>
          <div className="col-span-2 sm:col-span-1 lg:px-7">
            <h2 className="mb-3 font-display text-[13px] font-bold">Company</h2>
            <div className="grid grid-cols-2 gap-x-6 sm:block">
              <Link to="/about" title={siteTitles.links.about} className="mt-2 block w-fit text-[12px] text-white/80 transition-colors hover:text-white">About Us</Link>
              <Link to="/contact" title={siteTitles.links.contact} className="mt-2 block w-fit text-[12px] text-white/80 transition-colors hover:text-white">Contact</Link>
              <a href={company.contact.maps} target="_blank" rel="noreferrer" title={siteTitles.links.googleMaps} className="mt-2 block w-fit text-[12px] text-white/80 transition-colors hover:text-white">Directions</a>
            </div>
          </div>
        </div>
        <div className="self-start rounded-[18px] border border-white/10 bg-navy-dark/70 p-3 text-white backdrop-blur-sm md:col-span-4 lg:col-span-1 lg:ml-2 lg:border-0 lg:bg-transparent lg:p-1">
          <Link to="/contact" title={siteTitles.links.contact} className="glass-border group flex items-center justify-between gap-3 rounded-full bg-white px-4 py-3.5 font-display text-[13px] font-extrabold text-ink"><span className="flex items-center gap-2.5"><CalendarDays size={18} className="shrink-0 text-primary" /><RollingText>Book a Consultation</RollingText></span><ArrowUpRight size={17} className="shrink-0" /></Link>
          <div className="grid gap-1 px-2 pb-1 sm:grid-cols-2 sm:gap-x-4 md:grid-cols-4 lg:block lg:px-3">
            <a href={company.contact.phone.href} title={siteTitles.links.phonePrimary} className="flex items-center gap-2.5 pt-3.5 text-[12px] text-white/90 hover:text-white"><Phone size={16} className="shrink-0 text-white" />{company.contact.phone.display}</a>
            <a href={company.contact.mobile.href} title={siteTitles.links.phoneAlternate} className="flex items-center gap-2.5 pt-3.5 text-[12px] text-white/90 hover:text-white"><Smartphone size={16} className="shrink-0 text-white" />{company.contact.mobile.display}</a>
            <a href={`mailto:${company.contact.email}`} title={siteTitles.links.email} className="flex min-w-0 items-center gap-2.5 pt-3.5 text-[12px] break-all text-white/90 hover:text-white"><Mail size={16} className="shrink-0 text-white" />{company.contact.email}</a>
            <a href={company.contact.maps} target="_blank" rel="noreferrer" title={siteTitles.links.googleMaps} className="flex items-start gap-2.5 pt-3.5 text-[11px] leading-snug text-white/85 hover:text-white sm:col-span-2 md:col-span-1"><MapPin size={16} className="mt-0.5 shrink-0 text-white" />{company.contact.address.full}</a>
          </div>
        </div>
      </Container>
      <Container className="relative z-10 flex flex-col gap-3 border-t border-white/15 py-5 text-[13px] text-white/80 sm:flex-row sm:items-center sm:justify-between">
        <span>© {currentYear} {company.name}. All rights reserved. <span className="text-white/50">FRN: {company.frn}</span></span>
        <div className="flex flex-wrap gap-x-5 gap-y-2"><Link to="/privacy-policy" title={siteTitles.links.privacyPolicy} className="transition-colors hover:text-white">Privacy Policy</Link><Link to="/terms-and-conditions" title={siteTitles.links.termsAndConditions} className="transition-colors hover:text-white">Terms &amp; Conditions</Link><a href="/sitemap.xml" title={siteTitles.links.sitemap} className="transition-colors hover:text-white">Sitemap</a></div>
      </Container>
    </footer>
  )
}
