import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

function Reveal({ children, delay = 0, motionEnabled }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.08 })
  if (!motionEnabled) return <div ref={ref}>{children}</div>
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 32 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay }}
    >
      {children}
    </motion.div>
  )
}

export default function Process({ motionEnabled, steps }) {
  return (
    <section id="process">
      <div className="container">
        <Reveal motionEnabled={motionEnabled}>
          <div className="section-label">How I Work</div>
        </Reveal>
        <Reveal motionEnabled={motionEnabled} delay={0.1}>
          <h2
            className="display"
            style={{ fontSize: 'clamp(40px,6vw,80px)', textTransform: 'uppercase', lineHeight: 1, letterSpacing: '0.02em' }}
          >
            From Concept<br />
            <span style={{ color: 'var(--accent)' }}>to Launch</span>
          </h2>
        </Reveal>
        <div className="process-grid" role="list">
          {steps.map((step, i) => (
            <Reveal key={i} motionEnabled={motionEnabled} delay={i * 0.08}>
              <div className="process-step" role="listitem">
                <div className="step-num" aria-hidden="true">{String(i + 1).padStart(2, '0')}</div>
                <h3 className="step-title">{step.title}</h3>
                <p className="step-desc">{step.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
