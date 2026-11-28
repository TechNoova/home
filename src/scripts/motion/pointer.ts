import { gsap } from 'gsap'
import { MOTION, MOTION_HOOK } from '@/constants'

/** Magnetic buttons: they lean towards the mouse. Only with a precise pointer. */
export function magnets(): void {
  if (!window.matchMedia('(pointer: fine)').matches) return

  for (const element of gsap.utils.toArray<HTMLElement>(MOTION_HOOK.magnet)) {
    const toX = gsap.quickTo(element, 'x', { duration: MOTION.magnetDuration, ease: MOTION.ease })
    const toY = gsap.quickTo(element, 'y', { duration: MOTION.magnetDuration, ease: MOTION.ease })

    element.addEventListener('pointermove', (event) => {
      const rect = element.getBoundingClientRect()
      toX((event.clientX - rect.left - rect.width / 2) * MOTION.magnetStrength)
      toY((event.clientY - rect.top - rect.height / 2) * MOTION.magnetStrength)
    })
    element.addEventListener('pointerleave', () => {
      toX(0)
      toY(0)
    })
  }
}
