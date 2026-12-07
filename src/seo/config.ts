import { company, services } from '@/constant/company'
import {
  PRERENDER_ROUTES,
  normalizeRoutePath,
  toCanonicalUrl as buildCanonicalUrl,
} from './routes'

export interface RouteSeoConfig {
  title: string
  description: string
  schemaType: 'WebPage' | 'AboutPage' | 'ContactPage'
  ogImage?: string
  noIndex?: boolean
}

export interface ResolvedSeo extends RouteSeoConfig {
  pathname: string
  canonical: string
  formattedTitle: string
  siteName: string
  author: string
  publisher: string
  locale: string
  ogImage: string
  ogImageAlt: string
  twitterCard: 'summary_large_image'
  keywords: string
}

export const SITE_URL = company.contact.website.replace(/\/+$/, '')

export const DEFAULT_SEO = {
  siteName: company.name,
  titleTemplate: `%s | ${company.name}`,
  defaultTitle: `${company.name} | ${company.profession} in ${company.contact.address.locality}`,
  description: company.description,
  author: company.name,
  publisher: company.name,
  locale: 'en_IN',
  themeColor: '#08233e',
  ogImagePath: '/images/hero_section_hero_image.webp',
  ogImageAlt: `${company.name} — ${company.profession}`,
  keywords: [
    company.name,
    company.profession,
    'CA',
    company.contact.address.locality,
    company.contact.address.region,
    ...services.map((service) => service.title),
  ].join(', '),
} as const

export const ROUTE_SEO: Record<string, RouteSeoConfig> = {
  '/': {
    title: DEFAULT_SEO.defaultTitle,
    description: company.description,
    schemaType: 'WebPage',
    ogImage: '/images/hero_section_hero_image.webp',
  },
  '/about': {
    title: `About Us`,
    description: company.about,
    schemaType: 'AboutPage',
    ogImage: '/images/about-office-pitaliya.webp',
  },
  '/contact': {
    title: `Contact Us`,
    description: `Get in touch with ${company.name}, ${company.profession}. Office at ${company.contact.address.full}. Call ${company.contact.phone.display} or ${company.contact.mobile.display}. Email ${company.contact.email}.`,
    schemaType: 'ContactPage',
    ogImage: '/images/contact-consultation-3d.webp',
  },
  '/privacy-policy': {
    title: 'Privacy Policy',
    description: `Privacy Policy for ${company.name}, ${company.profession}. How we collect, use, and protect personal information.`,
    schemaType: 'WebPage',
  },
  '/terms-and-conditions': {
    title: 'Terms & Conditions',
    description: `Terms and Conditions of use for ${company.name}, ${company.profession} (${company.contact.website}).`,
    schemaType: 'WebPage',
  },
}

const NOT_FOUND_SEO: RouteSeoConfig = {
  title: 'Page Not Found',
  description: `The requested page could not be found on ${company.name}.`,
  schemaType: 'WebPage',
  noIndex: true,
}

export { PRERENDER_ROUTES, normalizeRoutePath }

export function toCanonicalUrl(pathname: string): string {
  return buildCanonicalUrl(SITE_URL, pathname)
}

export function resolveSeo(
  pathname: string,
  overrides?: Partial<RouteSeoConfig>,
): ResolvedSeo {
  const normalized = normalizeRoutePath(pathname)
  const base = ROUTE_SEO[normalized] ?? NOT_FOUND_SEO
  const merged: RouteSeoConfig = { ...base, ...overrides }
  const isHome = normalized === '/' && !overrides?.title
  const imagePath = merged.ogImage ?? DEFAULT_SEO.ogImagePath
  const ogImage = /^https?:\/\//i.test(imagePath)
    ? imagePath
    : `${SITE_URL}${imagePath}`

  return {
    ...merged,
    pathname: normalized,
    canonical: toCanonicalUrl(normalized),
    formattedTitle: isHome
      ? merged.title
      : DEFAULT_SEO.titleTemplate.replace('%s', merged.title),
    siteName: DEFAULT_SEO.siteName,
    author: DEFAULT_SEO.author,
    publisher: DEFAULT_SEO.publisher,
    locale: DEFAULT_SEO.locale,
    ogImage,
    ogImageAlt: DEFAULT_SEO.ogImageAlt,
    twitterCard: 'summary_large_image',
    keywords: DEFAULT_SEO.keywords,
  }
}
