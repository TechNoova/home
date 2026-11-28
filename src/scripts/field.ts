/**
 * Hero dot field: the single moving element of the page.
 * A grid of dots breathes slowly and gathers around the pointer.
 * Pauses off-screen or in a hidden tab, and stays still with reduced motion.
 */

const SPACING = 28
const BASE_RADIUS = 1.1
const POINTER_RADIUS = 170
const PULL = 14
const DPR_CAP = 2

interface Pointer {
  x: number
  y: number
  active: boolean
}

export function mountField(canvas: HTMLCanvasElement): () => void {
  const context = canvas.getContext('2d')
  if (!context) return () => {}
  const ctx = context

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
  const color = getComputedStyle(canvas).color || '#1d4ed8'
  const pointer: Pointer = { x: 0, y: 0, active: false }
  let width = 0
  let height = 0
  let frame = 0
  let visible = true

  function resize() {
    const rect = canvas.getBoundingClientRect()
    const dpr = Math.min(window.devicePixelRatio || 1, DPR_CAP)
    width = rect.width
    height = rect.height
    canvas.width = Math.round(width * dpr)
    canvas.height = Math.round(height * dpr)
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    if (reducedMotion.matches) draw(0)
  }

  function draw(time: number) {
    ctx.clearRect(0, 0, width, height)
    ctx.fillStyle = color
    const t = time / 1000
    const cols = Math.ceil(width / SPACING) + 1
    const rows = Math.ceil(height / SPACING) + 1

    for (let row = 0; row < rows; row++) {
      for (let col = 0; col < cols; col++) {
        let x = col * SPACING
        let y = row * SPACING
        // Fade towards the left so the text stays readable.
        const fade = Math.min(1, Math.max(0, (x / width - 0.25) * 1.6))
        if (fade <= 0) continue

        const wave = reducedMotion.matches ? 0.5 : 0.5 + 0.5 * Math.sin(col * 0.35 + row * 0.22 - t * 0.9)
        let radius = BASE_RADIUS + wave * 0.6
        let alpha = (0.12 + wave * 0.18) * fade

        if (pointer.active) {
          const dx = pointer.x - x
          const dy = pointer.y - y
          const dist = Math.hypot(dx, dy)
          if (dist < POINTER_RADIUS) {
            const force = 1 - dist / POINTER_RADIUS
            const eased = force * force
            x += (dx / (dist || 1)) * PULL * eased
            y += (dy / (dist || 1)) * PULL * eased
            radius += eased * 1.6
            alpha = Math.min(1, alpha + eased * 0.7)
          }
        }

        ctx.globalAlpha = alpha
        ctx.beginPath()
        ctx.arc(x, y, radius, 0, Math.PI * 2)
        ctx.fill()
      }
    }
    ctx.globalAlpha = 1
  }

  function loop(time: number) {
    draw(time)
    frame = requestAnimationFrame(loop)
  }

  function start() {
    if (frame || reducedMotion.matches || !visible || document.hidden) return
    frame = requestAnimationFrame(loop)
  }

  function stop() {
    cancelAnimationFrame(frame)
    frame = 0
  }

  function onPointerMove(event: PointerEvent) {
    const rect = canvas.getBoundingClientRect()
    pointer.x = event.clientX - rect.left
    pointer.y = event.clientY - rect.top
    pointer.active = event.pointerType === 'mouse'
  }

  function onPointerLeave() {
    pointer.active = false
  }

  function onVisibility() {
    if (document.hidden) stop()
    else start()
  }

  const observer = new IntersectionObserver(([entry]) => {
    visible = entry?.isIntersecting ?? false
    if (visible) start()
    else stop()
  })
  const resizeObserver = new ResizeObserver(resize)
  const host = canvas.parentElement ?? canvas

  observer.observe(canvas)
  resizeObserver.observe(canvas)
  host.addEventListener('pointermove', onPointerMove)
  host.addEventListener('pointerleave', onPointerLeave)
  document.addEventListener('visibilitychange', onVisibility)
  reducedMotion.addEventListener('change', () => {
    stop()
    resize()
    start()
  })

  resize()
  start()

  return () => {
    stop()
    observer.disconnect()
    resizeObserver.disconnect()
    host.removeEventListener('pointermove', onPointerMove)
    host.removeEventListener('pointerleave', onPointerLeave)
    document.removeEventListener('visibilitychange', onVisibility)
  }
}
