import { useState, useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Send, MapPin, Clock, Layers } from 'lucide-react'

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

export default function Contact({ motionEnabled, config }) {
  const { identity, contact, preferences } = config
  const [fields, setFields] = useState({ name: '', email: '', subject: '', message: '' })
  const [sent, setSent] = useState(false)

  if (!preferences.showContactForm) return null

  const handleChange = e => setFields(prev => ({ ...prev, [e.target.name]: e.target.value }))

  const handleSubmit = e => {
    e.preventDefault()
    const body = `Name: ${fields.name}\n\nMessage:\n${fields.message}`
    const to = contact.email || 'your@email.com'
    window.location.href = `mailto:${to}?subject=${encodeURIComponent(fields.subject || 'Portfolio Contact')}&body=${encodeURIComponent(body)}`
    setSent(true)
    setTimeout(() => setSent(false), 5000)
  }

  const infoRows = [
    { label: 'Location', value: identity.location },
    { label: 'Availability', value: identity.availability, accent: true },
    { label: 'Focus Areas', value: 'Full Stack · AI/ML · Security' },
    { label: 'Response Time', value: 'Within 24 hours' },
  ]

  return (
    <section id="contact">
      <div className="contact-bg-text display" aria-hidden="true">CONNECT</div>
      <div className="container">
        <Reveal motionEnabled={motionEnabled}>
          <div className="section-label">Get In Touch</div>
        </Reveal>
        <Reveal motionEnabled={motionEnabled} delay={0.1}>
          <h2 className="contact-heading display">
            Let's Build<br />
            <span className="accent">Together.</span>
          </h2>
        </Reveal>
        <Reveal motionEnabled={motionEnabled} delay={0.2}>
          <p className="contact-sub">
            I'm open to collaborations, freelance projects, and exciting opportunities.
            Have an idea? Let's talk and build something remarkable.
          </p>
        </Reveal>
        <div className="contact-grid">
          <Reveal motionEnabled={motionEnabled} delay={0.25}>
            <form className="contact-form" onSubmit={handleSubmit} noValidate>
              {[
                { label: 'Your Name', name: 'name', type: 'text', placeholder: 'John Doe', required: true, autoComplete: 'name' },
                { label: 'Your Email', name: 'email', type: 'email', placeholder: 'john@example.com', required: true, autoComplete: 'email' },
                { label: 'Subject', name: 'subject', type: 'text', placeholder: 'Project collaboration...', required: false, autoComplete: 'off' },
              ].map(f => (
                <div className="form-group" key={f.name}>
                  <label className="form-label" htmlFor={`cf-${f.name}`}>{f.label}</label>
                  <input
                    className="form-input"
                    id={`cf-${f.name}`}
                    name={f.name}
                    type={f.type}
                    placeholder={f.placeholder}
                    value={fields[f.name]}
                    onChange={handleChange}
                    required={f.required}
                    autoComplete={f.autoComplete}
                  />
                </div>
              ))}
              <div className="form-group">
                <label className="form-label" htmlFor="cf-message">Message</label>
                <textarea
                  className="form-textarea"
                  id="cf-message"
                  name="message"
                  placeholder="Tell me about your project or idea..."
                  value={fields.message}
                  onChange={handleChange}
                  required
                  rows={5}
                />
              </div>
              <button type="submit" className="btn-submit">
                {sent ? '✓ Opening email client...' : 'Send Message'}
                {!sent && <Send size={15} aria-hidden="true" />}
              </button>
              <p className="form-note">
                This form opens your default email client. No data is stored on this site.
              </p>
            </form>
          </Reveal>
          <Reveal motionEnabled={motionEnabled} delay={0.35}>
            <div className="contact-info">
              <p className="contact-note">
                "I believe in building things that are not just functional, but meaningful."
              </p>
              <div className="contact-links" role="list">
                {infoRows.map(row => (
                  <div className="contact-link-row" key={row.label} role="listitem">
                    <span className="link-label">{row.label}</span>
                    <span className="link-value" style={row.accent ? { color: 'var(--accent)' } : {}}>
                      {row.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
