import { company, services } from '../../constant/company.ts'
import { PRERENDER_ROUTES, toCanonicalUrl } from '../routes.ts'

export interface LlmsPageEntry {
  path: string
  title: string
  description: string
}

const DEFAULT_PUBLIC_PAGES: Record<string, { title: string; description: string }> = {
  '/': {
    title: 'Home',
    description: company.description,
  },
  '/about': {
    title: 'About Us',
    description: company.about,
  },
  '/contact': {
    title: 'Contact Us',
    description: `Office address, telephone, email, and consultation enquiry form for ${company.name}.`,
  },
  '/privacy-policy': {
    title: 'Privacy Policy',
    description: `Privacy Policy for ${company.name}, ${company.profession}. How we collect, use, and protect personal information.`,
  },
  '/terms-and-conditions': {
    title: 'Terms & Conditions',
    description: `Terms and Conditions of use for ${company.name}, ${company.profession} (${company.contact.website}).`,
  },
}

/**
 * Generates the domain-root `/llms.txt` document directly from `company`,
 * `services`, and `PRERENDER_ROUTES`. Excludes private, admin, or user routes.
 */
export function generateLlmsTxt(
  customPages?: Record<string, { title: string; description: string }>,
): string {
  const siteUrl = company.contact.website.replace(/\/+$/, '')
  const pageMap = customPages ?? DEFAULT_PUBLIC_PAGES

  const pageLines = PRERENDER_ROUTES.map((routePath) => {
    const entry = pageMap[routePath] ?? {
      title: routePath === '/' ? 'Home' : routePath.replace(/^\//, ''),
      description: company.shortDescription,
    }
    const url = toCanonicalUrl(siteUrl, routePath)
    return `- [${entry.title}](${url}): ${entry.description}`
  }).join('\n')

  const serviceLines = services
    .map((service) => `- ${service.title}`)
    .join('\n')

  return [
    `# ${company.name} — ${company.profession}`,
    '',
    `> ${company.description}`,
    '',
    '## Firm Overview',
    '',
    `- Legal Name: ${company.legalName}`,
    `- Profession: ${company.profession}`,
    `- ICAI Firm Registration Number (FRN): ${company.frn}`,
    `- Location: ${company.contact.address.locality}, ${company.contact.address.region}, ${company.contact.address.country}`,
    `- Website: ${siteUrl}/`,
    '',
    '## Public Pages',
    '',
    pageLines,
    '',
    '## Services Offered',
    '',
    serviceLines,
    '',
    '## Contact & Office',
    '',
    `- Office Phone: ${company.contact.phone.display}`,
    `- Mobile: ${company.contact.mobile.display}`,
    `- Email: ${company.contact.email}`,
    `- Address: ${company.contact.address.full}`,
    `- Map: ${company.contact.maps}`,
    '',
    '## Agent Interaction Guidelines',
    '',
    '- Content on this website is informational and factual in accordance with ICAI ethical guidelines.',
    '- No professional fee schedules, promotional claims, client lists, or testimonials are published.',
    '- Consultation enquiries on /contact require explicit user review before submission.',
    `- Sitemap: ${siteUrl}/sitemap.xml`,
    '',
  ].join('\n')
}

/**
 * Generates an Agentic Resource Discovery (ARD 1.0 / ai-catalog.json) manifest
 * from the firm's single source of truth without inventing unverified endpoints.
 */
export function generateAiCatalogJson(): string {
  const siteUrl = company.contact.website.replace(/\/+$/, '')
  const hostname = siteUrl.replace(/^https?:\/\//i, '')

  const catalog = {
    specVersion: '1.0',
    host: {
      displayName: `${company.name} — ${company.profession}`,
      identifier: hostname,
      documentationUrl: `${siteUrl}/llms.txt`,
    },
    entries: [
      {
        identifier: `urn:ard:${hostname}:docs:llms`,
        displayName: `${company.name} Machine-Readable Overview`,
        type: 'text/markdown',
        url: `${siteUrl}/llms.txt`,
        description: company.description,
        representativeQueries: [
          `What services does ${company.name} offer?`,
          `Where is ${company.name} located?`,
          `How can I contact ${company.name}?`,
        ],
      },
      {
        identifier: `urn:ard:${hostname}:web:contact`,
        displayName: 'Consultation Enquiry Form',
        type: 'text/html',
        url: toCanonicalUrl(siteUrl, '/contact'),
        description: `Public consultation enquiry page for ${company.name} (${company.profession}).`,
        representativeQueries: [
          `Schedule a consultation with ${company.name}`,
          `Send a tax or compliance enquiry to ${company.name}`,
        ],
      },
    ],
  }

  return `${JSON.stringify(catalog, null, 2)}\n`
}
