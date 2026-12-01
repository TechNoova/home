import { gsap } from 'gsap'
import { SplitText } from 'gsap/SplitText'
import { MOTION, MOTION_HOOK } from '@/constants'
import { titleRotator } from './rotator'
import { splitPieces, splitUnit } from './split'

/**
 * Opening of the page: the title rises word by word, then the rest follows and the sector word starts to cycle.
 * Returns the cleanup that stops that cycle.
 */
export function heroIntro(): () => void {
  const title = document.querySelector<HTMLElement>(MOTION_HOOK.heroSplit)
  const followers = gsap.utils.toArray<HTMLElement>(MOTION_HOOK.heroIntro)
  if (!title) return () => undefined

  // The word's width is pinned before each split, so the line breaks SplitText measures are the final ones.
  const rotator = titleRotator(title)
  rotator.fit()

  SplitText.create(title, {
    type: `${splitUnit()},lines`,
    mask: 'lines',
    autoSplit: true,
    onRevert: rotator.fit,
    onSplit: (split) =>
      gsap
        .timeline({ defaults: { ease: MOTION.ease } })
        .from(splitPieces(split), { yPercent: 110, duration: MOTION.duration * 1.2, stagger: MOTION.stagger })
        .from(
          followers,
          { autoAlpha: 0, y: MOTION.rise, duration: MOTION.duration, stagger: MOTION.stagger * 2 },
          '-=0.6',
        )
        .add(rotator.start),
  })

  const parallax = document.querySelector<HTMLElement>(MOTION_HOOK.parallax)
  if (parallax) {
    gsap.to(parallax, {
      yPercent: MOTION.heroParallax,
      ease: 'none',
      scrollTrigger: { trigger: parallax, start: 'top top', end: 'bottom top', scrub: true },
    })
  }

  return rotator.stop
}
