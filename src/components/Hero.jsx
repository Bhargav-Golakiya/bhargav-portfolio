import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { MapPin } from 'lucide-react'

export default function Hero({ motionEnabled, config }) {
  const { identity } = config
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '18%'])
  const ease = [0.22, 1, 0.36, 1]

  const rp = (delay = 0) => motionEnabled
    ? { initial: { opacity: 0, y: 32 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.7, ease, delay } }
    : {}

  return (
    <section id="hero" ref={ref}>
      {motionEnabled ? (
        <motion.div className="hero-bg-text" style={{ y: bgY }} aria-hidden="true">BHARGAV</motion.div>
      ) : (
        <div className="hero-bg-text" aria-hidden="true">BHARGAV</div>
      )}

      <div className="hero-scroll-line" aria-hidden="true">
        <div className="scroll-bar" />
        <span className="scroll-label">Scroll</span>
      </div>

      <div className="hero-content">
        <motion.div className="hero-availability" {...rp(0.1)}>
          <span className="pulse-dot" aria-hidden="true" />
          {identity.availability}
        </motion.div>

        <motion.h1 className="hero-name display" {...(motionEnabled
          ? { initial: { opacity: 0, y: 56 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.9, ease, delay: 0.2 } }
          : {}
        )}>
          <span>Bhargav</span>
          <br />
          <span className="line2">Golakiya</span>
        </motion.h1>

        <motion.div className="hero-meta" {...rp(0.5)}>
          <div>
            <div className="hero-role">
              <strong>{identity.profession}</strong>
              {' & '}
              {identity.roleLine2.split('&')[0].trim()}
            </div>
            <div className="hero-location">
              <MapPin size={12} color="var(--accent)" aria-hidden="true" />
              {identity.location}
            </div>
          </div>
          <p className="hero-headline accent-font">
            I build digital experiences that make an impact.
          </p>
        </motion.div>
      </div>

      <div className="hero-scroll-cue" aria-hidden="true">
        Scroll
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M12 5v14M5 12l7 7 7-7" />
        </svg>
      </div>
    </section>
  )
}
