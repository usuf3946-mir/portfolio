"use client"

import { X, Github, ExternalLink } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"

type Project = {
  title: string
  description: string
  technologies: string[]
  github: string
  demo: string
  color: string
}

type Props = { project: Project | null; close: () => void }

export default function ProjectModal({ project, close }: Props) {
  return (
    <AnimatePresence>
      {project && (
        <motion.div className="modal-overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={close}>
          <motion.div className="project-modal" initial={{ scale: 0.92, y: 25 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.92, y: 25 }} onClick={event => event.stopPropagation()}>
            <button className="modal-close" onClick={close} aria-label="Close preview"><X /></button>
            <div className="modal-preview" style={{ background: project.color }}><h2>{project.title}</h2><p>PROJECT PREVIEW</p></div>
            <h2>{project.title}</h2><p>{project.description}</p>
            <div className="skill-tags">{project.technologies.map(tech => <span key={tech}>{tech}</span>)}</div>
            <div className="modal-actions">
              <a href={project.github} target="_blank" rel="noreferrer"><Github size={18} /> GitHub</a>
              <a href={project.demo} target="_blank" rel="noreferrer"><ExternalLink size={18} /> Live Demo</a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
