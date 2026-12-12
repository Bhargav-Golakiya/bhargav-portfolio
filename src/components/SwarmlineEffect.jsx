import { useState, useEffect, useRef, useCallback } from 'react'

// Web Audio API Synthesizer (crisp, zero external audio dependencies)
class SwarmAudio {
  constructor() {
    this.ctx = null
    this.muted = false
    this.lastClick = 0
  }

  init() {
    if (this.ctx) return
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext
      if (AudioCtx) this.ctx = new AudioCtx()
    } catch {}
  }

  playClick() {
    if (this.muted || !this.ctx) return
    const nowMs = Date.now()
    if (nowMs - this.lastClick < 35) return // throttle to prevent audio clipping
    this.lastClick = nowMs

    if (this.ctx.state === 'suspended') this.ctx.resume()
    try {
      const osc = this.ctx.createOscillator()
      const gain = this.ctx.createGain()
      const now = this.ctx.currentTime

      osc.type = 'triangle'
      osc.frequency.setValueAtTime(340 + Math.random() * 60, now)
      osc.frequency.exponentialRampToValueAtTime(90, now + 0.035)

      gain.gain.setValueAtTime(0.04, now)
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.035)

      osc.connect(gain)
      gain.connect(this.ctx.destination)

      osc.start(now)
      osc.stop(now + 0.04)
    } catch {}
  }

  playSnap() {
    if (this.muted || !this.ctx) return
    if (this.ctx.state === 'suspended') this.ctx.resume()
    try {
      const osc = this.ctx.createOscillator()
      const gain = this.ctx.createGain()
      const now = this.ctx.currentTime

      osc.type = 'sine'
      osc.frequency.setValueAtTime(620, now)
      osc.frequency.exponentialRampToValueAtTime(980, now + 0.06)

      gain.gain.setValueAtTime(0.06, now)
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.07)

      osc.connect(gain)
      gain.connect(this.ctx.destination)

      osc.start(now)
      osc.stop(now + 0.08)
    } catch {}
  }
}

const audio = new SwarmAudio()

