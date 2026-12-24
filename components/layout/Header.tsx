"use client"

import Link from "next/link"
import { useState } from "react"
import { Menu, X, Code2 } from "lucide-react"

const links = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Projects", href: "/projects" },
  { name: "Posts", href: "/posts" },
  { name: "Contact", href: "/contact" }
]

export default function Header() {
  const [open, setOpen] = useState(false)
  return (
    <header className="header">
      <Link href="/" className="logo"><Code2 size={25} />Yusuf<span>.</span></Link>
      <nav className={open ? "nav nav-open" : "nav"}>
        {links.map(link => <Link key={link.name} href={link.href} onClick={() => setOpen(false)}>{link.name}</Link>)}
      </nav>
      <button className="menu-button" onClick={() => setOpen(!open)} aria-label="Toggle navigation">
        {open ? <X /> : <Menu />}
      </button>
    </header>
  )
}
