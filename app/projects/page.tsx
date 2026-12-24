import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { projects } from "@/lib/projects"

export const revalidate = 3600

export default function ProjectsPage() {
  return (
    <main className="inner-page">
      <div className="section-heading"><p className="eyebrow">MY WORK</p><h1>All <span>Projects.</span></h1><p>Some applications and experiments I've worked on.</p></div>
      <div className="projects-grid">
        {projects.map(project => (
          <Link href={`/projects/${project.slug}`} className="project-card" key={project.id}>
            <div className="project-cover" style={{ background: project.color }}><span>{project.category}</span><h2>{project.title}</h2></div>
            <div className="project-info"><h3>{project.title}</h3><p>{project.description}</p><span className="project-view">View details <ArrowUpRight size={16} /></span></div>
          </Link>
        ))}
      </div>
    </main>
  )
}
