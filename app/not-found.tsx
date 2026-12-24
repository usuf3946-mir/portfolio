import Link from "next/link"

export default function NotFound() {
  return <main className="inner-page"><div className="section-heading"><p className="eyebrow">404</p><h1>Page <span>not found.</span></h1><Link href="/" className="primary-button">Back home</Link></div></main>
}
