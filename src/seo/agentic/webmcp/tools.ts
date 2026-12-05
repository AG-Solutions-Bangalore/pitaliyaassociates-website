import { company, services } from '@/constant/company'
import { PRERENDER_ROUTES, ROUTE_SEO, toCanonicalUrl } from '../../config'
import type {
  DeclarativeFormAttributes,
  DeclarativeParamAttributes,
  WebMcpToolDefinition,
} from '../types'

/**
 * Declarative WebMCP HTML attributes for the public contact enquiry form.
 * Intentionally omits `toolautosubmit` so human review/confirmation stays intact.
 */
export const CONTACT_FORM_WEBMCP: {
  form: DeclarativeFormAttributes
  fields: Record<
    'userName' | 'userEmail' | 'userMobile' | 'userMessage',
    DeclarativeParamAttributes
  >
} = {
  form: {
    toolname: 'submit_contact_enquiry',
    tooldescription: `Submit a consultation enquiry for ${company.name} (${company.profession}).`,
  },
  fields: {
    userName: {
      toolparamdescription: 'The enquirer’s full name.',
    },
    userEmail: {
      toolparamdescription: 'The enquirer’s reply email address.',
    },
    userMobile: {
      toolparamdescription: 'The enquirer’s mobile or phone number.',
    },
    userMessage: {
      toolparamdescription:
        'Brief summary of accounting, taxation, audit, or compliance enquiry.',
    },
  },
}

export interface SiteToolFactoryOptions {
  onNavigate?: (path: string) => void
}

/**
 * Builds the default ICAI-compliant, read-only & navigation WebMCP tools
 * backed strictly by `src/constant/company.ts` and `src/seo/config.ts`.
 */
export function createSiteWebMcpTools(
  options: SiteToolFactoryOptions = {},
): WebMcpToolDefinition<Record<string, unknown>>[] {
  const tools: WebMcpToolDefinition<Record<string, unknown>>[] = [
    {
      name: 'get_firm_profile',
      title: 'Get CA Firm Profile',
      description:
        'Retrieve factual firm identification, registration number (FRN), and overview for Pitalia & Associates.',
      inputSchema: {
        type: 'object',
        properties: {},
        additionalProperties: false,
      },
      annotations: {
        readOnlyHint: true,
        idempotentHint: true,
      },
      execute: () => ({
        name: company.name,
        legalName: company.legalName,
        profession: company.profession,
        frn: company.frn,
        description: company.description,
        about: company.about,
        website: company.contact.website,
        address: company.contact.address.full,
      }),
    },
    {
      name: 'list_services',
      title: 'List Chartered Accountancy Services',
      description:
        'List the professional accounting, taxation, audit, compliance, and advisory services offered by the firm.',
      inputSchema: {
        type: 'object',
        properties: {
          query: {
            type: 'string',
            description:
              'Optional keyword to filter services (e.g. "tax", "audit", "compliance").',
            maxLength: 80,
          },
        },
        additionalProperties: false,
      },
      annotations: {
        readOnlyHint: true,
        idempotentHint: true,
      },
      execute: (input) => {
        const query =
          typeof input.query === 'string'
            ? input.query.trim().toLowerCase()
            : ''
        const matched = query
          ? services.filter((s) => s.title.toLowerCase().includes(query))
          : services

        return {
          count: matched.length,
          services: matched.map((service) => ({
            title: service.title,
          })),
        }
      },
    },
    {
      name: 'get_contact_details',
      title: 'Get Office Contact Details',
      description:
        'Retrieve the firm office address, telephone numbers, email address, and Google Maps link.',
      inputSchema: {
        type: 'object',
        properties: {},
        additionalProperties: false,
      },
      annotations: {
        readOnlyHint: true,
        idempotentHint: true,
      },
      execute: () => ({
        email: company.contact.email,
        phone: company.contact.phone.display,
        mobile: company.contact.mobile.display,
        address: company.contact.address,
        website: company.contact.website,
        maps: company.contact.maps,
      }),
    },
    {
      name: 'list_public_pages',
      title: 'List Public Pages',
      description:
        'List all public indexable pages on the website along with their canonical URLs and descriptions.',
      inputSchema: {
        type: 'object',
        properties: {},
        additionalProperties: false,
      },
      annotations: {
        readOnlyHint: true,
        idempotentHint: true,
      },
      execute: () => ({
        pages: PRERENDER_ROUTES.map((routePath) => {
          const meta = ROUTE_SEO[routePath]
          return {
            path: routePath,
            canonical: toCanonicalUrl(routePath),
            title: meta?.title ?? company.name,
            description: meta?.description ?? company.description,
          }
        }),
      }),
    },
  ]

  if (options.onNavigate) {
    const navigateFn = options.onNavigate
    tools.push({
      name: 'navigate_to_page',
      title: 'Navigate to Public Page',
      description:
        'Navigate the browser to an approved public page route on the website.',
      inputSchema: {
        type: 'object',
        properties: {
          path: {
            type: 'string',
            description: 'Target public route path.',
            enum: [...PRERENDER_ROUTES],
          },
        },
        required: ['path'],
        additionalProperties: false,
      },
      annotations: {
        idempotentHint: true,
      },
      validate: (input) => {
        const target = input.path
        if (
          typeof target !== 'string' ||
          !(PRERENDER_ROUTES as readonly string[]).includes(target)
        ) {
          return `Navigation is restricted to public routes: ${PRERENDER_ROUTES.join(', ')}.`
        }
        return null
      },
      execute: (input) => {
        const target = String(input.path)
        navigateFn(target)
        return {
          navigatedTo: target,
          canonical: toCanonicalUrl(target),
        }
      },
    })
  }

  return tools
}
