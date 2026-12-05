import type {
  AccountingService,
  BreadcrumbList,
  OfferCatalog,
  PostalAddress,
  WebPage,
  WebSite,
  WithContext,
} from 'schema-dts'
import { company, services } from '@/constant/company'
import { SITE_URL, type ResolvedSeo } from './config'

export type JsonLdSchema = WithContext<
  AccountingService | WebSite | WebPage | BreadcrumbList
>

const ORGANIZATION_ID = `${SITE_URL}/#organization`
const WEBSITE_ID = `${SITE_URL}/#website`

const sameAsUrls = company.socials
  .map((social) => social.href)
  .filter((href) => /^https?:\/\//i.test(href))

const postalAddress: PostalAddress = {
  '@type': 'PostalAddress',
  streetAddress: company.contact.address.street,
  addressLocality: company.contact.address.locality,
  addressRegion: company.contact.address.region,
  postalCode: company.contact.address.postalCode,
  addressCountry: 'IN',
}

const offerCatalog: OfferCatalog = {
  '@type': 'OfferCatalog',
  name: `${company.profession} Services`,
  itemListElement: services.map((service) => ({
    '@type': 'Offer',
    itemOffered: {
      '@type': 'Service',
      name: service.title,
    },
  })),
}

export function createOrganizationSchema(): WithContext<AccountingService> {
  return {
    '@context': 'https://schema.org',
    '@type': 'AccountingService',
    '@id': ORGANIZATION_ID,
    name: company.name,
    legalName: company.legalName,
    alternateName: company.shortName,
    description: company.description,
    url: `${SITE_URL}/`,
    logo: `${SITE_URL}/favicon/favicon.svg`,
    image: `${SITE_URL}/images/hero_section_hero_image.webp`,
    email: company.contact.email,
    telephone: `+91-${company.contact.mobile.display}`,
    taxID: company.frn,
    address: postalAddress,
    contactPoint: [
      {
        '@type': 'ContactPoint',
        telephone: `+91-${company.contact.phone.display.replace(/\s+/g, '')}`,
        contactType: 'office',
        areaServed: 'IN',
        availableLanguage: ['English', 'Hindi'],
      },
      {
        '@type': 'ContactPoint',
        telephone: `+91-${company.contact.mobile.display}`,
        contactType: 'customer service',
        areaServed: 'IN',
        availableLanguage: ['English', 'Hindi'],
      },
    ],
    areaServed: {
      '@type': 'City',
      name: company.contact.address.locality,
    },
    ...(sameAsUrls.length > 0 ? { sameAs: sameAsUrls } : {}),
    hasOfferCatalog: offerCatalog,
  }
}

export function createWebsiteSchema(): WithContext<WebSite> {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    url: `${SITE_URL}/`,
    name: company.name,
    description: company.description,
    inLanguage: 'en-IN',
    publisher: {
      '@id': ORGANIZATION_ID,
    },
  }
}

export function createBreadcrumbSchema(
  seo: ResolvedSeo,
): WithContext<BreadcrumbList> {
  const items = [
    {
      '@type': 'ListItem' as const,
      position: 1,
      name: 'Home',
      item: `${SITE_URL}/`,
    },
  ]

  if (seo.pathname !== '/') {
    items.push({
      '@type': 'ListItem' as const,
      position: 2,
      name: seo.title,
      item: seo.canonical,
    })
  }

  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items,
  }
}

export function createWebPageSchema(seo: ResolvedSeo): WithContext<WebPage> {
  return {
    '@context': 'https://schema.org',
    '@type': seo.schemaType,
    '@id': `${seo.canonical}#webpage`,
    url: seo.canonical,
    name: seo.formattedTitle,
    description: seo.description,
    inLanguage: 'en-IN',
    isPartOf: {
      '@id': WEBSITE_ID,
    },
    about: {
      '@id': ORGANIZATION_ID,
    },
  }
}

export function buildPageSchemas(seo: ResolvedSeo): JsonLdSchema[] {
  if (seo.noIndex) {
    return [createWebPageSchema(seo)]
  }

  return [
    createOrganizationSchema(),
    createWebsiteSchema(),
    createWebPageSchema(seo),
    createBreadcrumbSchema(seo),
  ]
}
