import { useEffect, useSyncExternalStore, type ReactNode } from 'react'
import { Helmet, HelmetProvider } from 'react-helmet-async'
import { useLocation } from 'react-router-dom'
import { useAgenticWebMcp } from './agentic/webmcp/useWebMcp'
import { resolveSeo, type RouteSeoConfig } from './config'
import { buildHeadDescriptors } from './head'

export interface SeoProps extends Partial<RouteSeoConfig> {
  pathname?: string
}

const emptySubscribe = () => () => {}

export function SeoProvider({ children }: { children: ReactNode }) {
  return <HelmetProvider>{children}</HelmetProvider>
}

export function Seo({ pathname, ...overrides }: SeoProps) {
  const location = useLocation()
  useAgenticWebMcp()
  const isClient = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  )

  useEffect(() => {
    if (!isClient) return
    document.querySelectorAll('[data-ssg-seo]').forEach((node) => node.remove())
  }, [isClient])

  // During SSG, vite-prerender-plugin populates <head> via getPrerenderHead().
  // Mounting Helmet after hydration keeps client hydration deterministic.
  if (!isClient) {
    return null
  }

  const seo = resolveSeo(pathname ?? location.pathname, overrides)
  const head = buildHeadDescriptors(seo)

  return (
    <Helmet
      htmlAttributes={{ lang: head.lang }}
      title={head.title}
      meta={head.meta}
      link={head.links}
      script={head.scripts}
    />
  )
}
