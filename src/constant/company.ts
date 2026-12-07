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

const firmName = 'Pitalia & Associates'
const firmProfession = 'Chartered Accountants'
const firmLocality = 'Vidisha'

export const company = {
  name: firmName,
  legalName: firmName,
  shortName: 'Pitalia',
  profession: firmProfession,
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
      locality: firmLocality,
      region: 'Madhya Pradesh',
      postalCode: '464001',
      country: 'India',
      full: 'Hospital Road, near Railway Station, Vidisha, Madhya Pradesh – 464001, India',
    },
    website: 'https://pitaliyaassociates.in',
    enquiryEndpoint: 'https://pitaliyaassociates.in/send-mail.php',
    maps: 'https://maps.google.com/maps?q=Pitalia%20%26%20Associates%20(Chartered%20Accountants),%20HOSPITAL%20ROAD,%20near%20RAILWAY%20STATION,%20Madhya%20Pradesh%20464001',
  },
  socials,
} as const

/** Descriptive `title` attributes for links and images, derived from `company`. */
export const siteTitles = {
  links: {
    home: `${firmName} – ${firmProfession} in ${firmLocality}`,
    about: `About ${firmName} – CA Firm in ${firmLocality}`,
    contact: `Contact ${firmName} – ${firmProfession}`,
    services: 'Explore Our Chartered Accountant Services',
    processHome: 'Our Accounting and Tax Service Process',
    processInner: 'Our Accounting and Tax Services Process',
    privacyPolicy: `Read ${firmName} Privacy Policy`,
    termsAndConditions: `Read ${firmName} Terms and Conditions`,
    sitemap: `View ${firmName} XML Sitemap`,
    googleMaps: `Find ${firmName} Office in ${firmLocality} on Google Maps`,
    email: `Email ${firmName}`,
    phonePrimary: `Call ${firmName} – Primary Contact Number`,
    phoneAlternate: `Call ${firmName} – Alternate Contact Number`,
    officialWebsite: `Visit ${firmName} Official Website`,
  },
  images: {
    aboutOffice: `${firmName} ${firmProfession} Office in ${firmLocality}`,
    consultation: 'Financial consultation illustration',
  },
  serviceEnquiry: (title: string) => `Enquire About ${title} Services`,
  serviceImage: (title: string) =>
    `${title.replace(/\s*&\s*/g, ' and ')} Services by ${firmName}`,
  process: (isHome: boolean) =>
    isHome ? siteTitles.links.processHome : siteTitles.links.processInner,
  social: (label: string) => `Follow ${firmName} on ${label}`,
} as const
