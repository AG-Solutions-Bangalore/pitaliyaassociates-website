import { company } from '@/constant/company'
import {
  LegalDocumentSection,
  type LegalSectionItem,
} from '../components/LegalDocumentSection'

const sections: readonly LegalSectionItem[] = [
  {
    id: 'overview',
    title: 'Overview',
    paragraphs: [
      `This website (${company.contact.website}) is operated by ${company.name}, ${company.profession} (FRN: ${company.frn}), with its office at ${company.contact.address.full}. We are committed to protecting and preserving the privacy of visitors who browse our website or communicate with us electronically.`,
      'This Privacy Policy explains how we handle personal data you choose to share with us or that may be processed when you visit our website, in accordance with applicable Indian data protection laws including the Digital Personal Data Protection Act, 2023 (DPDP Act) and the Information Technology Act, 2000.',
    ],
  },
  {
    id: 'information-collected',
    title: 'Types of Information We May Collect',
    paragraphs: [
      'We may collect and process limited information in the following ways:',
    ],
    bullets: [
      'Information you supply to us: When you contact us via our enquiry form, email, or phone, you may provide your name, email address, phone number, and details of your enquiry.',
      'Technical and usage information: Basic technical metadata such as browser type, device viewport, pages visited, and referring source may be processed by our hosting infrastructure to keep the website reliable and secure.',
    ],
  },
  {
    id: 'cookies',
    title: 'Cookies & Local Storage',
    paragraphs: [
      'Essential browser storage or cookies may be used to support core site functionality, page navigation, and offline caching where enabled. We do not use intrusive pop-up tracking or sell visitor browsing profiles to third parties.',
    ],
  },
  {
    id: 'how-we-use-information',
    title: 'How We Use Information',
    paragraphs: [
      'Information you provide or that is processed when you visit the site is used strictly for legitimate professional and operational purposes:',
    ],
    bullets: [
      'To respond to your enquiries and provide information about the professional services you request.',
      'To maintain website security, troubleshoot technical issues, and ensure content displays properly across devices.',
      'To meet applicable statutory, regulatory, or professional obligations under Indian law and ICAI guidelines.',
    ],
  },
  {
    id: 'disclosure-and-security',
    title: 'Disclosure & Data Security',
    paragraphs: [
      'Enquiries submitted through our contact form open in your email client and are sent directly to our official email address, or handled through trusted hosting providers bound by confidentiality and security obligations.',
      'We do not rent, sell, or trade personal information with third parties. We will not disclose personal information to external authorities unless required by law, court order, or statutory regulation.',
      'While we take reasonable technical and organisational precautions to protect information, transmission over the internet is never completely risk-free, and any electronic transmission is at your own discretion.',
    ],
  },
  {
    id: 'third-party-links',
    title: 'Third-Party Links',
    paragraphs: [
      'Our website may contain links to external websites (such as Google Maps or official social media pages). Those third-party websites operate under their own privacy policies, and we do not accept responsibility or liability for their practices.',
    ],
  },
  {
    id: 'your-rights',
    title: 'Your Rights & Data Requests',
    paragraphs: [
      `Under applicable Indian data protection law, you may request access to, correction of, or deletion of personal data you have shared with us, or withdraw consent for future communication. Any such request may be sent in writing to ${company.contact.email}.`,
    ],
  },
  {
    id: 'changes-and-contact',
    title: 'Updates & Contact',
    paragraphs: [
      `Any updates to this Privacy Policy will be posted on this page. Questions, comments, or requests regarding this Privacy Policy may be addressed to ${company.name} at ${company.contact.email} or by calling ${company.contact.phone.display} / ${company.contact.mobile.display}.`,
    ],
  },
]

export default function PrivacyPolicyPage() {
  return (
    <LegalDocumentSection
      eyebrow="Legal & Compliance"
      title="Privacy"
      highlight="Policy"
      intro={`How ${company.name} collects, uses, and safeguards personal information shared through our website and professional communications.`}
      lastUpdated="December 2026"
      sections={sections}
      relatedLink={{
        label: 'Read Terms & Conditions',
        to: '/terms-and-conditions',
      }}
    />
  )
}
