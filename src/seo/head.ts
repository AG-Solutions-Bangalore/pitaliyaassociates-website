import { DEFAULT_SEO, resolveSeo, type ResolvedSeo } from './config'
import { buildPageSchemas } from './schemas'

export interface HeadTagDescriptors {
  lang: string
  title: string
  meta: Array<Record<string, string>>
  links: Array<Record<string, string>>
  scripts: Array<{ type: string; innerHTML: string }>
}

function getRoutePreloadLinks(pathname: string): Array<Record<string, string>> {
  if (pathname === '/') {
    return [
      {
        rel: 'preload',
        as: 'image',
        type: 'image/webp',
        href: '/images/hero_section_hero_image.webp',
        media: '(min-width: 768px)',
        fetchpriority: 'high',
      },
      {
        rel: 'preload',
        as: 'image',
        type: 'image/webp',
        href: '/images/hero_section_hero_image-mobile.webp',
        media: '(max-width: 767px)',
        fetchpriority: 'high',
      },
    ]
  }

  if (pathname === '/about') {
    return [
      {
        rel: 'preload',
        as: 'image',
        type: 'image/webp',
        href: '/images/about-office-pitaliya.webp',
        fetchpriority: 'high',
      },
    ]
  }

  if (pathname === '/contact') {
    return [
      {
        rel: 'preload',
        as: 'image',
        type: 'image/webp',
        href: '/images/contact-consultation-3d.webp',
        fetchpriority: 'high',
      },
    ]
  }

  return []
}

export function buildHeadDescriptors(seo: ResolvedSeo): HeadTagDescriptors {
  const schemas = buildPageSchemas(seo)
  const robots = seo.noIndex
    ? 'noindex, nofollow'
    : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'

  const meta: Array<Record<string, string>> = [
    { name: 'description', content: seo.description },
    { name: 'keywords', content: seo.keywords },
    { name: 'author', content: seo.author },
    { name: 'publisher', content: seo.publisher },
    { name: 'robots', content: robots },
    { name: 'theme-color', content: DEFAULT_SEO.themeColor },
    { property: 'og:type', content: 'website' },
    { property: 'og:locale', content: seo.locale },
    { property: 'og:site_name', content: seo.siteName },
    { property: 'og:title', content: seo.formattedTitle },
    { property: 'og:description', content: seo.description },
    { property: 'og:url', content: seo.canonical },
    { property: 'og:image', content: seo.ogImage },
    { property: 'og:image:alt', content: seo.ogImageAlt },
    { name: 'twitter:card', content: seo.twitterCard },
    { name: 'twitter:title', content: seo.formattedTitle },
    { name: 'twitter:description', content: seo.description },
    { name: 'twitter:image', content: seo.ogImage },
    { name: 'twitter:image:alt', content: seo.ogImageAlt },
  ]

  const links: Array<Record<string, string>> = seo.noIndex
    ? []
    : [{ rel: 'canonical', href: seo.canonical }]

  const scripts = schemas.map((schema) => ({
    type: 'application/ld+json',
    innerHTML: JSON.stringify(schema),
  }))

  return {
    lang: 'en',
    title: seo.formattedTitle,
    meta,
    links,
    scripts,
  }
}

export function getPrerenderHead(pathname: string) {
  const seo = resolveSeo(pathname)
  const descriptors = buildHeadDescriptors(seo)
  const preloadLinks = getRoutePreloadLinks(seo.pathname)

  const elements = new Set<
    | { type: 'meta'; props: Record<string, string> }
    | { type: 'link'; props: Record<string, string> }
    | { type: 'script'; props: { type: string; 'data-ssg-seo': string; children: string } }
  >([
    ...preloadLinks.map((props) => ({ type: 'link' as const, props })),
    ...descriptors.meta.map((props) => ({
      type: 'meta' as const,
      props: { ...props, 'data-ssg-seo': 'true' },
    })),
    ...descriptors.links.map((props) => ({
      type: 'link' as const,
      props: { ...props, 'data-ssg-seo': 'true' },
    })),
    ...descriptors.scripts.map(({ type, innerHTML }) => ({
      type: 'script' as const,
      props: { type, 'data-ssg-seo': 'true', children: innerHTML },
    })),
  ])

  return {
    lang: descriptors.lang,
    title: descriptors.title,
    elements,
  }
}
