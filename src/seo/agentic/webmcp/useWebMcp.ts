import { useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { webMcpRegistry } from './registry'
import { createSiteWebMcpTools } from './tools'

/**
 * Registers the site's imperative WebMCP tools on idle after mount and cleans
 * them up automatically on unmount using AbortController signals.
 * Safe in SSR/prerendering and in browsers without WebMCP support.
 */
export function useAgenticWebMcp(): void {
  const navigate = useNavigate()
  const navigateRef = useRef(navigate)

  useEffect(() => {
    navigateRef.current = navigate
  }, [navigate])

  useEffect(() => {
    let active = true
    const tools = createSiteWebMcpTools({
      onNavigate: (path) => navigateRef.current(path),
    })

    const registerAll = async () => {
      for (const tool of tools) {
        if (!active) break
        await webMcpRegistry.register(tool)
      }
    }

    const win = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number
      cancelIdleCallback?: (id: number) => void
    }

    let cancelIdle: (() => void) | undefined
    if (typeof win.requestIdleCallback === 'function') {
      const id = win.requestIdleCallback(() => void registerAll(), { timeout: 1500 })
      cancelIdle = () => win.cancelIdleCallback?.(id)
    } else {
      const timer = window.setTimeout(() => void registerAll(), 600)
      cancelIdle = () => window.clearTimeout(timer)
    }

    return () => {
      active = false
      cancelIdle?.()
      for (const tool of tools) {
        void webMcpRegistry.unregister(tool.name)
      }
    }
  }, [])
}
