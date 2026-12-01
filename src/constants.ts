/**
 * Every tunable value and key of the site, in one place.
 * Copy lives in src/data/site.ts and demo seed data in src/demos/seed.ts; this file is only numbers and keys.
 */

export const CONTACT_CONFIG = Object.freeze({
  whatsappNumber: '573137022646',
})

/** Search and sharing data (src/data/seo.ts, src/layouts/Base.astro, src/pages/sitemap.xml.ts). */
export const SEO_CONFIG = Object.freeze({
  siteName: 'TechNoova',
  /** Other ways people write the name: Google uses them to match brand searches to this site. */
  alternateNames: Object.freeze(['Technoova', 'TechNoova Colombia', 'technoova.es']),
  ogImagePath: '/og.png',
  ogImageWidth: 1200,
  ogImageHeight: 630,
  logoPath: '/favicon.svg',
  email: 'contacto@technoova.es',
  priceRange: '$$',
  streetAddress: 'Calle 15B No 2-05, Barrio Puerto Isaacs',
  locality: 'Yumbo',
  region: 'Valle del Cauca',
  countryCode: 'CO',
  areaServed: Object.freeze(['Cali', 'Yumbo', 'Palmira', 'Jamundí', 'Valle del Cauca']),
  sameAs: Object.freeze([
    'https://www.facebook.com/profile.php?id=61597219884865',
    'https://www.instagram.com/technoova.col/',
  ]),
})

/** Free-sample form: where it posts (the service in sitios/formulario) and the lengths that service accepts. */
export const SAMPLE_FORM = Object.freeze({
  endpoint: 'https://pop.technoova.es/api/muestra',
  privacyPath: '/privacidad',
  nameMax: 80,
  businessMax: 80,
  emailMax: 254,
  cityMax: 60,
  sectorMax: 80,
  messageMax: 800,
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
  energySpeed: 2.5,
  energyGlow: 0.18,
  energyLean: 10,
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
  /** Hero title word that cycles through sectors: pause between changes (ms) and one change in seconds. */
  rotateEveryMs: 2600,
  rotateDuration: 0.4,
  /** How far the word travels out and in, in % of its own height (the title line mask clips it). */
  rotateShift: 110,
  rotateExitEase: 'power2.in',
  scrambleChars: 'upperCase',
  scrambleDuration: 0.8,
  refreshDebounceMs: 200,
  /** Lenis smooth scroll. */
  lerp: 0.1,
  wheelMultiplier: 1,
  /** Lenis velocity (px per frame) that counts as full scroll energy. */
  energyMaxVelocity: 40,
  energyDecay: 0.6,
  skewMax: 4,
  skewPerVelocity: 0.12,
  marqueeSeconds: 28,
  marqueeBoost: 0.08,
  processScroll: '+=150%',
  scrubTextFrom: 0.18,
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
  rotator: '[data-rotator]',
  rotatorWord: '[data-rotator-word]',
  skew: '[data-skew]',
  marquee: '[data-marquee]',
  marqueeTrack: '[data-marquee-track]',
  process: '[data-process]',
  processStep: '[data-process-step]',
  processRail: '[data-process-rail]',
  scrubText: '[data-scrub-text]',
})

export const DEMO = Object.freeze({
  storageKey: 'technova-demo',
  stateVersion: 3,
  activityLimit: 40,
  reorderMultiplier: 3,
  taxRate: 0.19,
  /** Formatting locale until the page language is installed (src/demos/text/runtime.ts). */
  intlFallback: 'es-CO',
  currency: 'COP',
  hashPrefix: '#demo-',
  typingMs: 450,
  chartDays: 7,
  chartWidth: 420,
  chartHeight: 160,
  chartLabelHeight: 18,
  defaultCostRatio: 0.5,
})
