
"use client"

import Link from "next/link"
import { Github, ArrowUp } from "lucide-react"

export default function Footer() {
  return (
    <footer className="footer">
      <div>
        <h2>Yusuf<span>.</span></h2>
        <p>Building the web, one component at a time.</p>
      </div>

      <div className="footer-links">
        <Link href="/">Home</Link>
        <Link href="/projects">Projects</Link>
        <Link href="/posts">Posts</Link>
        <Link href="/contact">Contact</Link>
      </div>

      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} Yusuf Mirzoev</span>

        <a href="https://github.com/" target="_blank" rel="noreferrer">
          <Github size={20} />
        </a>

        <button
          aria-label="Back to top"
          onClick={() => window.scrollTo({
            top: 0,
            behavior: "smooth"
          })}
        >
          <ArrowUp size={20} />
        </button>
      </div>
    </footer>
  )
}
