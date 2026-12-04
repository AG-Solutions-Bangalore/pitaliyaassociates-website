export type SocialId = 'facebook' | 'linkedin' | 'instagram' | 'youtube' | 'x'

export interface SocialLink {
  id: SocialId
  label: string
  href: string
}

export type ServiceIcon =
  | 'calculator'
  | 'receipt'
  | 'laptop'
  | 'file-check'
  | 'line-chart'
  | 'pie-chart'

export interface Service {
  title: string
  icon: ServiceIcon
  image: string
}

export const socials: readonly SocialLink[] = [
  {
    id: 'facebook',
    label: 'Facebook',
    href: 'https://www.facebook.com/cavidisha',
  },
  { id: 'linkedin', label: 'LinkedIn', href: '#linkedin' },
  { id: 'instagram', label: 'Instagram', href: '#instagram' },
  { id: 'youtube', label: 'YouTube', href: '#youtube' },
  { id: 'x', label: 'X', href: '#x' },
]

export const services: readonly Service[] = [
  {
    title: 'Audit & Assurance',
    icon: 'calculator',
    image: '/images/service-audit-3d.png',
  },
  {
    title: 'Taxation & GST',
    icon: 'receipt',
    image: '/images/service-tax-3d.png',
  },
  {
    title: 'Accounting & Bookkeeping',
    icon: 'laptop',
    image: '/images/service-bookkeeping-3d.png',
  },
  {
    title: 'Regulatory Compliance',
    icon: 'file-check',
    image: '/images/service-compliance-3d.png',
  },
  {
    title: 'Business Advisory',
    icon: 'line-chart',
    image: '/images/service-advisory-3d.png',
  },
  {
    title: 'Financial Reporting',
    icon: 'pie-chart',
    image: '/images/service-reporting-3d.png',
  },
]

export const company = {
  name: 'Pitalia & Associates',
  legalName: 'Pitalia & Associates',
  shortName: 'Pitalia',
  profession: 'Chartered Accountants',
  frn: '018876C',
  about:
    'Pitalia & Associates is a Chartered Accountancy firm serving individuals, families, and growing businesses. We combine technical depth with a practical, relationship-led approach.',
  description:
    'Pitalia & Associates is a Chartered Accountancy firm providing taxation, accounting, audit and compliance services in Vidisha, Madhya Pradesh.',
  shortDescription:
    'A Chartered Accountancy firm providing taxation, accounting, audit and compliance solutions for sustainable business growth.',
  heroIntro:
    'A CA partner for accurate financials, timely tax compliance and business growth.',
  contact: {
    email: 'vkpitalia@gmail.com',
    phone: {
      display: '07592 470127',
      href: 'tel:+917592470127',
    },
    mobile: {
      display: '9039830525',
      href: 'tel:+919039830525',
    },
    address: {
      street: 'Hospital Road, near Railway Station',
      locality: 'Vidisha',
      region: 'Madhya Pradesh',
      postalCode: '464001',
      country: 'India',
      full: 'Hospital Road, near Railway Station, Vidisha, Madhya Pradesh – 464001, India',
    },
    website: 'https://pitalia.in',
    maps: 'https://www.google.com/maps?cid=5709333787010256985',
  },
  socials,
} as const
