/**
 * Scroll energy shared between the smooth scroll (writer) and the dot field (reader).
 * `level` is 0..1 (how fast the page is moving), `direction` is -1, 0 or 1.
 * Kept free of imports so the field does not pull GSAP or Lenis in.
 */
export const scrollEnergy = { level: 0, direction: 0 }
