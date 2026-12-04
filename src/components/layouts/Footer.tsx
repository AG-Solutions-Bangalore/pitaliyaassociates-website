import { Link } from 'react-router-dom'
import { Container } from '@/components/ui'

const navigation = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
]

const currentYear = new Date().getFullYear()

export function Footer() {
  return (
    <footer className="bg-neutral-950 text-neutral-300">
      <Container className="grid gap-12 py-14 md:grid-cols-[1.5fr_1fr]">
        <div className="max-w-sm">
          <p className="font-serif text-xl font-medium tracking-tight text-white">
            Pitaliya <span className="font-normal text-neutral-400">& Associates</span>
          </p>
          <p className="mt-4 text-sm leading-6 text-neutral-400">
            Professional advisory built on clarity, precision, and a long-term view of
            your goals.
          </p>
        </div>

        <nav aria-label="Footer" className="grid grid-cols-2 gap-3 text-sm">
          {navigation.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="text-neutral-400 transition-colors hover:text-white"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </Container>

      <Container className="border-t border-white/10 py-6 text-sm text-neutral-500">
        © {currentYear} Pitaliya & Associates. All rights reserved.
      </Container>
    </footer>
  )
}
