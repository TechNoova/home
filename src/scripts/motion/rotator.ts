import { gsap } from 'gsap'
import { MOTION, MOTION_HOOK } from '@/constants'

/** Controls of the rotating sector word in the hero title. */
export interface TitleRotator {
  /** Pins the word's width to the widest one. Call on the unsplit title, again after every re-split. */
  fit: () => void
  /** Starts the loop. Safe to call more than once. */
  start: () => void
  stop: () => void
}

function readWords(rotator: HTMLElement): string[] {
  try {
    const words: unknown = JSON.parse(rotator.dataset['words'] ?? '[]')
    return Array.isArray(words) ? words.filter((word): word is string => typeof word === 'string') : []
  } catch (error) {
    console.error('Hero rotator: data-words is not valid JSON', error)
    return []
  }
}

/** The one element that holds the visible word. SplitText may have rebuilt the rotator, so look it up every time. */
function wordHolder(rotator: HTMLElement): HTMLElement {
  const existing = rotator.querySelector<HTMLElement>(MOTION_HOOK.rotatorWord)
  if (existing) return existing
  const holder = document.createElement('span')
  holder.dataset['rotatorWord'] = ''
  holder.style.display = 'inline-block'
  holder.textContent = rotator.textContent
  rotator.replaceChildren(holder)
  return holder
}

/**
 * Cycles the sector word of the hero title: the current word leaves upwards, the next enters from below.
 * Only the original word is in the HTML, the others come from data-words, so search engines and screen
 * readers see the full original phrase and nothing else.
 */
export function titleRotator(title: HTMLElement): TitleRotator {
  let sequence: string[] = []
  let running = false
  let timer = 0

  const currentRotator = (): HTMLElement | null => title.querySelector<HTMLElement>(MOTION_HOOK.rotator)

  const fit = (): void => {
    const rotator = currentRotator()
    if (!rotator) return
    const home = rotator.textContent ?? ''
    sequence = [home, ...readWords(rotator)]
    rotator.style.width = ''
    const widest = Math.max(...sequence.map((word) => {
      rotator.textContent = word
      return rotator.getBoundingClientRect().width
    }))
    rotator.textContent = home
    // In em so the width follows the fluid font size without measuring again on resize.
    rotator.style.width = `${widest / parseFloat(getComputedStyle(rotator).fontSize)}em`
  }

  const change = (): void => {
    const rotator = currentRotator()
    if (!rotator || sequence.length < 2) return
    // The shown word is the source of truth: after a re-split the title is back on its original word.
    const holder = wordHolder(rotator)
    const next = sequence[(sequence.indexOf(holder.textContent ?? '') + 1) % sequence.length] ?? ''
    const half = MOTION.rotateDuration / 2
    gsap
      .timeline()
      .to(holder, { yPercent: -MOTION.rotateShift, autoAlpha: 0, duration: half, ease: MOTION.rotateExitEase })
      .add(() => {
        holder.textContent = next
      })
      .fromTo(
        holder,
        { yPercent: MOTION.rotateShift, autoAlpha: 0 },
        { yPercent: 0, autoAlpha: 1, duration: half, ease: MOTION.ease },
      )
  }

  const schedule = (): void => {
    timer = window.setTimeout(() => {
      change()
      schedule()
    }, MOTION.rotateEveryMs)
  }

  const pause = (): void => {
    window.clearTimeout(timer)
    timer = 0
  }

  // A hidden tab pauses the loop so words do not pile up behind it.
  const onVisibility = (): void => {
    if (document.hidden) return pause()
    if (!timer) schedule()
  }

  return {
    fit,
    start: () => {
      if (running) return
      running = true
      document.addEventListener('visibilitychange', onVisibility)
      if (!document.hidden) schedule()
    },
    stop: () => {
      running = false
      pause()
      document.removeEventListener('visibilitychange', onVisibility)
    },
  }
}
