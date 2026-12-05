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
    href: 'https://www.facebook.com/cavidisha/',
  },
]

export const services: readonly Service[] = [
  {
    title: 'Audit & Assurance',
    icon: 'calculator',
    image: '/images/service-audit-3d.webp',
  },
  {
    title: 'Taxation & GST',
    icon: 'receipt',
    image: '/images/service-tax-3d.webp',
  },
  {
    title: 'Accounting & Bookkeeping',
    icon: 'laptop',
    image: '/images/service-bookkeeping-3d.webp',
  },
  {
    title: 'Regulatory Compliance',
    icon: 'file-check',
    image: '/images/service-compliance-3d.webp',
  },
  {
    title: 'Business Advisory',
    icon: 'line-chart',
    image: '/images/service-advisory-3d.webp',
  },
  {
    title: 'Financial Reporting',
    icon: 'pie-chart',
    image: '/images/service-reporting-3d.webp',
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
    enquiryEndpoint: 'https://pitaliyaassociates.in/send-mail.php',
    maps: 'https://maps.google.com/maps?q=Pitalia%20%26%20Associates%20(Chartered%20Accountants),%20HOSPITAL%20ROAD,%20near%20RAILWAY%20STATION,%20Madhya%20Pradesh%20464001',
  },
  socials,
} as const
