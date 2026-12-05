import { Suspense, lazy, useEffect, useState, type ReactNode } from 'react'
import { usePrefersReducedMotion } from '@/lib/use-prefers-reduced-motion'

const SmoothScrollClient = lazy(() => import('./SmoothScrollClient'))

export function SmoothScroll({ children }: { children: ReactNode }) {
  const prefersReducedMotion = usePrefersReducedMotion()
  const [ready, setReady] = useState(false)

  useEffect(() => {
    if (prefersReducedMotion) return

    const win = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number
      cancelIdleCallback?: (id: number) => void
    }

    if (typeof win.requestIdleCallback === 'function') {
      const id = win.requestIdleCallback(() => setReady(true), { timeout: 1500 })
      return () => win.cancelIdleCallback?.(id)
    }

    const timer = window.setTimeout(() => setReady(true), 800)
    return () => window.clearTimeout(timer)
  }, [prefersReducedMotion])

  if (prefersReducedMotion || !ready) {
    return <>{children}</>
  }

  return (
    <Suspense fallback={<>{children}</>}>
      <SmoothScrollClient>{children}</SmoothScrollClient>
    </Suspense>
  )
}
