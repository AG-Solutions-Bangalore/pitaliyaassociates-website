import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { SeoProvider } from '@/seo'
import 'lenis/dist/lenis.css'
import './index.css'
import { SmoothScroll } from '@/components/common'
import App from './App.tsx'

const container = document.getElementById('root')!
const app = (
  <StrictMode>
    <SeoProvider>
      <SmoothScroll>
        <App />
      </SmoothScroll>
    </SeoProvider>
  </StrictMode>
)

if (container.hasChildNodes()) {
  hydrateRoot(container, app)
} else {
  createRoot(container).render(app)
}