export default function SwarmlineEffect({ active, onDone }) {
  const [speed, setSpeed] = useState(1)
  const [isMuted, setIsMuted] = useState(false)
  const [autoTour, setAutoTour] = useState(true)
  const [hideControls, setHideControls] = useState(false)
  const [progress, setProgress] = useState(0)

  const canvasRef = useRef(null)
  const animFrameRef = useRef(null)
  const lastTimeRef = useRef(performance.now())

  // Simulation State
  const simRef = useRef({
    elapsed: 0,
    duration: 18, // 18 seconds total cinematic build tour
    isFinished: false,
    scrollTarget: 0,
    currentScroll: 0,
  })

  const finishSimulation = useCallback(() => {
    if (simRef.current.isFinished) return
    simRef.current.isFinished = true
    if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current)
    window.scrollTo({ top: 0, behavior: 'smooth' })
    onDone()
  }, [onDone])

  // Keyboard Shortcuts
  useEffect(() => {
    if (!active) return

    const onKey = (e) => {
      if (e.key === 'Escape' || e.key === 'f' || e.key === 'F') {
        finishSimulation()
      } else if (e.key === 'm' || e.key === 'M') {
        setIsMuted((m) => {
          audio.muted = !m
          return !m
        })
      } else if (e.key === 't' || e.key === 'T') {
        setAutoTour((t) => !t)
      } else if (e.key === 'h' || e.key === 'H') {
        setHideControls((h) => !h)
      }
    }

    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [active, finishSimulation])

  // Core Animation Engine
  useEffect(() => {
    if (!active) return

    audio.init()
    simRef.current.elapsed = 0
    simRef.current.isFinished = false
    simRef.current.scrollTarget = 0
    simRef.current.currentScroll = 0
    lastTimeRef.current = performance.now()
    window.scrollTo({ top: 0, behavior: 'instant' })

    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d', { alpha: false })

    let W = window.innerWidth
    let H = window.innerHeight
    const dpr = Math.min(window.devicePixelRatio || 1, 2)

    canvas.width = W * dpr
    canvas.height = H * dpr
    canvas.style.width = W + 'px'
    canvas.style.height = H + 'px'
    ctx.scale(dpr, dpr)

    const onResize = () => {
      W = window.innerWidth
      H = window.innerHeight
      canvas.width = W * dpr
      canvas.height = H * dpr
      canvas.style.width = W + 'px'
      canvas.style.height = H + 'px'
      ctx.scale(dpr, dpr)
    }
    window.addEventListener('resize', onResize)

    // Center grid boundaries
    const gridLeft = Math.max(24, (W - 1200) / 2)
    const gridRight = Math.min(W - 24, (W + 1200) / 2)
    const gridWidth = gridRight - gridLeft
    const gridCenter = W / 2

    // 5 Multiplayer Cursors with dynamic physics & task waypoints
    const cursors = [
      {
        id: 'bhargav',
        name: 'Bhargav (Lead)',
        color: '#e32b3c',
        x: W * 0.2,
        y: 120,
        vx: 0,
        vy: 0,
        targetX: W * 0.2,
        targetY: 120,
        dragStart: null,
        dragCurrent: null,
        typing: null,
        scale: 1,
      },
      {
        id: 'ui',
        name: 'UI Architect',
        color: '#06b6d4',
        x: W * 0.75,
        y: 80,
        vx: 0,
        vy: 0,
        targetX: W * 0.75,
        targetY: 80,
        dragStart: null,
        dragCurrent: null,
        typing: null,
        scale: 1,
      },
      {
        id: 'sec',
        name: 'Security Core',
        color: '#10b981',
        x: W * 0.3,
        y: 350,
        vx: 0,
        vy: 0,
        targetX: W * 0.3,
        targetY: 350,
        dragStart: null,
        dragCurrent: null,
        typing: null,
        scale: 1,
      },
      {
        id: 'ai',
        name: 'AI Specialist',
        color: '#a855f7',
        x: W * 0.6,
        y: 280,
        vx: 0,
        vy: 0,
        targetX: W * 0.6,
        targetY: 280,
        dragStart: null,
        dragCurrent: null,
        typing: null,
        scale: 1,
      },
      {
        id: 'sys',
        name: 'Systems Spec',
        color: '#f59e0b',
        x: W * 0.85,
        y: 420,
        vx: 0,
        vy: 0,
        targetX: W * 0.85,
        targetY: 420,
        dragStart: null,
        dragCurrent: null,
        typing: null,
        scale: 1,
      },
    ]

    // Architectural Elements generated during the live build
    const builtBoxes = []
    const builtTexts = []
    const builtGuides = [
      { type: 'v', pos: gridCenter, label: 'Center 50%' },
      { type: 'v', pos: gridLeft, label: 'Layout Grid Left' },
      { type: 'v', pos: gridRight, label: 'Layout Grid Right' },
    ]

    // Sound cooldowns
    let lastSnapTime = 0
    let lastKeyTime = 0

    // Master Timeline Events (seconds based)
    const timeline = [
      // 0.5s: Lead draws Header frame
      {
        time: 0.5,
        run: () => {
          cursors[0].targetX = gridLeft
          cursors[0].targetY = 28
          cursors[0].dragStart = { x: gridLeft, y: 20 }
        },
      },
      // 1.2s: Lead finishes dragging header frame
      {
        time: 1.2,
        run: () => {
          cursors[0].targetX = gridRight
          cursors[0].targetY = 80
          cursors[0].dragStart = null
          builtBoxes.push({
            x: gridLeft,
            y: 20,
            w: gridWidth,
            h: 60,
            color: '#38bdf8',
            label: 'Header Container [1200 × 60]',
            handles: true,
          })
          builtTexts.push({
            x: gridLeft + 24,
            y: 56,
            text: 'BG.',
            font: '900 24px Anton, sans-serif',
            color: '#f2efeb',
          })
          audio.playSnap()
        },
      },
      // 1.8s: UI Architect aligns Status Badge
      {
        time: 1.8,
        run: () => {
          cursors[1].targetX = gridLeft + 20
          cursors[1].targetY = 160
          cursors[1].dragStart = { x: gridLeft + 20, y: 155 }
        },
      },
      // 2.4s: Status Badge stamped
      {
        time: 2.4,
        run: () => {
          cursors[1].targetX = gridLeft + 240
          cursors[1].targetY = 190
          cursors[1].dragStart = null
          builtBoxes.push({
            x: gridLeft + 20,
            y: 155,
            w: 220,
            h: 34,
            color: '#e32b3c',
            label: 'Status Pill',
            handles: false,
          })
          builtTexts.push({
            x: gridLeft + 38,
            y: 177,
            text: '●  OPEN FOR COLLABORATIONS',
            font: '700 11px Manrope, sans-serif',
            color: '#e32b3c',
          })
          audio.playSnap()
        },
      },
      // 3.0s: Bhargav draws massive Hero Display Title Box
      {
        time: 3.0,
        run: () => {
          cursors[0].targetX = gridLeft + 20
          cursors[0].targetY = 220
          cursors[0].dragStart = { x: gridLeft + 20, y: 220 }
        },
      },
      // 3.8s: Hero Box snaps, typing begins
      {
        time: 3.8,
        run: () => {
          cursors[0].targetX = gridLeft + Math.min(gridWidth, 900)
          cursors[0].targetY = 360
          cursors[0].dragStart = null
          builtBoxes.push({
            x: gridLeft + 20,
            y: 220,
            w: Math.min(gridWidth - 40, 920),
            h: 150,
            color: '#e32b3c',
            label: 'Hero Display [Anton 84px]',
            handles: true,
          })
          audio.playSnap()
          // Start animated typing for title
          cursors[0].typing = {
            full: 'BHARGAV GOLAKIYA',
            current: '',
            x: gridLeft + 28,
            y: 330,
            font: '900 84px Anton, sans-serif',
            color: '#f2efeb',
          }
        },
      },
      // 5.2s: AI Specialist & Security Core add subtitle & mission quote
      {
        time: 5.2,
        run: () => {
          cursors[2].targetX = gridLeft + 24
          cursors[2].targetY = 410
          cursors[3].targetX = gridRight - 360
          cursors[3].targetY = 410
          builtTexts.push({
            x: gridLeft + 28,
            y: 410,
            text: 'Full Stack Developer & Cybersecurity Enthusiast · Bengaluru, India',
            font: '600 14px Manrope, sans-serif',
            color: '#a09c9a',
          })
          builtTexts.push({
            x: gridRight - 360,
            y: 410,
            text: '"I build digital experiences that make an impact."',
            font: 'italic 20px Caveat, cursive',
            color: '#e32b3c',
          })
          audio.playClick()
        },
      },
      // 6.2s: Auto-tour scrolls down to Projects Section
      {
        time: 6.2,
        run: () => {
          if (autoTour) simRef.current.scrollTarget = 580
          builtGuides.push({ type: 'h', pos: 540, label: 'Section: Selected Work' })

          // Systems Spec draws Section Title
          cursors[4].targetX = gridLeft + 20
          cursors[4].targetY = 520
          builtTexts.push({
            x: gridLeft + 20,
            y: 530,
            text: 'SELECTED WORK (7 PROJECTS)',
            font: '900 38px Anton, sans-serif',
            color: '#f2efeb',
          })
          audio.playSnap()
        },
      },
      // 7.2s: UI Architect & Lead build Project Card 1 (Rapid Care Clinical)
      {
        time: 7.2,
        run: () => {
          cursors[1].targetX = gridLeft + 20
          cursors[1].targetY = 570
          cursors[1].dragStart = { x: gridLeft + 20, y: 565 }
        },
      },
      // 8.0s: Project 1 snaps into place
      {
        time: 8.0,
        run: () => {
          cursors[1].targetX = gridRight - 20
          cursors[1].targetY = 645
          cursors[1].dragStart = null
          builtBoxes.push({
            x: gridLeft + 20,
            y: 565,
            w: gridWidth - 40,
            h: 75,
            color: '#10b981',
            label: 'Project 01: Rapid Care Clinical [MERN Doctor Portal]',
            handles: true,
          })
          builtTexts.push({
            x: gridLeft + 45,
            y: 610,
            text: '01  RAPID CARE CLINICAL — Clinic Management Platform & Doctor Portal',
            font: '700 16px Manrope, sans-serif',
            color: '#f2efeb',
          })
          audio.playSnap()
        },
      },
      // 8.8s: Duplicate (Figma Alt+Drag) Project Card 2 & 3
      {
        time: 8.8,
        run: () => {
          cursors[3].targetX = gridLeft + 20
          cursors[3].targetY = 655
          builtBoxes.push({
            x: gridLeft + 20,
            y: 655,
            w: gridWidth - 40,
            h: 75,
            color: '#a855f7',
            label: 'Project 02: AI Deepfake Detection (Alt+Duplicated)',
            handles: false,
          })
          builtTexts.push({
            x: gridLeft + 45,
            y: 700,
            text: '02  AI DEEPFAKE DETECTION — MesoNet & PyTorch Deep Learning Analysis',
            font: '700 16px Manrope, sans-serif',
            color: '#f2efeb',
          })

          cursors[4].targetX = gridLeft + 20
          cursors[4].targetY = 745
          builtBoxes.push({
            x: gridLeft + 20,
            y: 745,
            w: gridWidth - 40,
            h: 75,
            color: '#f59e0b',
            label: 'Project 03: Linux Deadlock Simulator',
            handles: false,
          })
          builtTexts.push({
            x: gridLeft + 45,
            y: 790,
            text: '03  LINUX DEADLOCK SIMULATOR — OS Resource Allocation & Banker Algorithm',
            font: '700 16px Manrope, sans-serif',
            color: '#f2efeb',
          })
          audio.playSnap()
        },
      },
      // 10.5s: Auto-tour scrolls to Skills & Tools
      {
        time: 10.5,
        run: () => {
          if (autoTour) simRef.current.scrollTarget = 950
          builtGuides.push({ type: 'h', pos: 900, label: 'Section: Tech Stack' })

          cursors[0].targetX = gridLeft + 20
          cursors[0].targetY = 890
          builtTexts.push({
            x: gridLeft + 20,
            y: 890,
            text: 'TECHNICAL CAPABILITIES & TOOLS',
            font: '900 38px Anton, sans-serif',
            color: '#f2efeb',
          })
          audio.playSnap()
        },
      },
      // 11.5s: Swarm of Cursors rapidly stamp tech chips
      {
        time: 11.5,
        run: () => {
          const techList = [
            'React.js',
            'Node.js',
            'TypeScript',
            'Python',
            'MongoDB',
            'Docker',
            'Kali Linux',
            'PyTorch',
            'FastAPI',
            'Express.js',
          ]
          techList.forEach((tech, i) => {
            const bx = gridLeft + 20 + (i % 5) * 160
            const by = 930 + Math.floor(i / 5) * 55
            builtBoxes.push({
              x: bx,
              y: by,
              w: 145,
              h: 40,
              color: '#38bdf8',
              label: '',
              handles: false,
            })
            builtTexts.push({
              x: bx + 24,
              y: by + 25,
              text: tech,
              font: '600 12px Manrope, sans-serif',
              color: '#f2efeb',
            })
          })
          audio.playSnap()
        },
      },
      // 13.5s: Auto-tour scrolls to Credentials & Contact
      {
        time: 13.5,
        run: () => {
          if (autoTour) simRef.current.scrollTarget = 1350
          builtGuides.push({ type: 'h', pos: 1300, label: 'Section: Credentials & Contact' })

          builtBoxes.push({
            x: gridLeft + 20,
            y: 1320,
            w: (gridWidth - 60) / 2,
            h: 120,
            color: '#10b981',
            label: 'Kristu Jayanti University — MSc Cyber Security',
            handles: true,
          })
          builtTexts.push({
            x: gridLeft + 40,
            y: 1360,
            text: '🎓 Kristu Jayanti University',
            font: '700 15px Manrope, sans-serif',
            color: '#f2efeb',
          })
          builtTexts.push({
            x: gridLeft + 40,
            y: 1385,
            text: 'MSc Cyber Security — Threat Analysis & System Security',
            font: '500 12px Manrope, sans-serif',
            color: '#a09c9a',
          })

          builtBoxes.push({
            x: gridLeft + 40 + (gridWidth - 60) / 2,
            y: 1320,
            w: (gridWidth - 60) / 2,
            h: 120,
            color: '#e32b3c',
            label: 'Innovex Hackathon 2025 Winner',
            handles: true,
          })
          builtTexts.push({
            x: gridLeft + 60 + (gridWidth - 60) / 2,
            y: 1360,
            text: '🏆 Winner — Innovex Hackathon 2025',
            font: '700 15px Manrope, sans-serif',
            color: '#e32b3c',
          })
          builtTexts.push({
            x: gridLeft + 60 + (gridWidth - 60) / 2,
            y: 1385,
            text: 'Multilingual Chatbot with Speech-to-Text & Text-to-Speech',
            font: '500 12px Manrope, sans-serif',
            color: '#a09c9a',
          })

          audio.playSnap()
        },
      },
      // 15.5s: Cursors meet in center & finalize
      {
        time: 15.5,
        run: () => {
          cursors.forEach((c, idx) => {
            c.targetX = gridCenter + (idx - 2) * 90
            c.targetY = 1480
          })
          builtTexts.push({
            x: gridCenter - 140,
            y: 1540,
            text: 'LET’S BUILD TOGETHER.',
            font: '900 32px Anton, sans-serif',
            color: '#e32b3c',
          })
          audio.playSnap()
        },
      },
      // 17.5s: Auto finish and reveal site
      {
        time: 17.5,
        run: () => {
          finishSimulation()
        },
      },
    ]

    let executedTimelineIndices = new Set()

    // 60FPS High-Precision Animation Loop
    const frame = (now) => {
      if (simRef.current.isFinished) return

      const dt = Math.min((now - lastTimeRef.current) / 1000, 0.1) * speed
      lastTimeRef.current = now
      simRef.current.elapsed += dt

      const elapsed = simRef.current.elapsed
      setProgress(Math.min(1, elapsed / simRef.current.duration))

      // Process Timeline Triggers
      timeline.forEach((item, idx) => {
        if (!executedTimelineIndices.has(idx) && elapsed >= item.time) {
          executedTimelineIndices.add(idx)
          item.run()
        }
      })

      // Smooth Auto-Tour Scroll interpolation
      if (autoTour) {
        simRef.current.currentScroll += (simRef.current.scrollTarget - simRef.current.currentScroll) * 0.05
        window.scrollTo({ top: simRef.current.currentScroll, behavior: 'instant' })
      }
      const scrollY = window.scrollY

      // Clear Canvas with high-performance solid background (no laggy CSS blur filter)
      ctx.fillStyle = '#090909'
      ctx.fillRect(0, 0, W, H)

      // 1. Draw Architectural Dot Grid
      ctx.fillStyle = 'rgba(242, 239, 235, 0.09)'
      const step = 32
      const startY = -(scrollY % step)
      for (let x = 0; x < W; x += step) {
        for (let y = startY; y < H; y += step) {
          ctx.beginPath()
          ctx.arc(x, y, 1.2, 0, Math.PI * 2)
          ctx.fill()
        }
      }

      // 2. Draw Horizontal & Vertical Alignment Guides
      builtGuides.forEach((g) => {
        ctx.strokeStyle = '#e32b3c'
        ctx.lineWidth = 1
        ctx.setLineDash([4, 4])
        if (g.type === 'v') {
          ctx.beginPath()
          ctx.moveTo(g.pos, 0)
          ctx.lineTo(g.pos, H)
          ctx.stroke()
          // Label tag
          ctx.fillStyle = '#e32b3c'
          ctx.font = '600 10px Manrope, sans-serif'
          ctx.fillText(g.label, g.pos + 6, 25)
        } else {
          const sy = g.pos - scrollY
          if (sy >= 0 && sy <= H) {
            ctx.beginPath()
            ctx.moveTo(0, sy)
            ctx.lineTo(W, sy)
            ctx.stroke()
            ctx.fillStyle = '#e32b3c'
            ctx.font = '600 10px Manrope, sans-serif'
            ctx.fillText(g.label, 20, sy - 6)
          }
        }
        ctx.setLineDash([])
      })

      // 3. Draw Completed Bounding Boxes with Handles
      builtBoxes.forEach((box) => {
        const sy = box.y - scrollY
        if (sy + box.h < -50 || sy > H + 50) return

        ctx.strokeStyle = box.color
        ctx.lineWidth = 1.5
        ctx.strokeRect(box.x, sy, box.w, box.h)

        ctx.fillStyle = `${box.color}12`
        ctx.fillRect(box.x, sy, box.w, box.h)

        if (box.label) {
          ctx.fillStyle = box.color
          ctx.font = '600 11px Manrope, sans-serif'
          ctx.fillText(box.label, box.x, sy - 6)
        }

        if (box.handles) {
          const hs = 6
          const points = [
            [box.x, sy],
            [box.x + box.w / 2, sy],
            [box.x + box.w, sy],
            [box.x, sy + box.h / 2],
            [box.x + box.w, sy + box.h / 2],
            [box.x, sy + box.h],
            [box.x + box.w / 2, sy + box.h],
            [box.x + box.w, sy + box.h],
          ]
          points.forEach(([px, py]) => {
            ctx.fillStyle = '#ffffff'
            ctx.strokeStyle = box.color
            ctx.lineWidth = 1.2
            ctx.fillRect(px - hs / 2, py - hs / 2, hs, hs)
            ctx.strokeRect(px - hs / 2, py - hs / 2, hs, hs)
          })
        }
      })

      // 4. Draw Typography & Text Elements
      builtTexts.forEach((t) => {
        const sy = t.y - scrollY
        if (sy < -60 || sy > H + 60) return
        ctx.font = t.font
        ctx.fillStyle = t.color
        ctx.fillText(t.text, t.x, sy)
      })

      // 5. Update & Draw Dynamic Cursors with Physics & Drag Lines
      cursors.forEach((c, idx) => {
        // Continuous, autonomous wandering movement towards targets
        const dx = c.targetX - c.x
        const dy = c.targetY - c.y

        // Physics velocity integration
        c.vx += dx * 0.08
        c.vy += dy * 0.08
        c.vx *= 0.72 // damping
        c.vy *= 0.72

        c.x += c.vx
        c.y += c.vy

        // Continuous natural hovering vibration (so cursors are visibly alive at all times)
        const wanderX = Math.sin(now * 0.003 + idx * 1.5) * 4
        const wanderY = Math.cos(now * 0.0025 + idx * 1.5) * 4
        const drawX = c.x + wanderX
        const drawY = c.y + wanderY - scrollY

        // Handle Active Dragging (Live Rubber-Band Bounding Box)
        if (c.dragStart) {
          const sx = c.dragStart.x
          const sy = c.dragStart.y - scrollY
          const bw = drawX - sx
          const bh = drawY - sy

          ctx.strokeStyle = c.color
          ctx.lineWidth = 1.5
          ctx.setLineDash([5, 3])
          ctx.strokeRect(sx, sy, bw, bh)
          ctx.fillStyle = `${c.color}15`
          ctx.fillRect(sx, sy, bw, bh)
          ctx.setLineDash([])

          // Live Dimension Tag
          ctx.fillStyle = c.color
          ctx.font = '700 11px Manrope, sans-serif'
          const dimText = `${Math.abs(Math.round(bw))} × ${Math.abs(Math.round(bh))}`
          ctx.fillText(dimText, drawX + 16, drawY - 8)
        }

        // Handle Typewriter Text typing
        if (c.typing) {
          if (c.typing.current.length < c.typing.full.length) {
            c.typing.current += c.typing.full[c.typing.current.length]
            audio.playClick()
          }
          const sy = c.typing.y - scrollY
          ctx.font = c.typing.font
          ctx.fillStyle = c.typing.color
          ctx.fillText(c.typing.current, c.typing.x, sy)

          // Blinking I-Beam Caret
          const textMetrics = ctx.measureText(c.typing.current)
          const caretX = c.typing.x + textMetrics.width + 4
          if (Math.floor(now / 300) % 2 === 0) {
            ctx.strokeStyle = '#e32b3c'
            ctx.lineWidth = 3
            ctx.beginPath()
            ctx.moveTo(caretX, sy - 60)
            ctx.lineTo(caretX, sy + 10)
            ctx.stroke()
          }
        }

        // Draw Figma SVG Cursor Pointer
        ctx.save()
        ctx.translate(drawX, drawY)

        // Custom Cursor SVG shape
        ctx.beginPath()
        ctx.moveTo(0, 0)
        ctx.lineTo(0, 18)
        ctx.lineTo(5, 13)
        ctx.lineTo(9.5, 22)
        ctx.lineTo(12.5, 21)
        ctx.lineTo(8, 12)
        ctx.lineTo(13.5, 12)
        ctx.closePath()

        ctx.fillStyle = c.color
        ctx.fill()
        ctx.strokeStyle = '#ffffff'
        ctx.lineWidth = 1.4
        ctx.stroke()

        // Name Tag Pill Badge
        ctx.font = '700 11px Manrope, sans-serif'
        const tagWidth = ctx.measureText(c.name).width + 16
        ctx.fillStyle = c.color
        ctx.beginPath()
        ctx.roundRect(14, 14, tagWidth, 20, 4)
        ctx.fill()

        ctx.fillStyle = '#ffffff'
        ctx.fillText(c.name, 22, 28)

        ctx.restore()
      })

      animFrameRef.current = requestAnimationFrame(frame)
    }

    animFrameRef.current = requestAnimationFrame(frame)

    return () => {
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current)
      window.removeEventListener('resize', onResize)
    }
  }, [active, speed, autoTour, finishSimulation])

  if (!active) return null

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 99999,
        background: '#090909',
        overflow: 'hidden',
        pointerEvents: 'auto',
      }}
    >
      <canvas
        ref={canvasRef}
        style={{
          position: 'absolute',
          inset: 0,
          pointerEvents: 'none',
        }}
      />

      {/* Floating Figma-Style Control Bar */}
      {!hideControls && (
        <div
          style={{
            position: 'fixed',
            top: '20px',
            left: '50%',
            transform: 'translateX(-50%)',
            background: '#161616',
            border: '1px solid rgba(242, 239, 235, 0.14)',
            borderRadius: '10px',
            padding: '8px 18px',
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            boxShadow: '0 20px 40px rgba(0,0,0,0.8)',
            zIndex: 100000,
            fontFamily: 'Manrope, sans-serif',
            userSelect: 'none',
          }}
        >
          {/* Swarm Live Indicator */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span
              style={{
                width: '8px',
                height: '8px',
                borderRadius: '50%',
                background: '#e32b3c',
                boxShadow: '0 0 10px #e32b3c',
              }}
            />
            <span
              style={{
                fontSize: '11px',
                fontWeight: '800',
                letterSpacing: '0.15em',
                textTransform: 'uppercase',
                color: '#f2efeb',
              }}
            >
              Swarmline · Building Live
            </span>
          </div>

          <div style={{ width: '1px', height: '18px', background: 'rgba(242,239,235,0.1)' }} />

          {/* Speed Controls */}
          <div style={{ display: 'flex', gap: '4px' }}>
            {[1, 2, 3].map((s) => (
              <button
                key={s}
                onClick={() => setSpeed(s)}
                style={{
                  padding: '4px 8px',
                  fontSize: '11px',
                  fontWeight: '700',
                  borderRadius: '4px',
                  background: speed === s ? '#e32b3c' : 'transparent',
                  color: speed === s ? '#ffffff' : '#a09c9a',
                  border: 'none',
                  cursor: 'pointer',
                  transition: 'background 0.2s',
                }}
              >
                {s}×
              </button>
            ))}
          </div>

          <div style={{ width: '1px', height: '18px', background: 'rgba(242,239,235,0.1)' }} />

          {/* Sound Toggle (M) */}
          <button
            onClick={() => {
              setIsMuted((m) => {
                audio.muted = !m
                return !m
              })
            }}
            title="Toggle Synthesizer Sound (M)"
            style={{
              fontSize: '11px',
              fontWeight: '600',
              color: isMuted ? '#a09c9a' : '#06b6d4',
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '4px',
            }}
          >
            {isMuted ? '🔇 Muted' : '🔊 Sound'}
          </button>

          {/* Auto-Tour Toggle (T) */}
          <button
            onClick={() => setAutoTour((t) => !t)}
            title="Toggle Guided Scroll Tour (T)"
            style={{
              fontSize: '11px',
              fontWeight: '600',
              color: autoTour ? '#10b981' : '#a09c9a',
              background: 'none',
              border: 'none',
              cursor: 'pointer',
            }}
          >
            {autoTour ? '🧭 Tour On' : '🧭 Tour Off'}
          </button>

          <div style={{ width: '1px', height: '18px', background: 'rgba(242,239,235,0.1)' }} />

          {/* Finish Button (F) */}
          <button
            onClick={finishSimulation}
            title="Finish Immediately (F / Esc)"
            style={{
              padding: '6px 14px',
              fontSize: '11px',
              fontWeight: '700',
              borderRadius: '6px',
              background: '#e32b3c',
              color: '#ffffff',
              border: 'none',
              cursor: 'pointer',
              letterSpacing: '0.05em',
              textTransform: 'uppercase',
            }}
          >
            Finish (F)
          </button>

          {/* Exit Button */}
          <button
            onClick={finishSimulation}
            style={{
              fontSize: '16px',
              color: '#a09c9a',
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              padding: '0 4px',
              lineHeight: 1,
            }}
            aria-label="Exit animation (Esc)"
          >
            ✕
          </button>
        </div>
      )}
    </div>
  )
}
