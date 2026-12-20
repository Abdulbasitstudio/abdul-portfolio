import { Fragment, useRef } from 'react'
import { motion, useMotionValue, useSpring, useReducedMotion } from 'framer-motion'

export const ease = [0.22, 1, 0.36, 1]

/* Heading whose words rise in when scrolled into view */
export function RevealHeading({ children, as = 'h2', className }) {
  const reduce = useReducedMotion()
  const Tag = motion[as]
  const words = String(children).split(' ')
  return (
    <Tag
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '-15% 0px' }}
      transition={{ staggerChildren: 0.06 }}
      aria-label={children}
    >
      {words.map((w, i) => (
        <Fragment key={i}>
        <span className="word-mask" aria-hidden="true">
          <motion.span
            className="word"
            variants={{
              hidden: reduce ? { y: 0 } : { y: '105%' },
              show: { y: 0, transition: { duration: 0.7, ease } },
            }}
          >
            {w}
          </motion.span>
        </span>
        {i < words.length - 1 && ' '}
        </Fragment>
      ))}
    </Tag>
  )
}

/* Button/link that leans toward the cursor */
export function Magnetic({ children, strength = 0.3, ...props }) {
  const ref = useRef(null)
  const reduce = useReducedMotion()
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 250, damping: 15 })
  const sy = useSpring(y, { stiffness: 250, damping: 15 })
  const move = (e) => {
    if (reduce) return
    const r = ref.current.getBoundingClientRect()
    x.set((e.clientX - r.left - r.width / 2) * strength)
    y.set((e.clientY - r.top - r.height / 2) * strength)
  }
  const leave = () => { x.set(0); y.set(0) }
  return (
    <motion.a ref={ref} style={{ x: sx, y: sy }} onPointerMove={move} onPointerLeave={leave} {...props}>
      {children}
    </motion.a>
  )
}

/* Fade-up wrapper for blocks */
export function Rise({ children, delay = 0, className, as = 'div' }) {
  const Tag = motion[as]
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-10% 0px' }}
      transition={{ duration: 0.7, ease, delay }}
    >
      {children}
    </Tag>
  )
}
