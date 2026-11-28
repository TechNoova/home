/**
 * Every tunable value and key of the site, in one place.
 * Copy lives in src/data/site.ts and demo seed data in src/demos/seed.ts; this file is only numbers and keys.
 */

export const CONTACT_CONFIG = Object.freeze({
  whatsappNumber: '573137022646',
})

/** Living dot background (src/scripts/field.ts). Distances in CSS px, times in seconds. */
export const FIELD = Object.freeze({
  spacing: 28,
  baseRadius: 1.1,
  baseAlpha: 0.16,
  pointerRadius: 170,
  pointerPull: 14,
  dprCap: 2,
  maxFrameDelta: 0.1,
  firstPulseAt: 0.6,
  pulseSpeed: 260,
  pulseWidth: 80,
  pulseLife: 2.6,
  pulseEveryMin: 2.2,
  pulseEveryMax: 4,
  pulsePush: 5,
  autoPulseStrength: 0.8,
  maxPulses: 5,
})

/** Scroll and pointer motion with GSAP (src/scripts/motion/). Times in seconds. */
export const MOTION = Object.freeze({
  readyClass: 'motion',
  /** If motion never starts, content is shown anyway after this long (ms). */
  failSafeMs: 2500,
  ease: 'power3.out',
  duration: 0.9,
  stagger: 0.06,
  rise: 28,
  revealStart: 'top 85%',
  scrub: 0.6,
  magnetStrength: 0.25,
  magnetDuration: 0.5,
  demoLiftScale: 0.94,
  demoLiftY: 60,
  heroParallax: -18,
  scrambleChars: 'upperCase',
  scrambleDuration: 0.8,
  refreshDebounceMs: 200,
})

/** DOM hooks the motion scripts look for. Markup sets these data attributes. */
export const MOTION_HOOK = Object.freeze({
  split: '[data-split]',
  heroSplit: '[data-split="hero"]',
  scramble: '[data-scramble]',
  reveal: '[data-reveal]',
  group: '[data-reveal-group]',
  line: '[data-line]',
  lift: '[data-lift]',
  magnet: '[data-magnet]',
  parallax: '[data-parallax]',
  progress: '[data-progress]',
  heroIntro: '[data-hero-intro]',
})

export const DEMO = Object.freeze({
  storageKey: 'technova-demo',
  stateVersion: 2,
  activityLimit: 40,
  reorderMultiplier: 3,
  taxRate: 0.19,
  locale: 'es-CO',
  currency: 'COP',
  storeName: 'Café Altura (demo)',
  hashPrefix: '#demo-',
  typingMs: 450,
  chartDays: 7,
  chartWidth: 420,
  chartHeight: 160,
  chartLabelHeight: 18,
  defaultCostRatio: 0.5,
})
