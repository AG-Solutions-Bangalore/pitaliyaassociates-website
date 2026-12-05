import { useEffect, useState, useSyncExternalStore, type ReactNode } from 'react'
import { Helmet, HelmetProvider } from 'react-helmet-async'
import { useLocation } from 'react-router-dom'
import { useAgenticWebMcp } from './agentic/webmcp/useWebMcp'
import { resolveSeo, type RouteSeoConfig } from './config'
import { buildHeadDescriptors } from './head'

export interface SeoProps extends Partial<RouteSeoConfig> {
  pathname?: string
}

const emptySubscribe = () => () => {}

let ssgHandedOff = false
const headModeListeners = new Set<() => void>()

function subscribeHeadMode(listener: () => void) {
  headModeListeners.add(listener)
  return () => {
    headModeListeners.delete(listener)
  }
}

function getHeadModeSnapshot() {
  return ssgHandedOff
}

function handOffFromSsg() {
  if (ssgHandedOff) return
  ssgHandedOff = true
  document.querySelectorAll('[data-ssg-seo]').forEach((node) => node.remove())
  headModeListeners.forEach((listener) => listener())
}

export function SeoProvider({ children }: { children: ReactNode }) {
  return <HelmetProvider>{children}</HelmetProvider>
}

export function Seo({ pathname, ...overrides }: SeoProps) {
  const location = useLocation()
  useAgenticWebMcp()

  const activePathname = pathname ?? location.pathname
  const [initialPathname] = useState(() => activePathname)

  const isClient = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  )
  const handedOff = useSyncExternalStore(
    subscribeHeadMode,
    getHeadModeSnapshot,
    () => false,
  )

  const shouldManageHead =
    isClient && (handedOff || activePathname !== initialPathname)

  const seo = resolveSeo(activePathname, overrides)
  const head = buildHeadDescriptors(seo)

  useEffect(() => {
    if (
      activePathname !== initialPathname ||
      document.querySelector('meta[data-ssg-seo]') === null
    ) {
      handOffFromSsg()
    }
  }, [activePathname, initialPathname])

  useEffect(() => {
    if (!shouldManageHead) return

    document.querySelectorAll('[data-seo-ldjson]').forEach((node) => node.remove())

    const nodes = head.scripts.map(({ type, innerHTML }) => {
      const script = document.createElement('script')
      script.type = type
      script.setAttribute('data-seo-ldjson', 'true')
      script.textContent = innerHTML
      document.head.appendChild(script)
      return script
    })

    return () => {
      nodes.forEach((node) => node.remove())
    }
  }, [shouldManageHead, head.scripts])

  // On initial SSG load, <head> already holds exact prerendered metadata; avoid
  // tearing down and re-injecting identical tags until client-side navigation.
  if (!shouldManageHead) {
    return null
  }

  return (
    <Helmet
      htmlAttributes={{ lang: head.lang }}
      title={head.title}
      meta={head.meta}
      link={head.links}
    />
  )
}
