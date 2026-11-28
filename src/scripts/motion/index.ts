import { gsap } from 'gsap'
import { ScrambleTextPlugin } from 'gsap/ScrambleTextPlugin'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'
import { MOTION } from '@/constants'
import { heroIntro } from './hero'
import { magnets } from './pointer'
import { reveals } from './reveal'
import { scrollProgress, keepTriggersFresh } from './scroll'

/**
 * Entry point of the page motion. GSAP owns every animated property listed here;
 * the dot field (src/scripts/field.ts) owns only its canvas.
 * With prefers-reduced-motion nothing runs and the content is simply shown.
 */

gsap.registerPlugin(ScrollTrigger, SplitText, ScrambleTextPlugin)

const root = document.documentElement
const media = gsap.matchMedia()

media.add('(prefers-reduced-motion: no-preference)', () => {
  heroIntro()
  reveals()
  scrollProgress()
  magnets()
})

// Every from-state is now set inline by GSAP, so the CSS pre-hide can go.
root.classList.remove(MOTION.readyClass)
keepTriggersFresh()
