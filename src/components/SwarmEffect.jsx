import { useEffect, useRef, useCallback } from 'react'

const PARTICLE_COUNT = 140
const LINE_DIST = 110
const HOLD_FRAMES = 200
const ACCENT = { r: 227, g: 43, b: 60 }

class Particle {
  constructor(w, h) {
    this.w = w
    this.h = h
    this.reset()
  }
  reset() {
    this.x = Math.random() * this.w
    this.y = Math.random() * this.h
    const angle = Math.random() * Math.PI * 2
    const speed = Math.random() * 1.2 + 0.4
    this.vx = Math.cos(angle) * speed
    this.vy = Math.sin(angle) * speed
    this.radius = Math.random() * 1.8 + 0.8
    this.life = Math.random() * 0.4 + 0.6
  }
  update(cx, cy) {
    // Swarm toward center with organic wander
    const dx = cx - this.x
    const dy = cy - this.y
    const dist = Math.sqrt(dx * dx + dy * dy)
    if (dist > 180) {
      this.vx += (dx / dist) * 0.025
      this.vy += (dy / dist) * 0.025
    }
    // Add slight noise
    this.vx += (Math.random() - 0.5) * 0.08
    this.vy += (Math.random() - 0.5) * 0.08
    // Speed cap
    const spd = Math.sqrt(this.vx * this.vx + this.vy * this.vy)
    if (spd > 2.2) { this.vx *= 2.2 / spd; this.vy *= 2.2 / spd }
    this.x += this.vx
    this.y += this.vy
    // Wrap edges
    if (this.x < -10) this.x = this.w + 10
    if (this.x > this.w + 10) this.x = -10
    if (this.y < -10) this.y = this.h + 10
    if (this.y > this.h + 10) this.y = -10
  }
  draw(ctx, alpha) {
    const a = alpha * this.life
    ctx.beginPath()
    ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2)
    ctx.fillStyle = `rgba(${ACCENT.r},${ACCENT.g},${ACCENT.b},${a})`
    ctx.fill()
  }
}

export default function SwarmEffect({ active, onDone }) {
  const canvasRef = useRef(null)
  const stateRef = useRef({ rafId: null, particles: [], phase: 'in', alpha: 0, hold: 0 })

  const stop = useCallback(() => {
    if (stateRef.current.rafId) {
      cancelAnimationFrame(stateRef.current.rafId)
      stateRef.current.rafId = null
    }
  }, [])

  useEffect(() => {
    if (!active) { stop(); return }
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    canvas.width = window.innerWidth
    canvas.height = window.innerHeight
    const { width: W, height: H } = canvas
    const cx = W / 2, cy = H / 2

    const state = stateRef.current
    state.particles = Array.from({ length: PARTICLE_COUNT }, () => new Particle(W, H))
    state.phase = 'in'
    state.alpha = 0
    state.hold = 0

    const animate = () => {
      ctx.fillStyle = 'rgba(9,9,9,0.18)'
      ctx.fillRect(0, 0, W, H)

      if (state.phase === 'in') {
        state.alpha = Math.min(state.alpha + 0.022, 1)
        if (state.alpha >= 1) state.phase = 'hold'
      } else if (state.phase === 'hold') {
        state.hold++
        if (state.hold >= HOLD_FRAMES) state.phase = 'out'
      } else {
        state.alpha = Math.max(state.alpha - 0.018, 0)
        if (state.alpha <= 0) {
          canvas.style.opacity = '0'
          stop()
          onDone()
          return
        }
      }

      canvas.style.opacity = String(state.alpha)
      const a = state.alpha

      // Update & draw particles
      state.particles.forEach(p => { p.update(cx, cy); p.draw(ctx, a) })

      // Draw lines between nearby particles
      const pts = state.particles
      for (let i = 0; i < pts.length; i++) {
        for (let j = i + 1; j < pts.length; j++) {
          const dx = pts[i].x - pts[j].x
          const dy = pts[i].y - pts[j].y
          const d2 = dx * dx + dy * dy
          if (d2 < LINE_DIST * LINE_DIST) {
            const lineA = (1 - Math.sqrt(d2) / LINE_DIST) * 0.45 * a
            ctx.beginPath()
            ctx.moveTo(pts[i].x, pts[i].y)
            ctx.lineTo(pts[j].x, pts[j].y)
            ctx.strokeStyle = `rgba(${ACCENT.r},${ACCENT.g},${ACCENT.b},${lineA})`
            ctx.lineWidth = 0.7
            ctx.stroke()
          }
        }
      }

      state.rafId = requestAnimationFrame(animate)
    }

    canvas.style.opacity = '0'
    state.rafId = requestAnimationFrame(animate)
    return stop
  }, [active, onDone, stop])

  if (!active) return null

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 9000,
        pointerEvents: 'none',
      }}
      aria-hidden="true"
    />
  )
}
