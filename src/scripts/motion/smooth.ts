import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import { MOTION } from '@/constants'
import { scrollEnergy } from './energy'

/**
 * Lenis smooth scroll driven by GSAP's ticker, so ScrollTrigger and Lenis share one clock.
 * Lenis also feeds the scroll energy that the dot field, the skew and the marquee react to.
 */
export function smoothScroll(): () => void {
  const header = document.querySelector<HTMLElement>('[data-header]')
  const lenis = new Lenis({
    autoRaf: false,
    lerp: MOTION.lerp,
    wheelMultiplier: MOTION.wheelMultiplier,
    anchors: { offset: -(header?.offsetHeight ?? 0) },
  })

  const raf = (time: number) => lenis.raf(time * 1000)
  gsap.ticker.add(raf)
  gsap.ticker.lagSmoothing(0)

  const toLevel = gsap.quickTo(scrollEnergy, 'level', { duration: MOTION.energyDecay, ease: 'power2.out' })
  lenis.on('scroll', () => {
    ScrollTrigger.update()
    toLevel(Math.min(1, Math.abs(lenis.velocity) / MOTION.energyMaxVelocity))
    if (lenis.direction) scrollEnergy.direction = lenis.direction
  })

  return () => {
    gsap.ticker.remove(raf)
    lenis.destroy()
    scrollEnergy.level = 0
  }
}
