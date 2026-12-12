import ProjectLinks from './components/ProjectLinks.jsx'
import Certifications from './components/Certifications.jsx'
import { useEffect, useRef, useState } from 'react'
import { ShieldCheck, Fingerprint, Network, Code2, Menu, X, MapPin, GraduationCap, Award, Terminal, Mail, Github, Linkedin } from 'lucide-react'
import { siteConfig } from './config/site.js'
import { projects } from './data/projects.js'

const filters = ['All work', 'Security', 'Development', 'AI & ML']
const orderedProjects = [projects[3], projects[1], projects[2], projects[0], ...projects.slice(4)]
const groups = {
  Security: ['fbi-dcsnet-case-study', 'linux-deadlock-simulator'],
  Development: ['rapid-care-clinical', 'smart-campus', 'smart-rfid-trolley', 'gym-client-website', 'gm-tech-solutions-website', 'mommiz-kiddiz-website', 'dr-hitali-website', 'banking-system-c', 'brick-breaker-game', 'java-practice'],
  'AI & ML': ['deepfake-image-detection', 'innovex-chatbot', 'python-gui-chatbot'],
}
const capabilities = [
  { icon: ShieldCheck, title: 'Security & research', text: 'Understanding threats, assessing risk, and exploring the systems that protect information.', skills: ['Threat analysis', 'Network security', 'Digital forensics', 'Risk management', 'Penetration testing fundamentals'] },
  { icon: Code2, title: 'Application development', text: 'Building across the stack with a focus on authentication, APIs, and practical user experiences.', skills: ['React & TypeScript', 'Node.js & Express', 'MongoDB', 'REST APIs', 'JWT authentication'] },
  { icon: Terminal, title: 'Systems & intelligence', text: 'Exploring Linux, operating systems, and machine learning through hands-on projects.', skills: ['Python', 'Linux & Kali Linux', 'Docker & Git', 'PyTorch & TensorFlow', 'FastAPI'] },
]

