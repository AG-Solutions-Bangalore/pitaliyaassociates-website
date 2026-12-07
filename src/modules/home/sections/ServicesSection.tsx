import { Link } from 'react-router-dom'
import { Calculator, FileCheck2, LineChart, Laptop, PieChart, ReceiptText } from 'lucide-react'
import { Container } from '@/components/ui'
import { services as companyServices, siteTitles } from '@/constant/company'
import type { ServiceIcon } from '@/constant/company'

const serviceIcons: Record<ServiceIcon, typeof Calculator> = {
  calculator: Calculator,
  receipt: ReceiptText,
  laptop: Laptop,
  'file-check': FileCheck2,
  'line-chart': LineChart,
  'pie-chart': PieChart,
}

const services = companyServices.map((service) => ({ ...service, icon: serviceIcons[service.icon] }))

export function ServicesSection() {
  return (
    <section id="services" className="bg-canvas py-6" aria-labelledby="services-title">
      <Container>
        <div className="grid gap-6 rounded-2xl bg-navy p-4 text-white shadow-[0_18px_45px_rgb(8_39_68_/_0.08)] sm:gap-7 sm:rounded-3xl sm:p-7 lg:grid-cols-[minmax(220px,0.68fr)_minmax(0,1.55fr)] lg:p-8 lg:pl-10">
          <div className="flex flex-col items-start px-1 py-1 sm:px-2">
            <p className="rounded-full bg-white px-4 py-2 font-display text-[10px] font-extrabold uppercase tracking-wide text-navy">Our services</p>
            <h2 id="services-title" className="mt-4 font-serif text-[clamp(1.95rem,7vw,2.65rem)] font-semibold leading-[0.94] tracking-[-0.04em] sm:mt-6 lg:max-w-[285px] lg:text-[clamp(2.35rem,3vw,3.2rem)] lg:leading-[0.9] lg:tracking-[-0.05em]">End-to-End CA Services for Individuals <em className="italic">&amp; Businesses</em></h2>
          </div>
          <div className="grid grid-cols-2 gap-2.5 sm:gap-3 md:grid-cols-3">
            {services.map(({ title, icon: Icon, image }) => (
              <Link
                to={`/contact?service=${encodeURIComponent(title)}`}
                title={siteTitles.serviceEnquiry(title)}
                className="group flex flex-col items-center justify-center gap-2 overflow-hidden rounded-2xl bg-canvas p-3 text-center text-ink transition-all duration-200 hover:-translate-y-0.5 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:grid sm:min-h-[103px] sm:grid-cols-[43%_1fr] sm:items-center sm:gap-0 sm:rounded-[18px] sm:p-0 sm:text-left"
                key={title}
              >
                <div className="grid h-16 w-full place-items-center sm:min-h-[103px] sm:p-2">
                  <img
                    data-service-image
                    src={image}
                    width={160}
                    height={160}
                    alt={`${title} service illustration by Pitalia & Associates`}
                    title={title}
                    loading="lazy"
                    fetchPriority="low"
                    decoding="async"
                    className="h-16 w-full object-contain transition-transform duration-200 group-hover:scale-105 sm:h-[88px]"
                  />
                </div>
                <div className="flex items-center justify-center gap-1.5 sm:justify-start sm:gap-2 sm:px-2 sm:pr-3">
                  <Icon className="shrink-0 hidden md:flex text-primary" size={16} strokeWidth={1.8} aria-hidden="true" />
                  <h3 className="font-display text-[12px] font-extrabold leading-[1.12] tracking-[-0.03em] sm:text-[13px] lg:text-sm lg:leading-[1.05] lg:tracking-[-0.04em]">{title}</h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </Container>
    </section>
  )
}
