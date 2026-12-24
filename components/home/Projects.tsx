"use client"

import { useState } from "react"
import { ArrowUpRight, Eye } from "lucide-react"
import Link from "next/link"
import { projects } from "@/lib/projects"
import ProjectModal from "@/components/shared/ProjectModal"

export default function Projects() {
  const [selected, setSelected] = useState<(typeof projects)[number] | null>(null)
  return (
    <section className="section" id="projects">
      <div className="section-heading"><p className="eyebrow">SELECTED WORK</p><h2>Featured <span>Projects</span></h2></div>
      <div className="projects-grid">
        {projects.map(project => (
          <article className="project-card" key={project.id}>
            <div className="project-cover" style={{ background: project.color }}>
              <span>{project.category}</span><h3>{project.title}</h3><div className="project-number">0{project.id}</div>
            </div>
            <div className="project-info">
              <h3>{project.title}</h3><p>{project.description}</p>
              <div className="skill-tags">{project.technologies.map(tech => <span key={tech}>{tech}</span>)}</div>
              <button className="project-view" onClick={() => setSelected(project)}>Preview project <Eye size={17} /></button>
            </div>
          </article>
        ))}
      </div>
      <Link href="/projects" className="all-projects">All projects <ArrowUpRight size={18} /></Link>
      <ProjectModal project={selected} close={() => setSelected(null)} />
    </section>
  )
}
