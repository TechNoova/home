import type { SplitText } from 'gsap/SplitText'

/**
 * Chinese has no spaces between words, so a "word" split would turn a whole sentence into
 * one unbreakable block. In CJK pages titles are split and animated per character instead.
 */
const isCjk = (): boolean => /^(zh|ja|ko)/.test(document.documentElement.lang)

export const splitUnit = (): 'chars' | 'words' => (isCjk() ? 'chars' : 'words')

export const splitPieces = (split: SplitText): Element[] => (isCjk() ? split.chars : split.words)
