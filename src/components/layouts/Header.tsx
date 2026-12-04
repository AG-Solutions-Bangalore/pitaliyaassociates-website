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
    'inline-flex min-h-10 items-center gap-1 rounded-full px-3.5 font-display text-[13px] font-bold transition-colors duration-200 hover:bg-accent-soft hover:text-navy',
    active && 'bg-primary text-white hover:bg-primary hover:text-white',
    isTransparent && !active && 'text-ink',
  )

  return (
    <header className={cn('fixed inset-x-0 top-0 z-50 transition-colors duration-200', isTransparent ? 'bg-transparent' : 'border-b border-ink/10 bg-canvas/95 shadow-sm backdrop-blur-xl')}>
      <Container className="flex min-h-[78px] items-center justify-between gap-6">
        <Link to="/" onClick={closeMenu} className="flex items-center gap-2.5 text-ink" aria-label={`${company.name} home`}>
          <span className="grid h-11 w-9 place-items-center -skew-x-2 font-serif text-[46px] font-bold italic leading-none text-primary">{company.shortName.charAt(0)}</span>
          <span className="grid gap-0.5 font-gotham leading-none">
            <strong className="text-[17px] font-extrabold tracking-[-0.04em]">{company.name}<sup className="align-top text-[7px]">®</sup></strong>
            <small className="text-[8px] font-bold uppercase tracking-[0.18em]">{company.profession}</small>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
          {navigation.map((item) => item.to.startsWith('#') ? (
            <a key={item.label} href={item.to} className={cn(navClass(false), item.hasMenu && 'gap-1')}>
              {item.label}{item.hasMenu && <ChevronDown size={14} aria-hidden="true" />}
            </a>
          ) : (
            <NavLink key={item.label} to={item.to} className={({ isActive }) => navClass(isActive)}>{item.label}</NavLink>
          ))}
        </nav>

        <Link to="/contact" className="group glass-border hidden min-h-10 items-center gap-2 rounded-full bg-navy px-5 font-display text-[13px] font-bold text-white transition-colors duration-200 hover:-translate-y-0.5 hover:bg-primary md:inline-flex">
          <RollingText>Get a Consultation</RollingText> <ArrowUpRight size={15} />
        </Link>
        <button type="button" className="grid min-h-11 min-w-11 place-items-center border-0 bg-transparent text-ink md:hidden" onClick={() => setIsMenuOpen((open) => !open)} aria-expanded={isMenuOpen} aria-controls="mobile-navigation" aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}>
          {isMenuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </Container>
      {isMenuOpen && (
        <nav id="mobile-navigation" className="border-t border-line bg-canvas py-4 md:hidden" aria-label="Mobile">
          <Container className="grid gap-1">
            {navigation.map((item) => item.to.startsWith('#') ? (
              <a key={item.label} href={item.to} onClick={closeMenu} className="py-2.5 font-display font-bold text-ink">{item.label}</a>
            ) : (
              <NavLink key={item.label} to={item.to} onClick={closeMenu} className="py-2.5 font-display font-bold text-ink">{item.label}</NavLink>
            ))}
            <Link to="/contact" onClick={closeMenu} className="group glass-border mt-2 inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-navy px-5 font-display font-bold text-white"><RollingText>Get a Consultation</RollingText> <ArrowUpRight size={15} /></Link>
          </Container>
        </nav>
      )}
    </header>
  )
}
