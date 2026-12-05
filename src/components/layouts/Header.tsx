import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { ArrowUpRight, ChevronDown, Menu, X } from 'lucide-react'
import { Container, RollingText } from '@/components/ui'
import { company } from '@/constant/company'
import { cn } from '@/lib/utils'

const navigation = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '#about' },
  { label: 'Services', to: '#services', hasMenu: true },
  { label: 'Resources', to: '#process', hasMenu: true },
  { label: 'Contact', to: '/contact' },
]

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

  const navClass = (active = false) => cn(
    'inline-flex min-h-10 items-center gap-1 whitespace-nowrap rounded-full px-2.5 font-display text-[13px] font-bold transition-colors duration-200 hover:bg-accent-soft hover:text-navy lg:px-3.5',
    active && 'bg-primary text-white hover:bg-primary hover:text-white',
    isTransparent && !active && 'text-ink',
  )

  return (
    <header className={cn('fixed inset-x-0 top-0 z-50 transition-colors duration-200', isTransparent ? 'bg-transparent' : 'border-b border-ink/10 bg-canvas/95 shadow-sm backdrop-blur-xl')}>
      <Container className="flex min-h-[68px] items-center justify-between gap-3 md:min-h-[78px] md:gap-4 lg:gap-6">
        <Link to="/" onClick={closeMenu} className="flex shrink-0 items-center gap-2 text-ink sm:gap-2.5" aria-label={`${company.name} home`}>
          <span className="grid h-10 w-8 place-items-center -skew-x-2 font-serif text-[40px] font-bold italic leading-none text-primary sm:h-11 sm:w-9 sm:text-[46px]">{company.shortName.charAt(0)}</span>
          <span className="grid gap-0.5 font-gotham leading-none">
            <strong className="text-[15px] font-extrabold tracking-[-0.04em] sm:text-[17px]">{company.name}<sup className="align-top text-[7px]">®</sup></strong>
            <small className="text-[7.5px] font-bold uppercase tracking-[0.16em] sm:text-[8px] sm:tracking-[0.18em]">{company.profession}</small>
          </span>
        </Link>

        <nav className="hidden items-center gap-0.5 md:flex lg:gap-1" aria-label="Primary">
          {navigation.map((item) => item.to.startsWith('#') ? (
            <a key={item.label} href={item.to} className={cn(navClass(false), item.hasMenu && 'gap-1')}>
              {item.label}{item.hasMenu && <ChevronDown size={14} aria-hidden="true" />}
            </a>
          ) : (
            <NavLink key={item.label} to={item.to} className={({ isActive }) => navClass(isActive)}>{item.label}</NavLink>
          ))}
        </nav>

        <Link to="/contact" className="group glass-border hidden min-h-10 shrink-0 items-center gap-2 whitespace-nowrap rounded-full bg-navy px-4 font-display text-[13px] font-bold text-white transition-colors duration-200 hover:-translate-y-0.5 hover:bg-primary md:inline-flex lg:px-5">
          <RollingText>Get a Consultation</RollingText> <ArrowUpRight size={15} />
        </Link>
        <button type="button" className="grid min-h-11 min-w-11 shrink-0 place-items-center rounded-full border-0 bg-transparent text-ink transition-colors hover:bg-ink/5 md:hidden" onClick={() => setIsMenuOpen((open) => !open)} aria-expanded={isMenuOpen} aria-controls="mobile-navigation" aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}>
          {isMenuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </Container>
      {isMenuOpen && (
        <nav id="mobile-navigation" className="max-h-[calc(100svh-68px)] overflow-y-auto border-t border-line bg-canvas/98 py-4 shadow-lg backdrop-blur-xl md:hidden" aria-label="Mobile">
          <Container className="grid gap-1">
            {navigation.map((item) => item.to.startsWith('#') ? (
              <a key={item.label} href={item.to} onClick={closeMenu} className="rounded-xl px-3 py-3 font-display text-sm font-bold text-ink transition-colors hover:bg-surface-card">{item.label}</a>
            ) : (
              <NavLink key={item.label} to={item.to} onClick={closeMenu} className={({ isActive }) => cn('rounded-xl px-3 py-3 font-display text-sm font-bold text-ink transition-colors hover:bg-surface-card', isActive && 'bg-primary text-white hover:bg-primary')}>{item.label}</NavLink>
            ))}
            <Link to="/contact" onClick={closeMenu} className="group glass-border mt-2 inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-navy px-5 font-display text-sm font-bold text-white"><RollingText>Get a Consultation</RollingText> <ArrowUpRight size={15} /></Link>
          </Container>
        </nav>
      )}
    </header>
  )
}
