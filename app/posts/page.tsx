import { Suspense } from "react"
import { getAllPosts } from "@/lib/posts"
import PostCard from "@/components/posts/PostCard"

export const revalidate = 3600

async function PostList() {
  const posts = getAllPosts()
  return <div className="posts-grid">{posts.map(post => <PostCard key={post.slug} post={post} />)}</div>
}

function PostsLoading() {
  return <div className="posts-grid">{[1, 2].map(item => <div className="post-skeleton" key={item}><div /><div /><div /></div>)}</div>
}

export default function PostsPage() {
  return (
    <main className="inner-page">
      <div className="section-heading"><p className="eyebrow">MY KNOWLEDGE BASE</p><h1>Developer <span>Posts.</span></h1><p>Notes, experiments and things I'm learning.</p></div>
      <Suspense fallback={<PostsLoading />}><PostList /></Suspense>
    </main>
  )
}
