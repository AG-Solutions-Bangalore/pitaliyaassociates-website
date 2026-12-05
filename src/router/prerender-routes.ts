import type { RouteObject } from 'react-router-dom'
import { MainLayout } from '@/components/layouts'
import AboutPage from '@/modules/about/pages/AboutPage'
import ContactPage from '@/modules/contact/pages/ContactPage'
import HomePage from '@/modules/home/pages/HomePage'
import { PrivacyPolicyPage, TermsConditionsPage } from '@/modules/legal'
import NotFoundPage from '@/modules/not-found/pages/NotFoundPage'

export const prerenderRoutes: RouteObject[] = [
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
