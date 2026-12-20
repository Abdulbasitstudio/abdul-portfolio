import { useEffect, useMemo, useRef, useState } from 'react'
import { motion, AnimatePresence, useInView, useReducedMotion } from 'framer-motion'
import { rag, knowledge, ragSuggestions } from './data'
import { ease, RevealHeading, Rise } from './ui'

/* ---------- Animated pipeline ---------- */
function Pipeline() {
  const ref = useRef(null)
  const inView = useInView(ref, { margin: '-20% 0px' })
  const reduce = useReducedMotion()
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const n = rag.steps.length

  useEffect(() => {
    if (!inView || paused || reduce) return
    const id = setInterval(() => setActive((a) => (a + 1) % n), 1600)
    return () => clearInterval(id)
  }, [inView, paused, reduce, n])

  return (
    <div className="pipeline" ref={ref}>
      <div className="pipe-track" aria-hidden="true">
        <motion.div className="pipe-fill" animate={{ scaleX: active / (n - 1) }} transition={{ duration: 0.8, ease }} />
        <motion.span
          className="packet"
          animate={{ left: `${(active / (n - 1)) * 100}%` }}
          transition={{ duration: 0.8, ease }}
        />
      </div>
      <ol className="pipe-steps">
        {rag.steps.map((s, i) => (
          <li key={s.name}>
            <button
              className={i <= active ? 'done' : ''}
              aria-current={i === active ? 'step' : undefined}
              onClick={() => { setActive(i); setPaused(true) }}
            >
              <span className="node">
                <motion.i animate={{ scale: i === active ? 1 : 0 }} transition={{ type: 'spring', stiffness: 400, damping: 20 }} />
                {i + 1}
              </span>
              <span className="pname">{s.name}</span>
            </button>
          </li>
        ))}
      </ol>
      <div className="pipe-detail" aria-live="polite">
        <AnimatePresence mode="wait">
          <motion.p
            key={active}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            transition={{ duration: 0.35, ease }}
          >
            <strong>{rag.steps[active].name}.</strong> {rag.steps[active].text}
          </motion.p>
        </AnimatePresence>
        {paused && <button className="link-btn" onClick={() => setPaused(false)}>Play again</button>}
      </div>
    </div>
  )
}

export function RagCase() {
  return (
    <section className="rag-band" id="rag">
      <div className="section">
        <Rise className="rag-head">
          <span className="badge"><i /> {rag.status}</span>
        </Rise>
        <RevealHeading className="big-title">{rag.title}</RevealHeading>
        <div className="rag-intro">
          <Rise as="p" className="rag-pitch">{rag.pitch}</Rise>
          <Rise as="p" className="rag-problem" delay={0.1}>{rag.problem}</Rise>
        </div>

        <Rise><h3 className="sub">How it works</h3></Rise>
        <Pipeline />

        <h3 className="sub">What it does</h3>
        <div className="features">
          {rag.features.map((f, i) => (
            <Rise key={f.title} delay={(i % 3) * 0.08} className="feature">
              <h4>{f.title}</h4>
              <p>{f.text}</p>
            </Rise>
          ))}
        </div>

        <Rise className="tech-row">
          <span>Built with</span>
          <ul>{rag.tech.map((t) => <li key={t}>{t}</li>)}</ul>
        </Rise>
      </div>
    </section>
  )
}

