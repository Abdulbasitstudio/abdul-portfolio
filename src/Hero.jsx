import { useEffect, useRef } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { profile } from './data'
import { ease } from './ui'

/* Floating 3D "connector" pieces drawn on a canvas: six round arms around a hub,
   rotated and projected by hand so no 3D library is needed. */
const PALETTE = [
  { base: '#1a35ff', dark: '#0a1480', light: '#9aa8ff' },
  { base: '#1b1d21', dark: '#050607', light: '#6f7682' },
  { base: '#c7c9cf', dark: '#7b7f88', light: '#ffffff' },
  { base: '#1a35ff', dark: '#0a1480', light: '#9aa8ff' },
]
const DIRS = [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]]

function makeJacks() {
  let seed = 7
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647)
  return Array.from({ length: 15 }, (_, i) => ({
    x: 0.18 + rnd() * 0.95,
    y: 0.05 + rnd() * 0.95,
    z: (rnd() - 0.5) * 0.9,
    size: 0.09 + rnd() * 0.1,
    pal: PALETTE[i % PALETTE.length],
    a: rnd() * 6, b: rnd() * 6,
    sa: (rnd() - 0.5) * 0.5, sb: (rnd() - 0.5) * 0.5,
    drift: rnd() * 6,
  }))
}

function Jacks() {
  const ref = useRef(null)
  const reduce = useReducedMotion()
  useEffect(() => {
    const c = ref.current
    const ctx = c.getContext('2d')
    const jacks = makeJacks()
    let w = 0, h = 0, raf = 0, visible = true
    const mouse = { x: 0, y: 0, tx: 0, ty: 0 }
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    const resize = () => {
      const r = c.getBoundingClientRect()
      w = r.width; h = r.height
      c.width = w * dpr; c.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    const draw = (t) => {
      ctx.clearRect(0, 0, w, h)
      const f = h * 1.7
      const parts = []
      for (const j of jacks) {
        const a = j.a + t * j.sa, b = j.b + t * j.sb
        const ca = Math.cos(a), sa = Math.sin(a), cb = Math.cos(b), sb = Math.sin(b)
        const cx = j.x * w + mouse.x * 40 * (j.z + 0.6) + Math.sin(t * 0.3 + j.drift) * 14
        const cy = j.y * h + mouse.y * 30 * (j.z + 0.6) + Math.cos(t * 0.25 + j.drift) * 18
        const L = j.size * h
        const proj = (v) => {
          // rotate around y (a) then x (b)
          const x1 = v[0] * ca + v[2] * sa, z1 = -v[0] * sa + v[2] * ca
          const y2 = v[1] * cb - z1 * sb, z2 = v[1] * sb + z1 * cb
          const zz = z2 * L + j.z * h
          const s = f / (f - zz)
          return { x: cx + x1 * L * s, y: cy + y2 * L * s, s, z: zz, nz: z2, ny: y2 }
        }
        const hub = proj([0, 0, 0])
        for (const d of DIRS) {
          const e = proj(d)
          parts.push({ type: 'arm', j, hub, e, z: (hub.z + e.z) / 2 })
        }
        parts.push({ type: 'hub', j, hub, z: hub.z + 1 })
      }
      parts.sort((p, q) => p.z - q.z)
      for (const p of parts) {
        const { base, dark, light } = p.j.pal
        const th = p.j.size * h * 0.2
        if (p.type === 'arm') {
          const wdt = th * (p.hub.s + p.e.s) / 2
          const lit = Math.max(0, Math.min(1, 0.5 - p.e.ny * 0.35 + p.e.nz * 0.2))
          ctx.lineCap = 'round'
          ctx.strokeStyle = dark
          ctx.lineWidth = wdt
          ctx.beginPath(); ctx.moveTo(p.hub.x, p.hub.y); ctx.lineTo(p.e.x, p.e.y); ctx.stroke()
          ctx.strokeStyle = base
          ctx.lineWidth = wdt * 0.82
          ctx.beginPath(); ctx.moveTo(p.hub.x - wdt * 0.05, p.hub.y - wdt * 0.07); ctx.lineTo(p.e.x - wdt * 0.05, p.e.y - wdt * 0.07); ctx.stroke()
          ctx.globalAlpha = 0.25 + lit * 0.6
          ctx.strokeStyle = light
          ctx.lineWidth = wdt * 0.22
          ctx.beginPath(); ctx.moveTo(p.hub.x - wdt * 0.22, p.hub.y - wdt * 0.26); ctx.lineTo(p.e.x - wdt * 0.22, p.e.y - wdt * 0.26); ctx.stroke()
          ctx.globalAlpha = 1
          // hollow end, like a pipe
          ctx.fillStyle = '#0b0c0e'
          ctx.globalAlpha = 0.55
          ctx.beginPath(); ctx.arc(p.e.x, p.e.y, wdt * 0.2, 0, 6.3); ctx.fill()
          ctx.globalAlpha = 1
        } else {
          const r = th * p.hub.s * 0.62
          const g = ctx.createRadialGradient(p.hub.x - r * 0.3, p.hub.y - r * 0.35, r * 0.1, p.hub.x, p.hub.y, r)
          g.addColorStop(0, light); g.addColorStop(0.45, base); g.addColorStop(1, dark)
          ctx.fillStyle = g
          ctx.beginPath(); ctx.arc(p.hub.x, p.hub.y, r, 0, 6.3); ctx.fill()
        }
      }
    }
    let start = performance.now()
    const loop = (now) => {
      mouse.x += (mouse.tx - mouse.x) * 0.05
      mouse.y += (mouse.ty - mouse.y) * 0.05
      if (visible) draw((now - start) / 1000)
      raf = requestAnimationFrame(loop)
    }
    resize()
    draw(2)
    if (!reduce) raf = requestAnimationFrame(loop)
    const onMove = (e) => { mouse.tx = e.clientX / window.innerWidth - 0.5; mouse.ty = e.clientY / window.innerHeight - 0.5 }
    const io = new IntersectionObserver(([en]) => { visible = en.isIntersecting })
    io.observe(c)
    const onResize = () => { resize(); draw(2) }
    window.addEventListener('resize', onResize)
    window.addEventListener('pointermove', onMove)
    return () => {
      cancelAnimationFrame(raf); io.disconnect()
      window.removeEventListener('resize', onResize)
      window.removeEventListener('pointermove', onMove)
    }
  }, [reduce])
  return <canvas ref={ref} aria-hidden="true" />
}

export default function Hero() {
  const lines = ["Hi, I'm Abdul. I build websites,", 'AI support chats and software', 'that grow your business.']
  return (
    <header className="hero" id="hero">
      <Jacks />
      <div className="hero-copy">
        <h1 aria-label={lines.join(' ')}>
          {lines.map((l, i) => (
            <span className="ln" key={i} aria-hidden="true">
              <motion.span style={{ display: 'block' }} initial={{ y: '110%' }} animate={{ y: 0 }} transition={{ duration: 0.9, ease, delay: 0.15 + i * 0.1 }}>{l}</motion.span>
            </span>
          ))}
        </h1>
        <motion.p className="sub-h" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease, delay: 0.6 }}>
          {profile.intro}
        </motion.p>
        <motion.a className="btn" href="#contact" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease, delay: 0.75 }}>
          Start a project
        </motion.a>
      </div>
      <span className="hero-hint"><i /> {profile.status} · {profile.city}</span>
    </header>
  )
}
