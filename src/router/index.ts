import { lazy } from 'react'
import type { RouteObject } from 'react-router-dom'
import { createBrowserRouter } from 'react-router-dom'
import { MainLayout } from '@/components/layouts'
import HomePage from '@/modules/home/pages/HomePage'

const loadAboutPage = () => import('@/modules/about/pages/AboutPage')
const loadContactPage = () => import('@/modules/contact/pages/ContactPage')
const loadLegalPages = () => import('@/modules/legal')
const loadNotFoundPage = () => import('@/modules/not-found/pages/NotFoundPage')

const AboutPage = lazy(loadAboutPage)
const ContactPage = lazy(loadContactPage)
const PrivacyPolicyPage = lazy(() =>
  loadLegalPages().then((m) => ({ default: m.PrivacyPolicyPage })),
)
const TermsConditionsPage = lazy(() =>
  loadLegalPages().then((m) => ({ default: m.TermsConditionsPage })),
)
const NotFoundPage = lazy(loadNotFoundPage)

export const routes: RouteObject[] = [
  {
    path: '/',
    Component: MainLayout,
    children: [
      { index: true, Component: HomePage },
      { path: 'about', Component: AboutPage },
      { path: 'contact', Component: ContactPage },
      { path: 'privacy-policy', Component: PrivacyPolicyPage },
      { path: 'terms-and-conditions', Component: TermsConditionsPage },
      { path: '*', Component: NotFoundPage },
    ],
  },
]

export async function preloadMatchedRoute(pathname: string): Promise<void> {
  const normalized = pathname.replace(/\/+$/, '') || '/'
  switch (normalized) {
    case '/':
      return
    case '/about':
      await loadAboutPage()
      return
    case '/contact':
      await loadContactPage()
      return
    case '/privacy-policy':
    case '/terms-and-conditions':
      await loadLegalPages()
      return
    default:
      await loadNotFoundPage()
  }
}

export function createAppRouter() {
  return createBrowserRouter(routes)
}
