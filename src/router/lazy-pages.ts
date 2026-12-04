import { lazy } from 'react'

import HomePage from '@/modules/home/pages/HomePage'

export { HomePage }
export const AboutPage = lazy(() => import('@/modules/about/pages/AboutPage'))
export const ContactPage = lazy(() => import('@/modules/contact/pages/ContactPage'))
export const NotFoundPage = lazy(
  () => import('@/modules/not-found/pages/NotFoundPage'),
)
