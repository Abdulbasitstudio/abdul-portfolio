import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence, useScroll, useSpring, useTransform } from 'framer-motion'
import { profile, projects, expertise, builds, timeline } from './data'
import { ease, RevealHeading, Rise } from './ui'
import Hero from './Hero'
import { RagCase, RagDemo } from './Rag'
import studio from './assets/portrait-studio.webp'

const NAV = [
  { label: 'Home', href: '#hero' },
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#work' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
]

/* ---------- Top bar + full-screen menu ---------- */
function Bar() {
  const [open, setOpen] = useState(false)
  const [lightLogo, setLightLogo] = useState(true)
  useEffect(() => {
    const on = () => setLightLogo(window.scrollY < window.innerHeight - 60)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 25 })
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])
  return (
    <>
      <motion.i className="progress" style={{ scaleX }} />
      <header className="topbar">
        <a className={`logo ${lightLogo || open ? 'light' : ''}`} href="#hero" onClick={() => setOpen(false)}>ABDUL</a>
        <div className="bar-right">
          <a className="pillbtn talk" href="#contact" onClick={() => setOpen(false)}>Let's talk <span className="dot" /></a>
          <button className="pillbtn menu-btn" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>
            {open ? 'Close' : 'Menu'} <span className="dots"><i /><i /></span>
          </button>
        </div>
      </header>
      <AnimatePresence>
        {open && (
          <motion.div
            id="menu"
            className="menu on-dark"
            initial={{ clipPath: 'inset(0 0 100% 0)' }}
            animate={{ clipPath: 'inset(0 0 0% 0)' }}
            exit={{ clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.7, ease }}
          >
            <nav aria-label="Primary">
              {NAV.map((n, i) => (
                <motion.a key={n.label} href={n.href} onClick={() => setOpen(false)} initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.25 + i * 0.06, duration: 0.7, ease }}>
                  <span className="roll"><span>{n.label}</span><span>{n.label}</span></span>
                </motion.a>
              ))}
            </nav>
            <aside>
              <p>Have a project in mind?</p>
              <a href="#contact" className="btn light" onClick={() => setOpen(false)}>Start a project</a>
              <div className="mlinks">
                {profile.links.map((l) => <a key={l.label} href={l.href} target="_blank" rel="noreferrer">{l.label}</a>)}
              </div>
            </aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

/* ---------- Work ---------- */
function Art({ id }) {
  const shapes = {
    ragchat: (
      <>
        <rect x="60" y="50" width="70" height="90" rx="6" />
        <path d="M75 75 H115 M75 95 H115 M75 115 H100" />
        <path d="M140 95 H200" className="dash" />
        <circle cx="230" cy="95" r="26" />
        <path d="M256 95 H300" className="dash" />
        <rect x="300" y="60" width="70" height="44" rx="14" />
        <rect x="270" y="125" width="80" height="44" rx="14" />
        <path d="M318 82 H352 M288 147 H330" />
      </>
    ),
    rentacar: (
      <>
        <path d="M70 140 L95 90 H265 L300 140" />
        <rect x="55" y="140" width="260" height="35" rx="10" />
        <circle cx="110" cy="178" r="20" /><circle cx="260" cy="178" r="20" />
        <path d="M120 112 H250" className="dash" />
      </>
    ),
    agent: (
      <>
        {[0, 1, 2, 3, 4].map((i) => <circle key={i} cx={60 + i * 70} cy={100 + Math.sin(i) * 40} r={10 + i * 3} />)}
        <path d="M60 100 L130 134 L200 136 L270 106 L340 70" />
      </>
    ),
    portfolio: (
      <>
        <rect x="70" y="40" width="260" height="160" rx="6" />
        <path d="M70 70 H330 M110 110 H250 M110 135 H210" />
        <path d="M60 30 h30 M60 30 v30 M340 210 h-30 M340 210 v-30" className="thick" />
      </>
    ),
    shop: (
      <>
        <path d="M90 80 H310 L290 180 H110 Z" />
        <circle cx="140" cy="205" r="12" /><circle cx="260" cy="205" r="12" />
        <path d="M60 50 H90 L110 180" />
      </>
    ),
  }
  return <svg viewBox="0 0 400 240" preserveAspectRatio="xMidYMid meet" aria-hidden="true">{shapes[id]}</svg>
}

function Work() {
  const [open, setOpen] = useState(null)
  const active = projects.find((p) => p.id === open)
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && setOpen(null)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])
  return (
    <section id="work" className="section">
      <div className="work-head">
        <div>
          <div className="crumb"><i /> Projects</div>
          <RevealHeading>Featured work</RevealHeading>
        </div>
        <p>Example projects while I add client work. Open one to see how it is built.</p>
      </div>
      <ul className="grid">
        {projects.map((p, i) => (
          <Rise as="li" key={p.id} delay={(i % 2) * 0.08}>
            <motion.button layoutId={`card-${p.id}`} className="tile-btn" style={{ '--hue': p.hue }} onClick={() => setOpen(p.id)} aria-label={`Open ${p.title}`}>
              <motion.div layoutId={`art-${p.id}`} className="art"><Art id={p.id} /></motion.div>
              <div className="tile-text">
                <motion.h3 layoutId={`title-${p.id}`}>{p.title}</motion.h3>
                <p>{p.summary}</p>
                <span className="meta">{p.category} · {p.year}</span>
              </div>
            </motion.button>
          </Rise>
        ))}
      </ul>
      <AnimatePresence>
        {active && (
          <motion.div className="overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(null)}>
            <motion.article layoutId={`card-${active.id}`} className="detail" style={{ '--hue': active.hue }} onClick={(e) => e.stopPropagation()} role="dialog" aria-modal="true" aria-labelledby="detail-title">
              <motion.div layoutId={`art-${active.id}`} className="art big"><Art id={active.id} /></motion.div>
              <div className="detail-text">
                <motion.h3 id="detail-title" layoutId={`title-${active.id}`}>{active.title}</motion.h3>
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0, transition: { delay: 0.2 } }} exit={{ opacity: 0, transition: { duration: 0.1 } }}>
                  <p>{active.body}</p>
                  <ul className="stack">{active.stack.map((s) => <li key={s}>{s}</li>)}</ul>
                  <div className="detail-actions">
                    {active.id === 'ragchat' && <a className="btn primary" href="#rag" onClick={() => setOpen(null)}>Read the case study</a>}
                    {active.demo && <a className="btn primary" href={active.demo} target="_blank" rel="noreferrer">View live demo</a>}
                    {active.github && <a className="btn" href={active.github} target="_blank" rel="noreferrer">View on GitHub</a>}
                    <button className="btn" onClick={() => setOpen(null)} autoFocus>Close</button>
                  </div>
                </motion.div>
              </div>
            </motion.article>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}

