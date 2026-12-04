import { createBrowserRouter } from 'react-router-dom'
import { MainLayout } from '@/components/layouts'
import { AboutPage, ContactPage, HomePage, NotFoundPage } from './lazy-pages'

export const router = createBrowserRouter([
  {
    path: '/',
    Component: MainLayout,
    children: [
      { index: true, Component: HomePage },
      { path: 'about', Component: AboutPage },
      { path: 'contact', Component: ContactPage },
      { path: '*', Component: NotFoundPage },
    ],
  },
])
