import { gsap } from 'gsap'
import { ScrambleTextPlugin } from 'gsap/ScrambleTextPlugin'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'
import { MOTION } from '@/constants'
import { heroIntro } from './hero'
import { magnets } from './pointer'
import { processSteps } from './process'
import { reveals } from './reveal'
import { keepTriggersFresh, scrollProgress } from './scroll'
import { smoothScroll } from './smooth'
import { scrubText } from './text'
import { velocityEffects } from './velocity'

/**
 * Entry point of the page motion: Lenis smooths the scroll and GSAP animates on top of it.
 * Each animated property has one owner (see AGENTS.md); the dot field only reads the scroll energy.
 * With prefers-reduced-motion nothing runs and the content is simply shown.
 */

gsap.registerPlugin(ScrollTrigger, SplitText, ScrambleTextPlugin)

const root = document.documentElement
const media = gsap.matchMedia()

media.add('(prefers-reduced-motion: no-preference)', () => {
  const stopSmooth = smoothScroll()
  const stopHero = heroIntro()
  reveals()
  scrubText()
  processSteps()
  scrollProgress()
  magnets()
  const stopVelocity = velocityEffects()
  return () => {
    stopHero()
    stopVelocity()
    stopSmooth()
  }
})

// Every from-state is now set inline by GSAP, so the CSS pre-hide can go.
root.classList.remove(MOTION.readyClass)
keepTriggersFresh()
