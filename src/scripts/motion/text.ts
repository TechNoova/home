import { gsap } from 'gsap'
import { SplitText } from 'gsap/SplitText'
import { MOTION, MOTION_HOOK } from '@/constants'
import { splitPieces, splitUnit } from './split'

/** Paragraphs that "light up" word by word as you scroll through them. */
export function scrubText(): void {
  for (const paragraph of gsap.utils.toArray<HTMLElement>(MOTION_HOOK.scrubText)) {
    SplitText.create(paragraph, {
      type: splitUnit(),
      autoSplit: true,
      onSplit: (split) =>
        gsap.fromTo(
          splitPieces(split),
          { opacity: MOTION.scrubTextFrom },
          {
            opacity: 1,
            stagger: 0.1,
            ease: 'none',
            scrollTrigger: { trigger: paragraph, start: 'top 85%', end: 'bottom 55%', scrub: true },
          },
        ),
    })
  }
}
