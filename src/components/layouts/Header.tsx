import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { ArrowUpRight, Mail, MapPin, Phone, X } from 'lucide-react'
import { Container, RollingText } from '@/components/ui'
import { company, siteTitles } from '@/constant/company'
import { cn } from '@/lib/utils'

const navigation = [
  { label: 'Home', to: '/', title: siteTitles.links.home },
  { label: 'About', to: '/about', title: siteTitles.links.about },
  { label: 'Contact', to: '/contact', title: siteTitles.links.contact },
] as const

export function Header() {
  const { pathname } = useLocation()
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const isTransparent = pathname === '/' && !isScrolled && !isMenuOpen
  const closeMenu = () => setIsMenuOpen(false)

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [pathname])

  useEffect(() => {
    if (!isMenuOpen) return

    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsMenuOpen(false)
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [isMenuOpen])

  const navClass = (active = false) =>
    cn(
      'inline-flex min-h-10 items-center whitespace-nowrap rounded-full px-3.5 font-display text-[13px] font-bold transition-colors duration-200 hover:bg-accent-soft hover:text-navy',
      active && 'bg-primary text-white hover:bg-primary hover:text-white',
      isTransparent && !active && 'text-ink',
    )

  return (
    <>
      <header
        className={cn(
          'fixed inset-x-0 top-0 z-50 transition-colors duration-200',
          isTransparent
            ? 'bg-transparent'
            : 'border-b border-ink/10 bg-canvas/95 shadow-sm backdrop-blur-xl',
        )}
      >
      <Container className="flex min-h-[68px] items-center justify-between gap-3 md:min-h-[78px] md:gap-4 lg:gap-6">
        <Link
          to="/"
          onClick={closeMenu}
          title={siteTitles.links.home}
          className="flex shrink-0 items-center gap-2 text-ink sm:gap-2.5"
          aria-label={`${company.name} home`}
        >
          <span className="grid h-10 w-8 place-items-center -skew-x-2 font-serif text-[40px] font-bold italic leading-none text-primary sm:h-11 sm:w-9 sm:text-[46px]">
            {company.shortName.charAt(0)}
          </span>
          <span className="grid gap-0.5 font-gotham leading-none">
            <strong className="text-[15px] font-extrabold tracking-[-0.04em] sm:text-[17px]">
              {company.name}
              <sup className="align-top text-[7px]">®</sup>
            </strong>
            <small className="text-[7.5px] font-bold uppercase tracking-[0.16em] sm:text-[8px] sm:tracking-[0.18em]">
              {company.profession}
            </small>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
          {navigation.map((item) => (
            <NavLink
              key={item.label}
              to={item.to}
              title={item.title}
              end={item.to === '/'}
              className={({ isActive }) => navClass(isActive)}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <Link
          to="/contact"
          title={siteTitles.links.contact}
          className="group glass-border hidden min-h-10 shrink-0 items-center gap-2 whitespace-nowrap rounded-full bg-navy px-4 font-display text-[13px] font-bold text-white transition-colors duration-200 hover:-translate-y-0.5 hover:bg-primary md:inline-flex lg:px-5"
        >
          <RollingText>Get a Consultation</RollingText> <ArrowUpRight size={15} />
        </Link>

        <button
          type="button"
          className={cn(
            'relative grid h-11 w-11 shrink-0 place-items-center rounded-full border transition-all duration-200 active:scale-95 md:hidden',
            isMenuOpen
              ? 'border-navy bg-navy text-white shadow-md'
              : 'border-line/90 bg-white/85 text-ink shadow-[0_4px_14px_rgb(5_22_42_/_0.08)] backdrop-blur-md hover:border-primary/40 hover:bg-white',
          )}
          onClick={() => setIsMenuOpen((open) => !open)}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-sidebar"
          aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        >
          <span className="flex w-4.5 flex-col items-end gap-[5px]" aria-hidden="true">
            <span
              className={cn(
                'block h-[2px] rounded-full bg-current transition-all duration-200',
                isMenuOpen ? 'w-4.5 translate-y-[7px] rotate-45' : 'w-4.5',
              )}
            />
            <span
              className={cn(
                'block h-[2px] rounded-full bg-current transition-all duration-200',
                isMenuOpen ? 'w-0 opacity-0' : 'w-3',
              )}
            />
            <span
              className={cn(
                'block h-[2px] rounded-full bg-current transition-all duration-200',
                isMenuOpen ? 'w-4.5 -translate-y-[7px] -rotate-45' : 'w-4',
              )}
            />
          </span>
        </button>
      </Container>
    </header>

    {isMenuOpen && (
        <div className="fixed inset-0 z-50 md:hidden">
          <div
            className="animate-backdrop-in fixed inset-0 bg-navy-deep/45 backdrop-blur-sm"
            onClick={closeMenu}
            aria-hidden="true"
          />

          <aside
            id="mobile-sidebar"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            className="animate-drawer-in fixed inset-y-0 right-0 flex w-[min(86vw,340px)] flex-col border-l border-line bg-canvas shadow-[0_24px_60px_rgb(1_26_56_/_0.28)]"
          >
            <div className="flex min-h-[68px] items-center justify-between border-b border-line px-5">
              <Link
                to="/"
                onClick={closeMenu}
                title={siteTitles.links.home}
                className="flex items-center gap-2 text-ink"
                aria-label={`${company.name} home`}
              >
                <span className="grid h-9 w-7 place-items-center -skew-x-2 font-serif text-[34px] font-bold italic leading-none text-primary">
                  {company.shortName.charAt(0)}
                </span>
                <span className="grid gap-0.5 font-gotham leading-none">
                  <strong className="text-[14px] font-extrabold tracking-[-0.04em]">
                    {company.name}
                  </strong>
                  <small className="text-[7px] font-bold uppercase tracking-[0.16em] text-ink-muted">
                    {company.profession}
                  </small>
                </span>
              </Link>

              <button
                type="button"
                onClick={closeMenu}
                aria-label="Close navigation menu"
                className="grid h-10 w-10 place-items-center rounded-full border border-line bg-surface-card text-ink transition-colors hover:border-navy/30 hover:bg-white"
              >
                <X size={18} />
              </button>
            </div>

            <div className="flex flex-1 flex-col justify-between overflow-y-auto px-5 py-6">
              <div>
                <p className="px-1 font-display text-[10px] font-extrabold uppercase tracking-[0.2em] text-ink-subtle">
                  Menu
                </p>
                <nav className="mt-3 grid gap-2" aria-label="Mobile">
                  {navigation.map((item) => (
                    <NavLink
                      key={item.label}
                      to={item.to}
                      title={item.title}
                      end={item.to === '/'}
                      onClick={closeMenu}
                      className={({ isActive }) =>
                        cn(
                          'flex min-h-12 items-center justify-between rounded-2xl border px-4 py-3 font-display text-sm font-bold transition-all duration-150',
                          isActive
                            ? 'border-primary bg-primary text-white shadow-[0_8px_20px_rgb(16_76_139_/_0.22)]'
                            : 'border-line/80 bg-surface-card/70 text-ink hover:border-primary/30 hover:bg-surface-card',
                        )
                      }
                    >
                      <span>{item.label}</span>
                      <ArrowUpRight size={16} aria-hidden="true" />
                    </NavLink>
                  ))}
                </nav>
              </div>

              <div className="mt-8 space-y-4">
                <div className="rounded-2xl border border-line bg-surface p-4">
                  <p className="font-display text-[10px] font-extrabold uppercase tracking-[0.18em] text-eyebrow">
                    Office Contact
                  </p>
                  <div className="mt-3 space-y-2.5 text-xs text-ink-muted">
                    <a
                      href={company.contact.phone.href}
                      title={siteTitles.links.phonePrimary}
                      className="flex items-center gap-2.5 font-medium text-ink transition-colors hover:text-primary"
                    >
                      <Phone size={14} className="shrink-0 text-primary" aria-hidden="true" />
                      <span>{company.contact.phone.display}</span>
                    </a>
                    <a
                      href={`mailto:${company.contact.email}`}
                      title={siteTitles.links.email}
                      className="flex min-w-0 items-center gap-2.5 break-all font-medium text-ink transition-colors hover:text-primary"
                    >
                      <Mail size={14} className="shrink-0 text-primary" aria-hidden="true" />
                      <span>{company.contact.email}</span>
                    </a>
                    <p className="flex items-start gap-2.5 leading-relaxed">
                      <MapPin size={14} className="mt-0.5 shrink-0 text-primary" aria-hidden="true" />
                      <span>
                        {company.contact.address.locality},{' '}
                        {company.contact.address.region}
                      </span>
                    </p>
                  </div>
                </div>

                <Link
                  to="/contact"
                  onClick={closeMenu}
                  title={siteTitles.links.contact}
                  className="group glass-border inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-navy px-5 font-display text-sm font-bold text-white shadow-[0_10px_24px_rgb(8_35_62_/_0.18)] transition-colors hover:bg-primary"
                >
                  <RollingText>Get a Consultation</RollingText>
                  <ArrowUpRight size={16} aria-hidden="true" />
                </Link>

                <p className="text-center font-mono text-[10px] tracking-wider text-ink-subtle">
                  FRN: {company.frn}
                </p>
              </div>
            </div>
          </aside>
        </div>
      )}
    </>
  )
}
