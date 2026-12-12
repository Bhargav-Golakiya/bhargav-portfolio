import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { GraduationCap, Briefcase, Trophy } from 'lucide-react'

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

export default function Credentials({ motionEnabled, config }) {
  const { education, experience, awards, preferences } = config

  return (
    <section id="credentials">
      <div className="container">
        <Reveal motionEnabled={motionEnabled}>
          <div className="section-label">Background</div>
        </Reveal>
        <div className="credentials-grid">
          <div>
            {preferences.showEducation && education.length > 0 && (
              <Reveal motionEnabled={motionEnabled} delay={0.1}>
                <div className="cred-block-title">
                  <GraduationCap size={22} color="var(--accent)" aria-hidden="true" />
                  Education
                </div>
                {education.map((e, i) => (
                  <div className="edu-item" key={i}>
                    <div className="edu-inst">{e.institution}</div>
                    <div className="edu-qual">{e.qualification}</div>
                    {e.duration && (
                      <div style={{ fontSize: '11px', color: 'var(--muted)', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '8px' }}>
                        {e.duration}
                      </div>
                    )}
                    <p className="edu-desc">{e.description}</p>
                  </div>
                ))}
              </Reveal>
            )}
            {preferences.showExperience && experience.length > 0 && (
              <Reveal motionEnabled={motionEnabled} delay={0.2}>
                <div className="cred-block-title" style={{ marginTop: '48px' }}>
                  <Briefcase size={22} color="var(--accent)" aria-hidden="true" />
                  Experience
                </div>
                {experience.map((e, i) => (
                  <div className="exp-item" key={i}>
                    <div className="exp-company">{e.company}</div>
                    <div className="exp-role">{e.role}</div>
                    {e.duration && <div className="exp-duration">{e.duration}</div>}
                    <p className="exp-desc">{e.description}</p>
                  </div>
                ))}
              </Reveal>
            )}
          </div>
          {preferences.showAwards && awards.length > 0 && (
            <Reveal motionEnabled={motionEnabled} delay={0.15}>
              <div className="cred-block-title">
                <Trophy size={22} color="var(--accent)" aria-hidden="true" />
                Awards & Recognition
              </div>
              {awards.map((a, i) => (
                <div className="award-item" key={i}>
                  <div className="award-title">{a.title}</div>
                  <div className="award-org">{a.organization}{a.year ? ` · ${a.year}` : ''}</div>
                  <p className="award-desc">{a.description}</p>
                </div>
              ))}
            </Reveal>
          )}
        </div>
      </div>
    </section>
  )
}
