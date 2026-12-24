"use client"

export default function ErrorPage({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return <main className="inner-page"><div className="section-heading"><p className="eyebrow">SOMETHING WENT WRONG</p><h1>Try <span>again.</span></h1><button className="primary-button" onClick={() => reset()}>Retry</button></div></main>
}
