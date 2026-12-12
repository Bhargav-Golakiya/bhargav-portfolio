import { Github, Globe } from 'lucide-react'
import './ProjectLinks.css'

export default function ProjectLinks({ project }) {
  if (!project.githubUrl && !project.liveUrl) return null

  return (
    <div className="project-external-links">
      {project.githubUrl && (
        <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" aria-label={`View ${project.title} on GitHub (opens in new tab)`}>
          <Github size={17} aria-hidden="true" /> View on GitHub
        </a>
      )}
      {project.liveUrl && (
        <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" aria-label={`Open ${project.title} live preview (opens in new tab)`}>
          <Globe size={17} aria-hidden="true" /> Live preview
        </a>
      )}
    </div>
  )
}
