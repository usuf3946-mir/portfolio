import Link from "next/link"
import { Github, Mail, Send } from "lucide-react"

export const metadata = { title: "Contact Yusuf | Developer" }

export default function ContactPage() {
  return (
    <main className="inner-page contact-page">
      <div className="section-heading"><p className="eyebrow">LET'S CONNECT</p><h1>Get in <span>Touch.</span></h1><p>Have an interesting project or idea? Let's connect.</p></div>
      <div className="contact-links">
        <Link href="https://github.com/" target="_blank"><Github size={24} /><span>GitHub</span></Link>
        <Link href="mailto:your-email@example.com"><Mail size={24} /><span>Email</span></Link>
        <Link href="https://t.me/" target="_blank"><Send size={24} /><span>Telegram</span></Link>
      </div>
    </main>
  )
}
