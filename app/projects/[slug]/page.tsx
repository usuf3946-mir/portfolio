import { projects } from "@/lib/projects"
import { notFound } from "next/navigation"
import { Github, ExternalLink } from "lucide-react"

export const revalidate = 3600

export function generateStaticParams() {
  return projects.map(project => ({ slug: project.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const project = projects.find(item => item.slug === slug)
  return project ? { title: `${project.title} | Yusuf Mirzoev`, description: project.description } : { title: "Project not found" }
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const project = projects.find(item => item.slug === slug)
  if (!project) notFound()
  return (
    <main className="inner-page">
      <div className="project-detail-cover" style={{ background: project.color }}><p>{project.category}</p><h1>{project.title}</h1></div>
      <div className="project-detail">
        <p className="eyebrow">PROJECT OVERVIEW</p><h2>{project.title}</h2><p>{project.description}</p>
        <div className="skill-tags">{project.technologies.map(tech => <span key={tech}>{tech}</span>)}</div>
        <div className="modal-actions"><a href={project.github} target="_blank" rel="noreferrer"><Github size={18} /> GitHub</a><a href={project.demo} target="_blank" rel="noreferrer"><ExternalLink size={18} /> Live Demo</a></div>
      </div>
    </main>
  )
}
