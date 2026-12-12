import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

function Reveal({ children, delay = 0, motionEnabled }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.1 })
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

export default function About({ motionEnabled, config }) {
  const { identity, stats } = config

  return (
    <section id="about">
      <div className="container">
        <Reveal motionEnabled={motionEnabled}>
          <div className="section-label">Who I Am</div>
        </Reveal>
        <div className="about-grid">
          <Reveal motionEnabled={motionEnabled} delay={0.1}>
            <h2 className="about-heading">
              Creative<br />
              <em>{'& Curious'}</em><br />
              Developer
            </h2>
            <div className="about-stats" role="list">
              {stats.map((s, i) => {
                const hasPlus = s.num.includes('+')
                const hasTimes = s.num.includes('×')
                const base = s.num.replace('+', '').replace('×', '')
                const suffix = hasPlus ? '+' : hasTimes ? '×' : ''
                return (
                  <div className="stat-cell" key={i} role="listitem">
                    <div className="stat-num">{base}<span>{suffix}</span></div>
                    <div className="stat-label">{s.label}</div>
                  </div>
                )
              })}
            </div>
          </Reveal>
          <Reveal motionEnabled={motionEnabled} delay={0.2}>
            <div className="about-body">
              {identity.about.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
