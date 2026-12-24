import { Code2, Database, Layers, Globe, Palette, Terminal } from "lucide-react"

const skills = [
  { title: "Frontend", icon: Code2, items: ["HTML", "CSS", "JavaScript", "TypeScript", "React"] },
  { title: "Frameworks", icon: Layers, items: ["Next.js", "React Router", "Tailwind CSS"] },
  { title: "State Management", icon: Database, items: ["Redux Toolkit", "TanStack Query", "Context API"] },
  { title: "Tools", icon: Terminal, items: ["Git", "GitHub", "VS Code", "Linux"] },
  { title: "API & Data", icon: Globe, items: ["REST API", "Axios", "PostgreSQL"] },
  { title: "UI", icon: Palette, items: ["Responsive Design", "Lucide", "Animations"] }
]

export default function Skills() {
  return (
    <section className="section">
      <div className="section-heading"><p className="eyebrow">WHAT I WORK WITH</p><h2>My <span>Tech Stack</span></h2></div>
      <div className="skills-grid">
        {skills.map(skill => {
          const Icon = skill.icon
          return <div className="skill-card" key={skill.title}><Icon size={27} /><h3>{skill.title}</h3><div className="skill-tags">{skill.items.map(item => <span key={item}>{item}</span>)}</div></div>
        })}
      </div>
    </section>
  )
}
