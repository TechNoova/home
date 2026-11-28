import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'
import { MOTION, MOTION_HOOK } from '@/constants'
import { splitPieces, splitUnit } from './split'

/**
 * Scroll reveals. All of them reverse when you scroll back up past them and play again
 * on the way down, so nothing can stay hidden (no `once`).
 */

const toggle = { start: MOTION.revealStart, toggleActions: 'play none none reverse' } as const

export function reveals(): void {
  splitTitles()
  scrambleLabels()
  singleReveals()
  groupReveals()
  lines()
  demoLift()
}

function splitTitles(): void {
  for (const title of gsap.utils.toArray<HTMLElement>(`${MOTION_HOOK.split}:not(${MOTION_HOOK.heroSplit})`)) {
    SplitText.create(title, {
      type: `${splitUnit()},lines`,
      mask: 'lines',
      autoSplit: true,
      onSplit: (split) =>
        gsap.from(splitPieces(split), {
          yPercent: 110,
          duration: MOTION.duration,
          ease: MOTION.ease,
          stagger: MOTION.stagger,
          scrollTrigger: { trigger: title, ...toggle },
        }),
    })
  }
}

function scrambleLabels(): void {
  for (const label of gsap.utils.toArray<HTMLElement>(MOTION_HOOK.scramble)) {
    const text = label.textContent ?? ''
    ScrollTrigger.create({
      trigger: label,
      start: MOTION.revealStart,
      onEnter: () =>
        gsap.to(label, {
          duration: MOTION.scrambleDuration,
          scrambleText: { text, chars: MOTION.scrambleChars, speed: 0.6 },
        }),
    })
  }
}

function singleReveals(): void {
  for (const element of gsap.utils.toArray<HTMLElement>(MOTION_HOOK.reveal)) {
    gsap.from(element, {
      autoAlpha: 0,
      y: MOTION.rise,
      duration: MOTION.duration,
      ease: MOTION.ease,
      scrollTrigger: { trigger: element, ...toggle },
    })
  }
}

function groupReveals(): void {
  for (const group of gsap.utils.toArray<HTMLElement>(MOTION_HOOK.group)) {
    gsap.from(group.children, {
      autoAlpha: 0,
      y: MOTION.rise,
      duration: MOTION.duration,
      ease: MOTION.ease,
      stagger: MOTION.stagger * 2,
      scrollTrigger: { trigger: group, ...toggle },
    })
  }
}

function lines(): void {
  for (const line of gsap.utils.toArray<HTMLElement>(MOTION_HOOK.line)) {
    gsap.from(line, {
      scaleX: 0,
      transformOrigin: 'left center',
      duration: MOTION.duration * 1.4,
      ease: MOTION.ease,
      scrollTrigger: { trigger: line, ...toggle },
    })
  }
}

/** The demo window rises and settles as it comes into view, tied to the scroll. */
function demoLift(): void {
  const frame = document.querySelector<HTMLElement>(MOTION_HOOK.lift)
  if (!frame) return
  gsap.from(frame, {
    scale: MOTION.demoLiftScale,
    y: MOTION.demoLiftY,
    ease: 'none',
    scrollTrigger: { trigger: frame, start: 'top bottom', end: 'top 35%', scrub: MOTION.scrub },
  })
}
