import { gsap } from 'gsap'
import { MOTION, MOTION_HOOK } from '@/constants'
import { scrollEnergy } from './energy'

/**
 * Effects that follow how fast you scroll: blocks lean with the speed and the
 * marquee band speeds up and turns around with the scroll direction.
 */
export function velocityEffects(): () => void {
  const skews = gsap.utils.toArray<HTMLElement>(MOTION_HOOK.skew).map((element) =>
    gsap.quickTo(element, 'skewY', { duration: MOTION.energyDecay, ease: 'power3.out' }),
  )
  const marquee = marqueeLoop()

  const tick = () => {
    const signed = scrollEnergy.level * scrollEnergy.direction
    const skew = gsap.utils.clamp(-MOTION.skewMax, MOTION.skewMax, signed * MOTION.skewMax)
    for (const toSkew of skews) toSkew(skew)
    if (marquee) {
      const speed = 1 + scrollEnergy.level / MOTION.marqueeBoost
      marquee.timeScale(speed * (scrollEnergy.direction < 0 ? -1 : 1))
    }
  }
  gsap.ticker.add(tick)
  return () => gsap.ticker.remove(tick)
}

/** Infinite band: the track holds the content twice and slides by half its width. */
function marqueeLoop(): gsap.core.Tween | null {
  const track = document.querySelector<HTMLElement>(MOTION_HOOK.marqueeTrack)
  if (!track) return null
  const loop = gsap.to(track, { xPercent: -50, ease: 'none', duration: MOTION.marqueeSeconds, repeat: -1 })
  // Start deep into the loop so scrolling up (negative time scale) never reaches its start.
  loop.totalTime(MOTION.marqueeSeconds * 1000)
  return loop
}