/* ---------- About + timeline ---------- */
function About() {
  const tlRef = useRef(null)
  const { scrollYProgress } = useScroll({ target: tlRef, offset: ['start 75%', 'end 60%'] })
  const line = useSpring(scrollYProgress, { stiffness: 100, damping: 25 })
  const imgRef = useRef(null)
  const { scrollYProgress: imgP } = useScroll({ target: imgRef, offset: ['start end', 'end start'] })
  const imgY = useTransform(imgP, [0, 1], ['-6%', '6%'])
  return (
    <section className="section about" id="about">
      <div className="crumb"><i /> About</div>
      <RevealHeading className="about-head">Clear ideas, built to work.</RevealHeading>
      <div className="about-grid">
        <motion.figure ref={imgRef} className="about-photo" initial={{ clipPath: 'inset(100% 0% 0% 0% round 20px)' }} whileInView={{ clipPath: 'inset(0% 0% 0% 0% round 20px)' }} viewport={{ once: true, margin: '-15% 0px' }} transition={{ duration: 1.1, ease }}>
          <motion.img src={studio} alt="Abdul Basit" style={{ y: imgY, scale: 1.14 }} />
          <figcaption>{profile.name.join(' ')}, {profile.city}</figcaption>
        </motion.figure>
        <div className="about-copy">
          <Rise as="p" className="lead">
            I am a developer from Pakistan, now based in Munich and studying Applied Informatics. I design and build
            websites, support chats and the software behind them, so they look sharp, load fast and answer people well.
          </Rise>
          <Rise as="p" className="soft" delay={0.08}>
            I started with web development, earned an associate degree in Computer Science in Islamabad, and moved to Germany.
            In Munich I take on volunteering projects and look for practical solutions to the problems I find. Today I focus on
            websites that feel good to use and retrieval-augmented AI that gives businesses trustworthy answers from their own knowledge.
          </Rise>
          <Rise as="ul" className="facts" delay={0.14}>
            {['Remote, worldwide', 'German and English chats', 'React.js, Angular and Java', 'RAG and LangChain'].map((f) => <li key={f}>{f}</li>)}
          </Rise>
        </div>
      </div>
      <div className="timeline" ref={tlRef}>
        <div className="tl-line" aria-hidden="true"><motion.i style={{ scaleY: line }} /></div>
        <ol>
          {timeline.map((t, i) => (
            <Rise as="li" key={i} delay={0.05}>
              <span className="tl-when">{t.when}</span>
              <div><h3>{t.title}</h3><p>{t.text}</p></div>
            </Rise>
          ))}
        </ol>
      </div>
    </section>
  )
}

