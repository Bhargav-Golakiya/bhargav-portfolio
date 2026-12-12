import { useState, useRef } from 'react'
import { motion, AnimatePresence, useInView } from 'framer-motion'
import { Search } from 'lucide-react'
import { projects, projectCategories } from '../data/projects.js'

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

export default function ProjectGrid({ motionEnabled }) {
  const [activeFilter, setActiveFilter] = useState('All')
  const [search, setSearch] = useState('')
  const [openId, setOpenId] = useState(null)

  const filtered = projects.filter(p => {
    const matchCat = activeFilter === 'All' || p.category === activeFilter
    const q = search.toLowerCase()
    const matchSearch = !q ||
      p.title.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.tools.some(t => t.toLowerCase().includes(q)) ||
      p.summary.toLowerCase().includes(q)
    return matchCat && matchSearch
  })

  const toggle = (id) => setOpenId(prev => prev === id ? null : id)

  return (
    <section id="work">
      <div className="container">
        <div className="work-header">
          <Reveal motionEnabled={motionEnabled}>
            <h2 className="work-heading display">Selected<br />Work</h2>
          </Reveal>
          <Reveal motionEnabled={motionEnabled} delay={0.1}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', alignItems: 'flex-end' }}>
              <div className="search-input-wrap">
                <Search size={13} className="search-icon" aria-hidden="true" />
                <input
                  type="search"
                  className="search-input"
                  placeholder="Search projects..."
                  value={search}
                  onChange={e => { setSearch(e.target.value); setOpenId(null) }}
                  aria-label="Search projects by name, category, or technology"
                />
              </div>
              <div className="filter-tabs" role="tablist" aria-label="Filter projects by category">
                {projectCategories.map(cat => (
                  <button
                    key={cat}
                    className={`filter-btn${activeFilter === cat ? ' active' : ''}`}
                    onClick={() => { setActiveFilter(cat); setOpenId(null) }}
                    role="tab"
                    aria-selected={activeFilter === cat}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>
          </Reveal>
        </div>

        {filtered.length === 0 ? (
          <div className="empty-state" role="status">
            No projects match your search. Try a different keyword or filter.
          </div>
        ) : (
          <div className="projects-list" role="list">
            {filtered.map((p, i) => (
              <div key={p.id} role="listitem">
                <Reveal motionEnabled={motionEnabled} delay={Math.min(i * 0.05, 0.3)}>
                  <div
                    className="project-row"
                    onClick={() => toggle(p.id)}
                    onKeyDown={e => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), toggle(p.id))}
                    tabIndex={0}
                    role="button"
                    aria-expanded={openId === p.id}
                    aria-controls={`detail-${p.id}`}
                  >
                    <div className="project-num" aria-hidden="true">{p.num}</div>
                    <div className="project-info">
                      <div className="project-title">{p.title}</div>
                      <div className="project-desc">
                        {p.category}{p.year ? ` · ${p.year}` : ''}
                      </div>
                    </div>
                    <div className="project-tags" aria-hidden="true">
                      {p.tools.slice(0, 3).map(t => (
                        <span key={t} className="tag">{t}</span>
                      ))}
                    </div>
                    <motion.div
                      className="project-arrow"
                      animate={{ rotate: openId === p.id ? 45 : 0 }}
                      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                      aria-hidden="true"
                    >
                      ↗
                    </motion.div>
                  </div>
                </Reveal>

                <AnimatePresence>
                  {openId === p.id && (
                    <motion.div
                      id={`detail-${p.id}`}
                      className="project-detail"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                      style={{ overflow: 'hidden' }}
                    >
                      <div className="detail-grid">
                        <div>
                          <p className="detail-desc">{p.description}</p>
                          <div style={{ marginTop: '24px' }}>
                            <div className="detail-meta-label">In a Nutshell</div>
                            <p style={{ fontSize: '18px', fontFamily: 'var(--font-accent)', color: 'var(--muted)', marginTop: '6px', lineHeight: 1.4 }}>
                              {p.summary}
                            </p>
                          </div>
                        </div>
                        <div className="detail-meta">
                          <div className="detail-meta-item">
                            <div className="detail-meta-label">Role</div>
                            <div className="detail-meta-value">{p.role}</div>
                          </div>
                          {p.duration && (
                            <div className="detail-meta-item">
                              <div className="detail-meta-label">Duration</div>
                              <div className="detail-meta-value">{p.duration}</div>
                            </div>
                          )}
                          {p.year && (
                            <div className="detail-meta-item">
                              <div className="detail-meta-label">Year</div>
                              <div className="detail-meta-value">{p.year}</div>
                            </div>
                          )}
                          <div className="detail-meta-item">
                            <div className="detail-meta-label">Technologies</div>
                            <div className="tech-chips">
                              {p.tools.map(t => (
                                <span key={t} className="tech-chip">{t}</span>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
