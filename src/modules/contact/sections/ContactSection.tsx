import type { FormEvent } from 'react'
import { Mail, MapPin, Phone } from 'lucide-react'
import { Button, Container } from '@/components/ui'

const CONTACT_EMAIL = 'hello@pitaliyaassociates.com'

const contactDetails = [
  {
    icon: Mail,
    label: 'Email',
    value: CONTACT_EMAIL,
    href: `mailto:${CONTACT_EMAIL}`,
  },
  {
    icon: Phone,
    label: 'Phone',
    value: '+91 00000 00000',
    href: 'tel:+910000000000',
  },
  {
    icon: MapPin,
    label: 'Office',
    value: 'Mon–Sat, 10:00–18:00',
  },
]

function handleSubmit(event: FormEvent<HTMLFormElement>) {
  event.preventDefault()

  const data = new FormData(event.currentTarget)
  const name = String(data.get('name') ?? '')
  const email = String(data.get('email') ?? '')
  const message = String(data.get('message') ?? '')

  const subject = encodeURIComponent(`Consultation request — ${name}`)
  const body = encodeURIComponent(`${message}\n\nFrom: ${name} (${email})`)

  window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`
}

const inputClassName =
  'mt-2 w-full rounded-lg border border-neutral-300 bg-white px-3 py-2.5 text-sm text-neutral-900 placeholder:text-neutral-400 focus:border-neutral-900 focus:outline-none focus:ring-1 focus:ring-neutral-900'

export function ContactSection() {
  return (
    <section className="py-24 sm:py-32">
      <Container className="grid gap-16 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <p className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-neutral-500">
            Contact
          </p>
          <h1 className="mt-4 font-serif text-4xl font-normal leading-[1.08] tracking-tight text-neutral-900 sm:text-5xl">
            Let’s talk about what you need.
          </h1>
          <p className="mt-6 max-w-md text-lg leading-8 text-neutral-600">
            Share a few details and we’ll get back to you within one business day to
            schedule a consultation.
          </p>

          <dl className="mt-10 space-y-6 border-t border-neutral-200 pt-8">
            {contactDetails.map((detail) => (
              <div key={detail.label} className="flex gap-4">
                <detail.icon
                  className="mt-0.5 size-5 shrink-0 text-neutral-500"
                  strokeWidth={1.5}
                />
                <div>
                  <dt className="text-sm font-medium text-neutral-900">{detail.label}</dt>
                  <dd className="mt-1 text-sm text-neutral-600">
                    {detail.href ? (
                      <a
                        href={detail.href}
                        className="transition-colors hover:text-neutral-900"
                      >
                        {detail.value}
                      </a>
                    ) : (
                      detail.value
                    )}
                  </dd>
                </div>
              </div>
            ))}
          </dl>
        </div>

        <form
          onSubmit={handleSubmit}
          className="rounded-2xl border border-neutral-200 bg-neutral-50 p-6 sm:p-8"
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="name" className="text-sm font-medium text-neutral-900">
                Full name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                required
                autoComplete="name"
                placeholder="Your name"
                className={inputClassName}
              />
            </div>
            <div>
              <label htmlFor="email" className="text-sm font-medium text-neutral-900">
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                autoComplete="email"
                placeholder="you@example.com"
                className={inputClassName}
              />
            </div>
          </div>

          <div className="mt-5">
            <label htmlFor="message" className="text-sm font-medium text-neutral-900">
              How can we help?
            </label>
            <textarea
              id="message"
              name="message"
              required
              rows={5}
              placeholder="Tell us a little about your requirements"
              className={inputClassName}
            />
          </div>

          <Button type="submit" className="mt-6 w-full sm:w-auto">
            Send enquiry
          </Button>
        </form>
      </Container>
    </section>
  )
}
