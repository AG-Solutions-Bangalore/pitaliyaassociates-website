import { useEffect, useRef } from 'react'
import { HeroSection } from '../sections/HeroSection'
import { ServicesSection } from '../sections/ServicesSection'
import { AboutSection } from '../sections/AboutSection'
import { ProcessSection } from '../sections/ProcessSection'

export default function HomePage() {
  const scope = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (media.matches) return

    let cancelled = false
    let loaded = false
    let cleanup: (() => void) | undefined

    const initAnimations = () => {
      if (loaded || cancelled) return
      loaded = true
      removeListeners()

      void import('@/lib/gsap').then(({ gsap }) => {
        if (cancelled || !scope.current) return

        const ctx = gsap.context(() => {
          const sections = gsap.utils.toArray<HTMLElement>('[data-motion-section]')
          sections.forEach((section) => {
            gsap.from(section, {
              y: 26,
              duration: 0.6,
              ease: 'power3.out',
              clearProps: 'transform',
              scrollTrigger: {
                trigger: section,
                start: 'top 90%',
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
              duration: 0.4,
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
        }, scope)

        cleanup = () => ctx.revert()
      })
    }

    const events = ['scroll', 'pointerdown', 'touchstart', 'keydown'] as const
    const removeListeners = () => {
      for (const evt of events) {
        window.removeEventListener(evt, initAnimations)
      }
    }

    if (window.scrollY > 10) {
      initAnimations()
    } else {
      for (const evt of events) {
        window.addEventListener(evt, initAnimations, { passive: true, once: true })
      }
    }

    return () => {
      cancelled = true
      removeListeners()
      cleanup?.()
    }
  }, [])

  return (
    <div ref={scope}>
      <HeroSection />
      <ServicesSection />
      <AboutSection />
      <ProcessSection />
    </div>
  )
}
