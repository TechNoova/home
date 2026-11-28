import { gsap } from 'gsap'
import { MOTION, MOTION_HOOK } from '@/constants'

/**
 * The process section. On wide screens it pins while you scroll: a rail fills and each
 * step lights up in turn. On narrow screens the steps simply rise in.
 * This module is the only owner of the steps and the rail.
 */
export function processSteps(): void {
  const section = document.querySelector<HTMLElement>(MOTION_HOOK.process)
  if (!section) return
  const steps = gsap.utils.toArray<HTMLElement>(MOTION_HOOK.processStep, section)
  const rail = section.querySelector<HTMLElement>(MOTION_HOOK.processRail)

  gsap.matchMedia().add(
    { wide: '(min-width: 961px)', narrow: '(max-width: 960px)' },
    (context) => {
      if (context.conditions?.['narrow']) {
        gsap.from(steps, {
          autoAlpha: 0,
          y: MOTION.rise,
          stagger: MOTION.stagger * 2,
          duration: MOTION.duration,
          ease: MOTION.ease,
          scrollTrigger: { trigger: section, start: MOTION.revealStart, toggleActions: 'play none none reverse' },
        })
        return
      }

      const timeline = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: { trigger: section, start: 'top top', end: MOTION.processScroll, pin: true, scrub: MOTION.scrub },
      })
      if (rail) timeline.fromTo(rail, { scaleX: 0 }, { scaleX: 1, duration: steps.length }, 0)
      steps.forEach((step, index) => {
        timeline.fromTo(step, { autoAlpha: 0.25, y: MOTION.rise }, { autoAlpha: 1, y: 0, duration: 0.6 }, index)
      })
    },
  )
}
