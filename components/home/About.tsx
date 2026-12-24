import Link from "next/link"
import { ArrowUpRight, Terminal } from "lucide-react"

export default function About() {
  return (
    <section className="section about-section">
      <div className="about-visual">
        <div className="about-terminal">
          <div className="terminal-top"><Terminal size={18} /><span>about-yusuf</span></div>
          <div className="terminal-body">
            <p>$ whoami</p><h3>Yusuf Mirzoev</h3>
            <p>$ current_focus</p><h3>React & Next.js</h3>
            <p>$ location</p><h3>Dushanbe, Tajikistan</h3>
            <p className="terminal-cursor">_</p>
          </div>
        </div>
      </div>
      <div className="about-content">
        <p className="eyebrow">A LITTLE ABOUT ME</p>
        <h2>Building ideas into <span>reality.</span></h2>
        <p>I'm Yusuf, a developer interested in modern web technologies. I enjoy learning how applications work, designing interfaces and building useful products.</p>
        <p>My current focus is React, Next.js, TypeScript, rendering strategies and scalable application architecture.</p>
        <Link href="/about" className="primary-button">More about me <ArrowUpRight size={18} /></Link>
      </div>
    </section>
  )
}
