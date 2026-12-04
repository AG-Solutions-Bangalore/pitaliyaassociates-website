import type { ComponentType, SVGProps } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, CalendarDays, Mail, MapPin, Phone, Smartphone } from 'lucide-react'
import { Container, FacebookIcon, InstagramIcon, LinkedInIcon, RollingText, XIcon, YouTubeIcon } from '@/components/ui'
import { company, services as companyServices } from '@/constant/company'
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
  return (
    <footer className="relative overflow-hidden bg-navy-deep text-white">
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-[13%] right-[-8%] h-[280px] w-[780px] rotate-[-18deg] rounded-[50%] border border-primary/55 shadow-[0_0_0_10px_rgb(57_139_220_/_0.08),0_0_0_22px_rgb(57_139_220_/_0.05)]" />
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-[18%] right-[-11%] h-[260px] w-[720px] rotate-[-18deg] rounded-[50%] border border-primary/25" />
      <Container className="relative z-10 grid gap-10 py-11 md:grid-cols-[1.3fr_1fr_0.9fr_0.9fr] md:gap-0 md:py-12 lg:grid-cols-[1.4fr_1fr_0.9fr_0.9fr_1.2fr]">
        <div className="md:border-r md:border-white/15 md:pr-10">
          <Link to="/" className="flex items-center gap-3 text-white">
            <span className="grid h-12 w-10 place-items-center -skew-x-6 font-serif text-[52px] font-bold italic leading-none text-white">{company.shortName.charAt(0)}</span>
            <span className="grid gap-1 font-gotham leading-none"><strong className="text-[19px] font-extrabold tracking-[-0.045em]">{company.name}</strong><small className="text-[9px] font-bold uppercase tracking-[0.19em] text-white/75">{company.profession}</small></span>
          </Link>
          <p className="mt-5 max-w-[285px] text-[13px] leading-[1.65] text-white/80">{company.shortDescription}</p>
          <div className="mt-5 flex flex-wrap gap-2.5" aria-label="Social media">
            {company.socials.map((social) => {
              const { Icon, className, iconClassName } = socialIcons[social.id]
              return (
                <a key={social.id} href={social.href} aria-label={social.label} className={cn('liquid-glass grid h-10 w-10 place-items-center rounded-full transition-transform duration-200 hover:-translate-y-0.5', className)}>
                  <Icon className={cn('h-[18px] w-[18px]', iconClassName)} />
                </a>
              )
            })}
          </div>
        </div>
        <div className="md:px-7">
          <h2 className="mb-3 font-display text-[13px] font-bold">Services</h2>
          {companyServices.map((service) => <a key={service.title} href="#services" className="mt-2 block w-fit text-[12px] text-white/80 transition-colors hover:text-white">{service.title}</a>)}
        </div>
        <div className="md:px-7">
          <h2 className="mb-3 font-display text-[13px] font-bold">Resources</h2>
          {['Case Studies', 'Insights & Articles', 'Tax Updates', 'FAQs'].map((item) => <a key={item} href="#process" className="mt-2 block w-fit text-[12px] text-white/80 transition-colors hover:text-white">{item}</a>)}
        </div>
        <div className="md:px-7">
          <h2 className="mb-3 font-display text-[13px] font-bold">Company</h2>
          <Link to="/about" className="mt-2 block w-fit text-[12px] text-white/80 transition-colors hover:text-white">About Us</Link><Link to="/about" className="mt-2 block w-fit text-[12px] text-white/80 transition-colors hover:text-white">Our Team</Link><Link to="/contact" className="mt-2 block w-fit text-[12px] text-white/80 transition-colors hover:text-white">Careers</Link><Link to="/contact" className="mt-2 block w-fit text-[12px] text-white/80 transition-colors hover:text-white">Contact</Link>
        </div>
        <div className=" self-start rounded-[18px]  p-1 text-white bacwkdrop-blur-sm lg:ml-2">
          <Link to="/contact" className="glass-border group flex items-center justify-between gap-3 rounded-full bg-white px-4 py-3.5 font-display text-[13px] font-extrabold text-ink"><span className="flex items-center gap-2.5"><CalendarDays size={18} className="text-primary" /><RollingText>Book a Consultation</RollingText></span><ArrowUpRight size={17} /></Link>
          <div className="px-3 pb-1">
            <a href={company.contact.phone.href} className="flex items-center gap-2.5 pt-3.5 text-[12px]"><Phone size={16} className="shrink-0 text-white" />{company.contact.phone.display}</a>
            <a href={company.contact.mobile.href} className="flex items-center gap-2.5 pt-3.5 text-[12px]"><Smartphone size={16} className="shrink-0 text-white" />{company.contact.mobile.display}</a>
            <a href={`mailto:${company.contact.email}`} className="flex items-center gap-2.5 pt-3.5 text-[12px]"><Mail size={16} className="shrink-0 text-white" />{company.contact.email}</a>
            <a href={company.contact.maps} target="_blank" rel="noreferrer" className="flex items-start gap-2.5 pt-3.5 text-[11px] leading-snug"><MapPin size={16} className="mt-0.5 shrink-0 text-white" />{company.contact.address.full}</a>
          </div>
        </div>
      </Container>
      <Container className="relative z-10 flex flex-col gap-3 border-t border-white/15 py-5 text-[13px] text-white/80 sm:flex-row sm:items-center sm:justify-between">
        <span>© {currentYear} {company.name}. All rights reserved. <span className="text-white/50">FRN: {company.frn}</span></span>
        <div className="flex flex-wrap gap-x-5 gap-y-2"><a href="#privacy">Privacy Policy</a><a href="#terms">Terms of Service</a><a href="#sitemap">Sitemap</a></div>
      </Container>
    </footer>
  )
}
