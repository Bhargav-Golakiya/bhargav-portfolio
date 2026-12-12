import { useState } from 'react'
import { Award } from 'lucide-react'
import { certifications } from '../data/certifications.js'
import './Certifications.css'

const categories = ['All credentials', 'Certifications', 'Courses', 'Job simulations', 'Events & workshops']

export default function Certifications() {
  const [category, setCategory] = useState('All credentials')
  const [expanded, setExpanded] = useState(false)
  const matching = certifications.filter(item => category === 'All credentials' || item.type === category)
  const visible = expanded ? matching : matching.slice(0, 6)

  function changeCategory(nextCategory) {
    setCategory(nextCategory)
    setExpanded(false)
  }

  return (
    <section id="certifications" className="section credentials-section">
      <div className="container">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Certifications & learning</p>
            <h2>Knowledge put<br />into practice.</h2>
          </div>
          <p>Professional certifications, completed courses, and practical learning across cybersecurity, software, and technology.</p>
        </div>
        <div className="filters" role="group" aria-label="Filter credentials">
          {categories.map(item => (
            <button key={item} aria-pressed={item === category} onClick={() => changeCategory(item)}>{item}</button>
          ))}
        </div>
        <p className="credential-count" role="status">Showing {visible.length} of {matching.length} credentials</p>
        <div className="credential-grid">
          {visible.map(item => (
            <article className="credential-card" key={item.fileId}>
              <div className="credential-top">
                <Award size={22} aria-hidden="true" />
                <span>{item.type}</span>
              </div>
              <p className="credential-issuer">{item.issuer}</p>
              <h3>{item.title}</h3>
              <p className="credential-date">{item.date}</p>
              <p className="credential-description">{item.description}</p>
              <div className="credential-links">
                <a href={`https://drive.google.com/file/d/${item.fileId}/view`} target="_blank" rel="noreferrer" aria-label={`View certificate for ${item.title} from ${item.issuer} (opens in new tab)`}>View certificate</a>
                {item.verificationUrl && <a href={item.verificationUrl} target="_blank" rel="noreferrer">Verify badge<span className="sr-only"> (opens in new tab)</span></a>}
              </div>
            </article>
          ))}
        </div>
        {!expanded && matching.length > 6 && <button className="button secondary credential-more" onClick={() => setExpanded(true)}>Show all {matching.length} credentials</button>}
      </div>
    </section>
  )
}
