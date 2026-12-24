import Link from "next/link"
import { Github, ArrowDown, ArrowUpRight } from "lucide-react"

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">
        <div className="availability"><span className="status-dot" />Learning, building and growing</div>
        <p className="hero-subtitle">HELLO, I'M</p>
        <h1>Yusuf<br /><span>Mirzoev.</span></h1>
        <h2>React Developer <span>&</span> Next.js Enthusiast</h2>
        <p className="hero-description">I build modern web applications with React, TypeScript and Next.js. I enjoy creating clean interfaces and solving problems through code.</p>
        <div className="hero-actions">
          <Link href="/projects" className="primary-button">Explore my work <ArrowUpRight size={18} /></Link>
          <a href="https://github.com/" target="_blank" rel="noreferrer" className="secondary-button"><Github size={18} /> GitHub</a>
        </div>
        <div className="hero-bottom"><span>BASED IN DUSHANBE, TAJIKISTAN</span><ArrowDown size={18} /></div>
      </div>
      <div className="hero-visual">
        <div className="orbit orbit-one" /><div className="orbit orbit-two" />
        <div className="code-card">
          <div className="code-header"><span /><span /><span /><p>developer.tsx</p></div>
          <div className="code-content">
            <p><span>01</span> const developer = {"{"}</p>
            <p><span>02</span> name: <b>"Yusuf"</b>,</p>
            <p><span>03</span> role: <b>"React Developer"</b>,</p>
            <p><span>04</span> stack: [</p>
            <p><span>05</span> <i>"React"</i>,</p>
            <p><span>06</span> <i>"Next.js"</i>,</p>
            <p><span>07</span> <i>"TypeScript"</i></p>
            <p><span>08</span> ],</p>
            <p><span>09</span> passion: <b>"Building"</b></p>
            <p><span>10</span> {"}"}</p>
          </div>
        </div>
        <div className="floating-tag tag-one">React.js</div><div className="floating-tag tag-two">Next.js</div><div className="floating-tag tag-three">TypeScript</div>
      </div>
    </section>
  )
}