/* ---------- Areas of expertise: flip cards ---------- */
function FlipArt({ i }) {
  const shapes = [
    <g key="0"><path d="M20 150 L90 150 M20 120 L140 120 M20 90 L110 90" /><circle cx="170" cy="60" r="22" /></g>,
    <g key="1"><rect x="20" y="40" width="140" height="100" rx="10" /><path d="M20 70 H160 M50 100 H110" /></g>,
    <g key="2"><ellipse cx="90" cy="50" rx="60" ry="18" /><path d="M30 50 V120 C30 140 150 140 150 120 V50 M30 85 C30 105 150 105 150 85" /></g>,
    <g key="3"><path d="M90 30 L150 60 V120 L90 150 L30 120 V60 Z M30 60 L90 90 L150 60 M90 90 V150" /></g>,
  ]
  return <svg className="art-bg" viewBox="0 20 200 140" preserveAspectRatio="xMaxYMid meet" fill="none" stroke="currentColor" strokeOpacity=".28" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{shapes[i]}</svg>
}

function Expertise() {
  const [flipped, setFlipped] = useState(null)
  return (
    <section className="section" id="skills">
      <div className="exp-head">
        <div className="crumb"><i /> Skills</div>
        <RevealHeading>Areas of expertise</RevealHeading>
      </div>
      <ul className="flips">
        {expertise.map((e, i) => (
          <Rise as="li" key={e.title} delay={i * 0.07} className={`flip t${i} ${flipped === i ? 'on' : ''}`}>
            <button aria-pressed={flipped === i} aria-label={`${e.title}: ${e.items.join(', ')}`} onClick={() => setFlipped(flipped === i ? null : i)}>
              <span className="face front" aria-hidden="true">
                <FlipArt i={i} />
                <span className="count">{e.items.length} skills <span className="dot" /></span>
                <span><h3>{e.title}</h3><small>{e.note}</small></span>
              </span>
              <span className="face back" aria-hidden="true">
                <small>{e.title}</small>
                <ul>{e.items.map((s) => <li key={s}>{s}</li>)}</ul>
              </span>
            </button>
          </Rise>
        ))}
      </ul>
    </section>
  )
}

/* ---------- What I build: auto-advancing pager ---------- */
function Build() {
  const [i, setI] = useState(0)
  const [paused, setPaused] = useState(false)
  const n = builds.length
  useEffect(() => {
    if (paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const id = setTimeout(() => setI((v) => (v + 1) % n), 4500)
    return () => clearTimeout(id)
  }, [i, paused, n])
  const cur = builds[i]
  return (
    <section className="build on-dark" aria-labelledby="build-h" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}>
      <div className="build-in">
        <div>
          <div className="pager">
            <span className="digit" aria-hidden="true"><span style={{ transform: `translateY(-${i * 1.3}em)` }}>{builds.map((_, k) => <b key={k}>{String(k + 1).padStart(2, '0')}</b>)}</span></span>
            <span>/ {String(n).padStart(2, '0')}</span>
            <h2 id="build-h" className="sr-only">What I build</h2>
          </div>
          <ul className="build-titles">
            {builds.map((b, k) => (
              <li key={b.title} className={k === i ? 'on' : ''}>
                <button aria-pressed={k === i} onClick={() => setI(k)}>{b.title}</button>
              </li>
            ))}
          </ul>
        </div>
        <div className="build-side">
          <div className="timerbar" aria-hidden="true">
            <motion.i key={`${i}-${paused}`} initial={{ scaleX: 0 }} animate={{ scaleX: paused ? 0 : 1 }} transition={{ duration: paused ? 0 : 4.5, ease: 'linear' }} />
          </div>
          <AnimatePresence mode="wait">
            <motion.ul key={cur.title} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.4, ease }} aria-live="polite">
              {cur.points.map((p) => <li key={p}>{p}</li>)}
            </motion.ul>
          </AnimatePresence>
          <a className="btn light" href="#contact">Start a project</a>
        </div>
      </div>
    </section>
  )
}

