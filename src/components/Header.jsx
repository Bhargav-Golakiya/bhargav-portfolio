import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Play } from 'lucide-react'

export default function Header({ motionEnabled, onMotionToggle, onSwarmTrigger }) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') setMobileOpen(false)
      // Keyboard shortcut Alt+Shift+L to trigger Swarmline building animation
      if (e.altKey && e.shiftKey && (e.key === 'L' || e.key === 'l')) {
        onSwarmTrigger()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onSwarmTrigger])

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [mobileOpen])

  const links = [
    { label: 'About', href: '#about' },
    { label: 'Work', href: '#work' },
    { label: 'Skills', href: '#skills' },
    { label: 'Credentials', href: '#credentials' },
    { label: 'Contact', href: '#contact' },
  ]

  const ease = [0.22, 1, 0.36, 1]

  return (
    <>
      <nav className={scrolled ? 'scrolled' : ''} role="banner">
        <div className="container">
          <div className="nav-inner">
            <a href="#hero" className="nav-logo" aria-label="Bhargav Golakiya — Home">
              BG<span className="dot">.</span>
            </a>
            <ul className="nav-links" role="list">
              {links.map((l) => (
                <li key={l.href}>
                  <a href={l.href}>{l.label}</a>
                </li>
              ))}
            </ul>
            <div className="nav-right">
              {/* Standalone Swarmline "Motion" Animation Trigger Button */}
              <button
                className="motion-btn active"
                onClick={onSwarmTrigger}
                aria-label="Trigger Swarmline live building animation"
                title="Watch this site build itself live (Swarmline Simulation • Alt+Shift+L)"
                style={{
                  borderColor: 'var(--accent)',
                  color: 'var(--text)',
                  background: 'rgba(227, 43, 60, 0.12)',
                  fontWeight: '800',
                  gap: '6px',
                }}
              >
                <Play size={11} fill="var(--accent)" color="var(--accent)" aria-hidden="true" />
                Motion
              </button>

              <a href="#contact" className="nav-cta">
                Let's Talk
              </a>
              <button
                className="nav-menu-btn"
                onClick={() => setMobileOpen(true)}
                aria-label="Open navigation menu"
                aria-expanded={mobileOpen}
                aria-controls="mobile-nav"
              >
                <span />
                <span />
                <span />
              </button>
            </div>
          </div>
        </div>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav"
            className="mobile-nav open"
            role="dialog"
            aria-label="Navigation menu"
            aria-modal="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease }}
          >
            <button
              className="mobile-close"
              onClick={() => setMobileOpen(false)}
              aria-label="Close navigation menu"
            >
              ×
            </button>
            {links.map((l, i) => (
              <motion.a
                key={l.href}
                href={l.href}
                onClick={() => setMobileOpen(false)}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.07, duration: 0.4, ease }}
              >
                {l.label}
              </motion.a>
            ))}
            <button
              onClick={() => {
                setMobileOpen(false)
                onSwarmTrigger()
              }}
              style={{
                marginTop: '12px',
                padding: '12px 24px',
                background: 'var(--accent)',
                color: '#fff',
                fontSize: '14px',
                fontWeight: '700',
                letterSpacing: '0.15em',
                textTransform: 'uppercase',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer',
              }}
            >
              ▶ Watch Motion Build
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