/* ---------- Live RAG demo: retrieval runs in the browser ---------- */
const STOP = new Set('a an the is are am do does did can could will would i you my your me it its of to in on for and or with what which how where who when why this that be from about any at as by if into not only know write use have tell'.split(' '))
const SYN = {
  german: ['language', 'german', 'english'], deutsch: ['german', 'language'], english: ['english', 'language'],
  language: ['language'], languages: ['language'],
  data: ['documents', 'database', 'privacy'], stored: ['database', 'servers'], store: ['database'], privacy: ['privacy', 'servers'],
  making: ['guess', 'accurate'], hallucinate: ['guess', 'accurate'], wrong: ['guess', 'accurate'], avoid: ['guess', 'only'],
  documents: ['documents', 'pdfs'], learn: ['documents', 'searchable'], files: ['pdfs', 'documents'], pdf: ['pdfs'],
  human: ['human', 'agent'], person: ['human'], unsure: ['guess', 'human'],
  price: ['project', 'plan'], cost: ['project', 'plan'], start: ['start', 'project'], hire: ['project', 'start'],
  website: ['websites', 'website'], site: ['websites'], tech: ['stack'], technologies: ['stack'], tools: ['stack'],
  based: ['based', 'munich'], live: ['based', 'munich'], located: ['based'],
  react: ['front'], angular: ['front'], frontend: ['front'], next: ['front'], docker: ['infrastructure'], aws: ['infrastructure'], cloud: ['infrastructure'], deploy: ['infrastructure'], hosting: ['infrastructure'], typescript: ['languages'], rust: ['languages'], go: ['languages'], node: ['back'], nestjs: ['back'], graphql: ['back'],
  java: ['languages'], mysql: ['databases', 'languages'], sql: ['databases'], databases: ['languages'], database: ['languages'], cpp: ['languages'], python: ['languages'], javascript: ['languages'],
}
const stem = (w) => w.replace(/(ing|ed|es|s)$/, '')
const tokens = (t) => t.toLowerCase().replace(/c\+\+/g, 'cpp').replace(/[^a-zäöüß0-9 ]/g, ' ').split(/\s+/).filter((w) => w && !STOP.has(w))

function useIndex() {
  return useMemo(() => {
    const docs = knowledge.map((k) => ({ ...k, terms: tokens(k.text).map(stem) }))
    const df = {}
    docs.forEach((d) => new Set(d.terms).forEach((t) => { df[t] = (df[t] || 0) + 1 }))
    const N = docs.length
    const idf = (t) => Math.log(1 + N / (df[t] || N * 4))
    return { docs, idf }
  }, [])
}

