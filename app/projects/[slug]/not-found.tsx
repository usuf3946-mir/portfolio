import Link from "next/link"

export default function NotFound() {
  return <main className="inner-page"><div className="section-heading"><p className="eyebrow">404</p><h1>Project <span>not found.</span></h1><Link className="primary-button" href="/projects">Back to projects</Link></div></main>
}
