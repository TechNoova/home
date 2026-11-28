/**
 * Dot field: the living background of the page.
 *
 * Three layers of motion, all on the same grid of dots:
 *  - breathing: a slow wave that never stops;
 *  - pulses: ripples that start on their own every few seconds, like a heartbeat;
 *  - the pointer: dots gather around the mouse, and a click or tap sends a ripple.
 *
 * Every canvas pauses when it leaves the screen or the tab is hidden,
 * and stays still with prefers-reduced-motion.
 * Where the dots show is decided in CSS with mask-image, not here.
 */

import { FIELD } from '@/constants'
import { scrollEnergy } from './motion/energy'

interface Pulse {
  x: number
  y: number
  born: number
  strength: number
}

export function mountField(canvas: HTMLCanvasElement): () => void {
  const context = canvas.getContext('2d')
  if (!context) return () => {}
  const ctx = context

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
  const color = getComputedStyle(canvas).color || '#1d4ed8'
  const intensity = Number(canvas.dataset.intensity ?? '1') || 1
  const host = canvas.parentElement ?? canvas

  const pointer = { x: 0, y: 0, active: false }
  const pulses: Pulse[] = []
  let width = 0
  let height = 0
  let frame = 0
  let visible = false
  let clock = 0 // seconds of animation actually played
  let lastTime = 0
  let nextPulse = FIELD.firstPulseAt

  function resize() {
    const rect = canvas.getBoundingClientRect()
    const dpr = Math.min(window.devicePixelRatio || 1, FIELD.dprCap)
    width = rect.width
    height = rect.height
    canvas.width = Math.round(width * dpr)
    canvas.height = Math.round(height * dpr)
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    if (reducedMotion.matches) draw()
  }

  function addPulse(x: number, y: number, strength: number) {
    pulses.push({ x, y, born: clock, strength })
    if (pulses.length > FIELD.maxPulses) pulses.shift()
  }

  function scheduleAutoPulse() {
    nextPulse = clock + FIELD.pulseEveryMin + Math.random() * (FIELD.pulseEveryMax - FIELD.pulseEveryMin)
    addPulse(width * (0.15 + Math.random() * 0.7), height * (0.15 + Math.random() * 0.7), FIELD.autoPulseStrength)
  }

  function draw() {
    ctx.clearRect(0, 0, width, height)
    ctx.fillStyle = color
    const still = reducedMotion.matches
    const t = clock
    // Scrolling makes the field brighter and leans the dots the way the page moves.
    const energy = still ? 0 : scrollEnergy.level
    const lean = energy * scrollEnergy.direction * FIELD.energyLean
    const cols = Math.ceil(width / FIELD.spacing) + 1
    const rows = Math.ceil(height / FIELD.spacing) + 1

    for (let i = pulses.length - 1; i >= 0; i--) {
      if (t - (pulses[i]?.born ?? 0) > FIELD.pulseLife) pulses.splice(i, 1)
    }

    for (let row = 0; row < rows; row++) {
      for (let col = 0; col < cols; col++) {
        let x = col * FIELD.spacing
        let y = row * FIELD.spacing

        const wave = still ? 0.5 : 0.5 + 0.5 * Math.sin(col * 0.35 + row * 0.22 - t * 0.9)
        let radius = FIELD.baseRadius + wave * 0.6
        let alpha = FIELD.baseAlpha + wave * 0.16 + energy * FIELD.energyGlow
        y -= lean * wave

        for (const pulse of pulses) {
          const age = t - pulse.born
          const front = age * FIELD.pulseSpeed
          const dx = x - pulse.x
          const dy = y - pulse.y
          const dist = Math.hypot(dx, dy)
          const band = 1 - Math.abs(dist - front) / FIELD.pulseWidth
          if (band <= 0) continue
          const fade = 1 - age / FIELD.pulseLife
          const k = band * band * fade * pulse.strength
          radius += k * 1.8
          alpha += k * 0.55
          // The ring pushes dots outward a little, like a wave through water.
          x += (dx / (dist || 1)) * k * FIELD.pulsePush
          y += (dy / (dist || 1)) * k * FIELD.pulsePush
        }

        if (pointer.active) {
          const dx = pointer.x - x
          const dy = pointer.y - y
          const dist = Math.hypot(dx, dy)
          if (dist < FIELD.pointerRadius) {
            const eased = (1 - dist / FIELD.pointerRadius) ** 2
            x += (dx / (dist || 1)) * FIELD.pointerPull * eased
            y += (dy / (dist || 1)) * FIELD.pointerPull * eased
            radius += eased * 1.6
            alpha += eased * 0.7
          }
        }

        ctx.globalAlpha = Math.min(1, alpha * intensity)
        ctx.beginPath()
        ctx.arc(x, y, radius, 0, Math.PI * 2)
        ctx.fill()
      }
    }
    ctx.globalAlpha = 1
  }

  function loop(time: number) {
    // Advance only while playing, so a paused field resumes where it left off.
    const delta = lastTime ? Math.min((time - lastTime) / 1000, FIELD.maxFrameDelta) : 0
    lastTime = time
    clock += delta * (1 + scrollEnergy.level * FIELD.energySpeed)
    if (clock >= nextPulse) scheduleAutoPulse()
    draw()
    frame = requestAnimationFrame(loop)
  }

  function start() {
    if (frame || reducedMotion.matches || !visible || document.hidden) return
    lastTime = 0
    frame = requestAnimationFrame(loop)
  }

  function stop() {
    cancelAnimationFrame(frame)
    frame = 0
  }

  function localPoint(event: PointerEvent) {
    const rect = canvas.getBoundingClientRect()
    return { x: event.clientX - rect.left, y: event.clientY - rect.top }
  }

  function onPointerMove(event: PointerEvent) {
    const point = localPoint(event)
    pointer.x = point.x
    pointer.y = point.y
    pointer.active = event.pointerType === 'mouse'
  }

  function onPointerLeave() {
    pointer.active = false
  }

  function onPointerDown(event: PointerEvent) {
    if (reducedMotion.matches) return
    const point = localPoint(event)
    addPulse(point.x, point.y, 1)
  }

  function onVisibility() {
    if (document.hidden) stop()
    else start()
  }

  function onMotionChange() {
    stop()
    resize()
    start()
  }

  const observer = new IntersectionObserver(([entry]) => {
    visible = entry?.isIntersecting ?? false
    if (visible) start()
    else stop()
  })
  const resizeObserver = new ResizeObserver(resize)

  observer.observe(canvas)
  resizeObserver.observe(canvas)
  host.addEventListener('pointermove', onPointerMove, { passive: true })
  host.addEventListener('pointerleave', onPointerLeave)
  host.addEventListener('pointerdown', onPointerDown, { passive: true })
  document.addEventListener('visibilitychange', onVisibility)
  reducedMotion.addEventListener('change', onMotionChange)

  resize()

  return () => {
    stop()
    observer.disconnect()
    resizeObserver.disconnect()
    host.removeEventListener('pointermove', onPointerMove)
    host.removeEventListener('pointerleave', onPointerLeave)
    host.removeEventListener('pointerdown', onPointerDown)
    document.removeEventListener('visibilitychange', onVisibility)
    reducedMotion.removeEventListener('change', onMotionChange)
  }
}

/** Mounts every `[data-field]` canvas on the page. */
export function mountAllFields(): void {
  document.querySelectorAll<HTMLCanvasElement>('canvas[data-field]').forEach(mountField)
}