function retrieve(index, question) {
  const q = tokens(question)
  const terms = new Set()
  q.forEach((w) => { terms.add(stem(w)); (SYN[w] || []).forEach((s) => terms.add(stem(s))) })
  return index.docs
    .map((d) => {
      const set = new Set(d.terms)
      let score = 0
      terms.forEach((t) => { if (set.has(t)) score += index.idf(t) })
      return { ...d, score: score / Math.pow(d.terms.length / 12, 0.3) }
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, 3)
}

const THRESHOLD = 1.0

export function RagDemo() {
  const index = useIndex()
  const [q, setQ] = useState('')
  const [run, setRun] = useState(null) // {question, stage, hits, answer}
  const [shown, setShown] = useState(0)
  const timers = useRef([])

  const clear = () => { timers.current.forEach(clearTimeout); timers.current = [] }
  useEffect(() => clear, [])

  const ask = (question) => {
    const text = question.trim()
    if (!text) return
    clear()
    const hits = retrieve(index, text)
    const best = hits[0]?.score || 0
    let answer, cites = []
    if (best < THRESHOLD) {
      answer = 'I could not find this in my documents, so I will not guess. I am passing your question to a human who can help.'
    } else {
      cites = [hits[0]]
      answer = hits[0].text
      if (hits[1] && hits[1].score > best * 0.7 && hits[1].score >= THRESHOLD) {
        cites.push(hits[1])
        answer += ' ' + hits[1].text
      }
    }
    setShown(0)
    setRun({ question: text, stage: 0, hits, answer, cites, handoff: best < THRESHOLD })
    const at = (ms, fn) => timers.current.push(setTimeout(fn, ms))
    at(500, () => setRun((r) => r && { ...r, stage: 1 }))
    at(1200, () => setRun((r) => r && { ...r, stage: 2 }))
    const words = answer.split(' ').length
    at(1900, () => {
      setRun((r) => r && { ...r, stage: 3 })
      for (let i = 1; i <= words; i++) at(i * 35, () => setShown(i))
      at(words * 35 + 100, () => setRun((r) => r && { ...r, stage: 4 }))
    })
    setQ('')
  }

  const maxScore = Math.max(THRESHOLD * 1.6, ...(run?.hits || []).map((h) => h.score))
  const stages = ['Embedding your question', `Searching ${knowledge.length} passages`, 'Ranking matches', 'Writing the answer']

  return (
    <section className="section ragdemo" id="demo">
      <div className="demo-copy">
        <RevealHeading>Try a mini RAG chat</RevealHeading>
        <Rise as="p">
          Ask anything about my work. This demo searches a small knowledge base right in your browser,
          shows you which passages it found, and answers only from them. Ask something off-topic to see
          the human handoff.
        </Rise>
        <Rise className="kb" delay={0.1}>
          <span>Knowledge base</span>
          <ul>
            {[...new Set(knowledge.map((k) => k.source))].map((s) => <li key={s}>{s}</li>)}
          </ul>
        </Rise>
      </div>

      <div className="rag-ui">
        <form onSubmit={(e) => { e.preventDefault(); ask(q) }} className="ask">
          <label htmlFor="rag-q" className="sr-only">Your question</label>
          <input
            id="rag-q"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Ask about my work or the RAG chat"
            autoComplete="off"
          />
          <button className="btn primary" type="submit" disabled={!q.trim()}>Ask</button>
        </form>
        <div className="chips light">
          {ragSuggestions.map((s) => (
            <button key={s} type="button" onClick={() => ask(s)}>{s}</button>
          ))}
        </div>

        <div className="rag-out" aria-live="polite">
          <AnimatePresence mode="wait">
            {!run ? (
              <motion.p key="empty" className="empty" exit={{ opacity: 0 }}>
                Pick a question above or type your own. You will see each step of the RAG pipeline run.
              </motion.p>
            ) : (
              <motion.div key={run.question} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <p className="q">{run.question}</p>
                <ul className="stages">
                  {stages.map((s, i) => (
                    <li key={s} className={run.stage > i ? 'ok' : run.stage === i ? 'run' : ''}>
                      <i />{s}
                    </li>
                  ))}
                </ul>

                {run.stage >= 2 && (
                  <div className="hits">
                    {run.hits.map((h, i) => {
                      const used = run.cites.includes(h)
                      return (
                        <motion.div
                          key={h.id}
                          className={`hit ${used ? 'used' : ''}`}
                          initial={{ opacity: 0, x: -16 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: i * 0.12, duration: 0.4, ease }}
                        >
                          <div className="hit-top">
                            <span>{used ? `[${run.cites.indexOf(h) + 1}] ` : ''}{h.source}</span>
                            <span>{h.score.toFixed(2)}</span>
                          </div>
                          <div className="bar">
                            <motion.i
                              initial={{ width: 0 }}
                              animate={{ width: `${Math.min(100, (h.score / maxScore) * 100)}%` }}
                              transition={{ delay: 0.2 + i * 0.12, duration: 0.6, ease }}
                            />
                          </div>
                          <p>{h.text}</p>
                        </motion.div>
                      )
                    })}
                  </div>
                )}

                {run.stage >= 3 && (
                  <motion.div
                    className={`answer ${run.handoff ? 'handoff' : ''}`}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                  >
                    <span className="who">{run.handoff ? 'Handoff to human' : 'Answer'}</span>
                    <p>
                      {run.answer.split(' ').slice(0, shown).join(' ')}
                      {shown >= run.answer.split(' ').length
                        ? run.cites.map((c, i) => <sup key={c.id} className="cite">[{i + 1}]</sup>)
                        : <span className="caret" />}
                    </p>
                  </motion.div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
