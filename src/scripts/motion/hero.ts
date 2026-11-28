import { gsap } from 'gsap'
import { SplitText } from 'gsap/SplitText'
import { MOTION, MOTION_HOOK } from '@/constants'
import { splitPieces, splitUnit } from './split'

/** Opening of the page: the title rises word by word, then the rest follows. */
export function heroIntro(): void {
  const title = document.querySelector<HTMLElement>(MOTION_HOOK.heroSplit)
  const followers = gsap.utils.toArray<HTMLElement>(MOTION_HOOK.heroIntro)
  if (!title) return

  SplitText.create(title, {
    type: `${splitUnit()},lines`,
    mask: 'lines',
    autoSplit: true,
    onSplit: (split) =>
      gsap
        .timeline({ defaults: { ease: MOTION.ease } })
        .from(splitPieces(split), { yPercent: 110, duration: MOTION.duration * 1.2, stagger: MOTION.stagger })
        .from(
          followers,
          { autoAlpha: 0, y: MOTION.rise, duration: MOTION.duration, stagger: MOTION.stagger * 2 },
          '-=0.6',
        ),
  })

  const parallax = document.querySelector<HTMLElement>(MOTION_HOOK.parallax)
  if (parallax) {
    gsap.to(parallax, {
      yPercent: MOTION.heroParallax,
      ease: 'none',
      scrollTrigger: { trigger: parallax, start: 'top top', end: 'bottom top', scrub: true },
    })
  }
}
