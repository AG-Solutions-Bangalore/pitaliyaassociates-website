export const PRERENDER_ROUTES = [
  '/',
  '/about',
  '/contact',
  '/privacy-policy',
  '/terms-and-conditions',
] as const

export type PrerenderRoute = (typeof PRERENDER_ROUTES)[number]

export function normalizeRoutePath(pathname: string): string {
  const clean = pathname.split(/[?#]/)[0] || '/'
  if (clean === '/') return '/'
  return clean.replace(/\/+$/, '') || '/'
}

export function toCanonicalUrl(siteUrl: string, pathname: string): string {
  const baseUrl = siteUrl.replace(/\/+$/, '')
  const normalized = normalizeRoutePath(pathname)
  return normalized === '/' ? `${baseUrl}/` : `${baseUrl}${normalized}`
}
