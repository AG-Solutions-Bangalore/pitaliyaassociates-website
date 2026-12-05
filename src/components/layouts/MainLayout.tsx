import { Suspense } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { ScrollToTop } from '@/components/common'
import { cn } from '@/lib/utils'
import { Seo } from '@/seo'
import { Footer } from './Footer'
import { Header } from './Header'

export function MainLayout() {
  const { pathname } = useLocation()
  const isHome = pathname === '/'

  return (
    <div className="flex min-h-screen flex-col">
      <Seo />
      <ScrollToTop />
      <Header />
      <main className={cn('flex-1', !isHome && 'pt-[68px] md:pt-[78px]')}>
        <Suspense fallback={null}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
    </div>
  )
}
