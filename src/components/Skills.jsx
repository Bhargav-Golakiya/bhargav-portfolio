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

export default function Skills({ motionEnabled, config }) {
  const { skills, tools } = config

  return (
    <section id="skills">
      <div className="container">
        <Reveal motionEnabled={motionEnabled}>
          <div className="section-label">Expertise</div>
        </Reveal>
        <Reveal motionEnabled={motionEnabled} delay={0.1}>
          <h2
            className="display"
            style={{ fontSize: 'clamp(40px,6vw,80px)', textTransform: 'uppercase', lineHeight: 1, letterSpacing: '0.02em' }}
          >
            Skills &amp;<br />
            <span style={{ color: 'var(--accent)' }}>Tools</span>
          </h2>
        </Reveal>
        <div className="skills-grid">
          <Reveal motionEnabled={motionEnabled} delay={0.2}>
            <div className="skill-col-title">Capabilities</div>
            <div className="skills-cloud" role="list" aria-label="Technical skills">
              {skills.map(s => (
                <span key={s} className="skill-pill" role="listitem">{s}</span>
              ))}
            </div>
          </Reveal>
          <Reveal motionEnabled={motionEnabled} delay={0.3}>
            <div className="skill-col-title">Tech Stack</div>
            <div className="tools-grid" role="list" aria-label="Tools and technologies">
              {tools.map(t => (
                <div key={t} className="tool-cell" role="listitem">{t}</div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
