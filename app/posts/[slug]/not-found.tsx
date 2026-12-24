import Link from "next/link"

export default function NotFound() {
  return <main className="inner-page"><div className="section-heading"><p className="eyebrow">404</p><h1>Post <span>not found.</span></h1><Link className="primary-button" href="/posts">Back to posts</Link></div></main>
}
