import { Suspense } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { ScrollToTop } from '@/components/common'
import { cn } from '@/lib/utils'
import { Footer } from './Footer'
import { Header } from './Header'

export function MainLayout() {
  const { pathname } = useLocation()
  const isHome = pathname === '/'

  return (
    <div className="flex min-h-screen flex-col">
      <ScrollToTop />
      <Header />
      <main className={cn('flex-1', !isHome && 'pt-16')}>
        <Suspense fallback={null}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
    </div>
  )
}
