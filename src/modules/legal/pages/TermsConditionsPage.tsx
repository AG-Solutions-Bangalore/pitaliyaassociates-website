import { company } from '@/constant/company'
import {
  LegalDocumentSection,
  type LegalSectionItem,
} from '../components/LegalDocumentSection'

const sections: readonly LegalSectionItem[] = [
  {
    id: 'terms-of-use',
    title: 'Terms of Use',
    paragraphs: [
      `Please read these Terms & Conditions carefully before using this website. By accessing or using ${company.contact.website}, you agree to be bound by these terms.`,
      `This website is operated by ${company.name}, a firm of ${company.profession} registered with the Institute of Chartered Accountants of India (ICAI) under Firm Registration Number (FRN) ${company.frn}, with its office at ${company.contact.address.full}.`,
      `For any queries regarding this website, please contact us at ${company.contact.email} or call ${company.contact.phone.display} / ${company.contact.mobile.display}.`,
    ],
  },
  {
    id: 'data-protection',
    title: 'Data Protection & Privacy',
    paragraphs: [
      `We respect the confidentiality of client and visitor information and handle personal data in accordance with applicable Indian data protection laws and our Privacy Policy.`,
      `When you contact us online, by email, or by telephone, you may provide your name, contact number, email address, and enquiry details. We use this information solely to respond to your request and provide relevant professional communication.`,
    ],
  },
  {
    id: 'use-of-website',
    title: 'Use of This Website',
    paragraphs: [
      `This website and its original content, layout, design, and graphics belong to ${company.name} or are used under licence. You may view, download, or print pages from this website strictly for personal or internal business reference.`,
      'Commercial redistribution, republication, or modification of website materials without prior written consent is not permitted.',
    ],
  },
  {
    id: 'professional-advice',
    title: 'No Professional Advice or Solicitation',
    paragraphs: [
      `Information provided on this website is for general informational purposes only and is subject to change without notice. Nothing on this website constitutes formal accounting, tax, audit, or legal advice, nor does it create a Chartered Accountant–client relationship or constitute solicitation.`,
      `Because professional advice depends on specific facts and applicable law, you should consult a qualified professional before acting on any information found on this site. In accordance with ICAI guidelines, this website is intended purely as a factual resource.`,
    ],
  },
  {
    id: 'intellectual-property',
    title: 'Firm Name & Marks',
    paragraphs: [
      `Use of this website does not grant any licence or right to use the name "${company.name}" or any associated marks, designs, or materials without prior written permission.`,
    ],
  },
  {
    id: 'links-to-other-sites',
    title: 'Links to Other Websites',
    paragraphs: [
      `This website may include links to external sites (such as Google Maps or official social profiles) for convenience. ${company.name} is not responsible for the content, availability, or practices of external websites, and accessing them is at your own discretion.`,
    ],
  },
  {
    id: 'security-and-availability',
    title: 'Security & Website Availability',
    paragraphs: [
      `We take reasonable precautions to keep this website secure and free from harmful code, but we cannot guarantee uninterrupted availability or complete immunity from viruses or technical issues. Users are advised to maintain appropriate security safeguards on their own devices.`,
    ],
  },
]

export default function TermsConditionsPage() {
  return (
    <LegalDocumentSection
      eyebrow="Legal & Compliance"
      title="Terms &"
      highlight="Conditions"
      intro={`Terms governing the use of ${company.name}'s website, informational disclaimers, and intellectual property.`}
      lastUpdated="December 2026"
      sections={sections}
      relatedLink={{
        label: 'Read Privacy Policy',
        to: '/privacy-policy',
      }}
    />
  )
}
