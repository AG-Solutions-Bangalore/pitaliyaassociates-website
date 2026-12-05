import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './index.css'
import { SmoothScroll } from '@/components/common'
import { preloadMatchedRoute } from '@/router'
import App from './App.tsx'

async function bootstrap() {
  const container = document.getElementById('root')!

  if (container.hasChildNodes()) {
    await preloadMatchedRoute(window.location.pathname)
  }

  const app = (
    <StrictMode>
      <SmoothScroll>
        <App />
      </SmoothScroll>
    </StrictMode>
  )

  if (container.hasChildNodes()) {
    hydrateRoot(container, app)
  } else {
    createRoot(container).render(app)
  }
}

void bootstrap()