function ProjectDetail({ project, onClose }) {
  const dialog = useRef(null)
  useEffect(() => {
    const element = dialog.current
    element.showModal()
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = previous }
  }, [])
  return <dialog ref={dialog} className="project-dialog" aria-labelledby="project-title" onCancel={onClose} onClick={event => { if (event.target === event.currentTarget) onClose() }}>
    <div className="dialog-content">
      <button className="icon-button close" onClick={onClose} aria-label="Close project details"><X /></button>
      <p className="eyebrow">{project.category}{project.year && ` · ${project.year}`}</p>
      <h2 id="project-title">{project.title}</h2>
      <p>{project.description}</p>
      <dl className="project-meta"><div><dt>My role</dt><dd>{project.role}</dd></div>{project.duration && <div><dt>Duration</dt><dd>{project.duration}</dd></div>}</dl>
      {project.tools.length > 0 && <h3>Tools & technologies</h3>}
      <div className="tags">{project.tools.map(tool => <span key={tool}>{tool}</span>)}</div>
      <ProjectLinks project={project} />
    </div>
  </dialog>
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [filter, setFilter] = useState('All work')
  const [selectedProject, setSelectedProject] = useState(null)
  const visibleProjects = orderedProjects.filter(project => filter === 'All work' || groups[filter].includes(project.id))
  const { identity, contact, education, experience, awards } = siteConfig
  useEffect(() => {
    const close = event => { if (event.key === 'Escape') setMenuOpen(false) }
    window.addEventListener('keydown', close)
    return () => window.removeEventListener('keydown', close)
  }, [])
  return <>
    <a className="skip-link" href="#main-content">Skip to content</a>
    <header className="header">
      <a className="brand" href="#home" aria-label="Bhargav Golakiya home"><span className="brand-mark">bg<span>.</span></span><span>BHARGAV<br /><b>GOLAKIYA</b></span></a>
      <button className="icon-button menu-toggle" aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={menuOpen} aria-controls="navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
      <nav id="navigation" className={menuOpen ? 'navigation open' : 'navigation'} aria-label="Main navigation">
        {[['Work', 'work'], ['Expertise', 'expertise'], ['About', 'about'], ['Credentials', 'certifications']].map(([label, id]) => <a key={id} href={`#${id}`} onClick={() => setMenuOpen(false)}>{label}</a>)}
        <a className="nav-contact" href="#contact" onClick={() => setMenuOpen(false)}>Let’s connect</a>
      </nav>
    </header>
    <main id="main-content">
      <section id="home" className="hero container">
        <div className="hero-copy">
          <p className="eyebrow">Cybersecurity enthusiast & developer</p>
          <h1>Curiosity drives me.<br />Security <span>defines<br className="desktop-break" /> my focus.</span></h1>
          <p className="hero-intro">I’m Bhargav Golakiya. I explore how systems work, where they can fail, and how to build them better.</p>
          <p className="hero-description">MSc Cyber Security student with a background in full-stack development, threat analysis, and applied AI.</p>
          <div className="hero-actions"><a className="button primary" href="#work">Explore my work</a><a className="button secondary" href="#about">More about me</a></div>
          <div className="hero-location"><MapPin size={16} />{identity.location}<span className="divider" /><span>Open to collaboration</span></div>
        </div>
        <div className="security-art" aria-hidden="true">
          <div className="art-grid" /><div className="orbit orbit-one" /><div className="orbit orbit-two" /><div className="orbit orbit-three" />
          <div className="art-cross cross-one">+</div><div className="art-cross cross-two">+</div>
          <div className="fingerprint-core"><Fingerprint strokeWidth={0.8} /></div>
          <div className="art-caption"><span>SECURITY STARTS WITH</span><strong>Understanding.</strong></div>
        </div>
      </section>
      <div className="focus-strip"><div className="container"><span><ShieldCheck />Cybersecurity research</span><span><Code2 />Secure development</span><span><Network />Systems thinking</span></div></div>

      <section id="work" className="section container">
        <div className="section-heading"><div><p className="eyebrow">Selected projects</p><h2>Ideas, investigated.<br />Solutions, built.</h2></div><p>A selection of research and development work spanning security, intelligent systems, and web applications.</p></div>
        <div className="filters" role="group" aria-label="Filter projects">{filters.map(item => <button key={item} aria-pressed={filter === item} onClick={() => setFilter(item)}>{item}</button>)}</div>
        <p className="sr-only" aria-live="polite">{visibleProjects.length} projects shown</p>
        <div className="project-grid">{visibleProjects.map(project => <article className={`project-card project-${project.id}`} key={project.id}>
          <div className="project-top"><span className="eyebrow">{project.category}</span><span className="year">{project.year}</span></div>
          <div className="project-symbol" aria-hidden="true">{project.id === 'fbi-dcsnet-case-study' ? <ShieldCheck /> : project.category.includes('AI') ? <Fingerprint /> : <Network />}</div>
          <h3>{project.title}</h3><p>{project.summary}</p>
          <div className="tags">{project.tools.slice(0, 3).map(tool => <span key={tool}>{tool}</span>)}</div>
          <ProjectLinks project={project} />
          <button className="project-link" onClick={() => setSelectedProject(project)}>View project <span className="sr-only">{project.title}</span><span aria-hidden="true">+</span></button>
        </article>)}</div>
        <a className="button secondary github-profile-link" href="https://github.com/Bhargav-Golakiya" target="_blank" rel="noopener noreferrer"><Github size={18} aria-hidden="true" />Explore my GitHub<span className="sr-only"> (opens in new tab)</span></a>
      </section>

      <section id="expertise" className="expertise section"><div className="container">
        <div className="section-heading"><div><p className="eyebrow">Capabilities</p><h2>A builder’s mindset.<br />A security perspective.</h2></div><p>Connecting development experience with a growing understanding of security and the systems beneath it.</p></div>
        <div className="capability-grid">{capabilities.map(({ icon: Icon, title, text, skills }) => <article key={title}><Icon className="capability-icon" /><h3>{title}</h3><p>{text}</p><ul>{skills.map(skill => <li key={skill}>{skill}</li>)}</ul></article>)}</div>
      </div></section>

      <section id="about" className="section container about-grid">
        <div><p className="eyebrow">Behind the work</p><h2>Always learning.<br />Always building.</h2><p className="about-lead">I’m Bhargav, founder of GM Tech Solutions and a developer pursuing an MSc in Cyber Security at Kristu Jayanti University.</p><p>My work brings together web development, cybersecurity research, and AI. I enjoy tracing how a system behaves, turning complex problems into practical projects, and learning through the process of building.</p><p>From a clinic management platform to deepfake detection and operating system simulations, each project gives me a new way to understand technology.</p></div>
        <div className="timeline">
          {education.map(item => <article key={item.institution}><GraduationCap /><div><span className="eyebrow">Education · {item.duration}</span><h3>{item.qualification}</h3><p className="institution">{item.institution}</p><p>{item.description}</p></div></article>)}
          {experience.map(item => <article key={item.company}><Code2 /><div><span className="eyebrow">Experience{item.duration && ` · ${item.duration}`}</span><h3>{item.role}</h3><p className="institution">{item.company}</p>{item.description && <p>{item.description}</p>}</div></article>)}
          {awards.map(item => <article key={item.title}><Award /><div><span className="eyebrow">Recognition · {item.year}</span><h3>{item.title}</h3><p>{item.description}</p></div></article>)}
        </div>
      </section>

      <Certifications />

      <section id="contact" className="contact-section"><div className="container contact-inner"><div><p className="eyebrow">Open to collaboration</p><h2>Let’s build a<br /><span>more secure future.</span></h2><p>Interested in cybersecurity research, thoughtful software, or a project at the intersection of both? I’m open to opportunities to learn, contribute, and collaborate.</p><div className="contact-links">{contact.email && <a className="button primary" href={`mailto:${contact.email}`}><Mail size={18} />Email me</a>}{contact.github && <a className="button secondary" href={contact.github} target="_blank" rel="noreferrer"><Github size={18} />GitHub</a>}{contact.linkedin && <a className="button secondary" href={contact.linkedin} target="_blank" rel="noreferrer"><Linkedin size={18} />LinkedIn</a>}</div></div><div className="contact-signature"><span className="signature">bg.</span><span>BHARGAV GOLAKIYA</span><p><MapPin size={16} />{identity.location}</p></div></div></section>
    </main>
    <footer className="container footer"><span>© {new Date().getFullYear()} Bhargav Golakiya</span><span>Built with curiosity. Focused on security.</span><a href="#home">Back to top</a></footer>
    {selectedProject && <ProjectDetail project={selectedProject} onClose={() => setSelectedProject(null)} />}
  </>
}