/* ---------- Contact ---------- */
function Contact() {
  const NEEDS = ['Website', 'Support chat', 'AI tool', 'Not sure yet']
  const [form, setForm] = useState({ name: '', email: '', topic: 'Website', message: '' })
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)
  const [copied, setCopied] = useState(false)

  const validate = () => {
    const e = {}
    if (!form.name.trim()) e.name = 'Add your name.'
    if (!/^\S+@\S+\.\S+$/.test(form.email)) e.email = 'Enter an email like name@example.com.'
    if (form.message.trim().length < 10) e.message = 'Tell me a bit more, at least 10 characters.'
    return e
  }
  const submit = (ev) => {
    ev.preventDefault()
    const e = validate()
    setErrors(e)
    if (!Object.keys(e).length) setSent(true)
  }
  const bodyText = `Topic: ${form.topic}\n\n${form.message}\n\n${form.name}\n${form.email}`
  const mailto = `mailto:${profile.email}?subject=${encodeURIComponent(`${form.topic} enquiry from ${form.name}`)}&body=${encodeURIComponent(bodyText)}`
  const copy = async () => {
    try { await navigator.clipboard.writeText(bodyText); setCopied(true) } catch { setCopied(false) }
  }

  const field = (key, label, Tag = 'input', props = {}) => (
    <label className={errors[key] ? 'err' : ''}>
      <span>{label}</span>
      <Tag value={form[key]} onChange={(e) => setForm({ ...form, [key]: e.target.value })} aria-invalid={!!errors[key]} {...props} />
      <AnimatePresence>
        {errors[key] && (
          <motion.small initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}>{errors[key]}</motion.small>
        )}
      </AnimatePresence>
    </label>
  )

  return (
    <section className="section contact-wrap" id="contact">
      <RevealHeading className="contact-title">Get in touch</RevealHeading>
      <div className="contact-grid">
        <AnimatePresence mode="wait">
          {sent ? (
            <motion.div key="done" className="sent" initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }}>
              <svg viewBox="0 0 52 52" aria-hidden="true">
                <motion.path d="M14 27 l8 8 l16 -18" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.6, ease }} />
              </svg>
              <h3>Your message is ready</h3>
              <p>Send it from your email app to <strong>{profile.email}</strong>.</p>
              <div className="sent-actions">
                <a className="btn primary" href={mailto}>Open email app</a>
                <button className="btn" onClick={copy}>{copied ? 'Copied' : 'Copy message'}</button>
                <button className="btn ghost" onClick={() => { setSent(false); setCopied(false) }}>Edit message</button>
              </div>
            </motion.div>
          ) : (
            <motion.form key="form" className="stacked" onSubmit={submit} noValidate exit={{ opacity: 0 }}>
              <fieldset className="need">
                <legend>What do you need?</legend>
                {NEEDS.map((t) => (
                  <label key={t}>
                    <input type="radio" name="need" value={t} checked={form.topic === t} onChange={() => setForm({ ...form, topic: t })} />
                    <span>{t}</span>
                  </label>
                ))}
              </fieldset>
              {field('name', 'Your name', 'input', { type: 'text', autoComplete: 'name' })}
              {field('email', 'Your email', 'input', { type: 'email', autoComplete: 'email' })}
              {field('message', 'Tell me about your idea', 'textarea', { rows: 4 })}
              <button className="btn" type="submit">Prepare message</button>
            </motion.form>
          )}
        </AnimatePresence>
        <aside className="contact-side">
          <p>Rather email?</p>
          <div className="cs-row"><span>Email</span><a href={`mailto:${profile.email}`}>{profile.email}</a></div>
          <div className="cs-row"><span>Based in</span><strong>{profile.city}</strong></div>
          <div className="cs-row"><span>Elsewhere</span>
            <div className="cs-links">{profile.links.map((l) => <a key={l.label} href={l.href} target="_blank" rel="noreferrer">{l.label}</a>)}</div>
          </div>
        </aside>
      </div>
    </section>
  )
}

export default function App() {
  return (
    <div id="top">
      <Bar />
      <Hero />
      <main>
        <About />
        <Work />
        <RagCase />
        <RagDemo />
        <Expertise />
        <Build />
        <Contact />
      </main>
      <footer>
        <span>©{new Date().getFullYear()} {profile.name.join(' ')}</span>
        <a href="#hero">Back to top</a>
      </footer>
    </div>
  )
}
