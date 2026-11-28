import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { MOTION, MOTION_HOOK } from '@/constants'

/** Thin bar under the header that fills as you read the page. */
export function scrollProgress(): void {
  const bar = document.querySelector<HTMLElement>(MOTION_HOOK.progress)
  if (!bar) return
  gsap.fromTo(
    bar,
    { scaleX: 0 },
    {
      scaleX: 1,
      ease: 'none',
      scrollTrigger: { trigger: document.body, start: 'top top', end: 'bottom bottom', scrub: true },
    },
  )
}

/**
 * Trigger positions depend on layout. Fonts arriving or the demo island hydrating
 * change the page height, so recalculate once things settle.
 */
export function keepTriggersFresh(): void {
  let timer = 0
  const refresh = () => {
    window.clearTimeout(timer)
    timer = window.setTimeout(() => ScrollTrigger.refresh(), MOTION.refreshDebounceMs)
  }
  void document.fonts.ready.then(refresh)
  new ResizeObserver(refresh).observe(document.body)
}
