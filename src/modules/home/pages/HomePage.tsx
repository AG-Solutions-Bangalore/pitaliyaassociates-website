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
        gsap.fromTo(serviceImages,
          {
            y: 26,
            z: -40,
            scale: 0.72,
            rotationY: 22,
            rotationZ: -4,
            filter: 'blur(4px)',
            transformPerspective: 700,
            transformOrigin: '50% 70%',
          },
          {
            y: 0,
            z: 0,
            scale: 1,
            rotationY: 0,
            rotationZ: 0,
            filter: 'blur(0px)',
            duration: 0.9,
            ease: 'back.out(1.55)',
            stagger: { each: 0.1, from: 'center' },
            clearProps: 'transform,filter',
            scrollTrigger: {
              trigger: servicesSection,
              start: 'top 78%',
              toggleActions: 'play none none none',
              immediateRender: false,
            },
          },
        )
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
