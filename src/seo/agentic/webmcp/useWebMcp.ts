import { useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { webMcpRegistry } from './registry'
import { createSiteWebMcpTools } from './tools'

/**
 * Registers the site's imperative WebMCP tools on mount and cleans them up
 * automatically on unmount using AbortController signals.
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

    void registerAll()

    return () => {
      active = false
      for (const tool of tools) {
        void webMcpRegistry.unregister(tool.name)
      }
    }
  }, [])
}
