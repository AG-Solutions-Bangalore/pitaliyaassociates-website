import { lazy } from 'react'

export const HomePage = lazy(() => import('@/modules/home/pages/HomePage'))
export const AboutPage = lazy(() => import('@/modules/about/pages/AboutPage'))
export const ContactPage = lazy(() => import('@/modules/contact/pages/ContactPage'))
export const NotFoundPage = lazy(
  () => import('@/modules/not-found/pages/NotFoundPage'),
)
