import { Calculator, FileCheck2, LineChart, Laptop, PieChart, ReceiptText } from 'lucide-react'
import { Container } from '@/components/ui'
import { services as companyServices } from '@/constant/company'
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
        <div className="grid gap-7 rounded-3xl bg-navy p-5 text-white shadow-[0_18px_45px_rgb(8_39_68_/_0.08)] sm:p-8 lg:grid-cols-[minmax(220px,0.68fr)_minmax(0,1.55fr)] lg:pl-10">
          <div className="flex flex-col items-start px-2 py-1">
            <p className="rounded-full bg-white px-4 py-2 font-display text-[10px] font-extrabold uppercase tracking-wide text-navy">Our services</p>
            <h2 id="services-title" className="mt-6 max-w-[285px] font-serif text-[clamp(2.35rem,3vw,3.2rem)] font-semibold leading-[0.9] tracking-[-0.05em]">End-to-End CA Services for Individuals <em className="italic">&amp; Businesses</em></h2>
          </div>
          <div className="grid grid-cols-2 gap-2.5 md:grid-cols-3">
            {services.map(({ title, icon: Icon, image }) => <article className="grid min-h-[103px] grid-cols-[43%_1fr] items-center overflow-hidden rounded-[18px] bg-canvas text-ink" key={title}>
              <div className="grid min-h-[103px] place-items-center p-2"><img data-service-image src={image} alt="" aria-hidden="true" loading="lazy" decoding="async" className="h-[88px] w-full object-contain" /></div>
              <div className="flex items-center gap-2 px-2 pr-3"><Icon className="shrink-0 text-primary" size={19} strokeWidth={1.7} aria-hidden="true" /><h3 className="font-display text-[12px] font-extrabold leading-[1.05] tracking-[-0.04em] sm:text-sm">{title}</h3></div>
            </article>)}
          </div>
        </div>
      </Container>
    </section>
  )
}
