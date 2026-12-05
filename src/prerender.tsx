import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { createMemoryRouter } from 'react-router-dom'
import { SmoothScroll } from '@/components/common'
import { routes } from '@/router'
import { PRERENDER_ROUTES, getPrerenderHead } from '@/seo'
import App from './App.tsx'

export async function prerender({ url }: { url: string }) {
  const router = createMemoryRouter(routes, { initialEntries: [url] })

  const html = renderToString(
    <StrictMode>
      <SmoothScroll>
        <App router={router} />
      </SmoothScroll>
    </StrictMode>,
  )

  return {
    html,
    links: new Set<string>(PRERENDER_ROUTES),
    head: getPrerenderHead(url),
  }
}
