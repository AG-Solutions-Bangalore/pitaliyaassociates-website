import { useRef } from 'react'
import { gsap, useGSAP } from '@/lib/gsap'
import { HeroSection } from '../sections/HeroSection'
import { ServicesSection } from '../sections/ServicesSection'
import { AboutSection } from '../sections/AboutSection'
import { ProcessSection } from '../sections/ProcessSection'

export default function HomePage() {
  const scope = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    const mm = gsap.matchMedia()

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const sections = gsap.utils.toArray<HTMLElement>('[data-motion-section]')
      sections.forEach((section) => {
        gsap.from(section, {
          y: 30,
          duration: 0.8,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: section,
            start: 'top 86%',
            toggleActions: 'play none none none',
            immediateRender: false,
          },
        })
      })

      const servicesSection = scope.current?.querySelector<HTMLElement>('#services')
      const serviceImages = gsap.utils.toArray<HTMLElement>('[data-service-image]')
      if (servicesSection && serviceImages.length > 0) {
        gsap.from(serviceImages, {
          y: 12,
          scale: 0.94,
          duration: 0.42,
          ease: 'power2.out',
          stagger: { each: 0.04, from: 'start' },
          clearProps: 'transform',
          scrollTrigger: {
            trigger: servicesSection,
            start: 'top 94%',
            toggleActions: 'play none none none',
            immediateRender: false,
          },
        })
      }
    })

    return () => mm.revert()
  }, { scope })

  return (
    <div ref={scope}>
      <HeroSection />
      <ServicesSection />
      <AboutSection />
      <ProcessSection />
    </div>
  )
}
