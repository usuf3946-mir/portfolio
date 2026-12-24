import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import type { Post } from "@/lib/posts"

export default function PostCard({ post }: { post: Post }) {
  return (
    <Link href={`/posts/${post.slug}`} className="post-card">
      <div className="post-top"><span>{post.category}</span><ArrowUpRight size={20} /></div>
      <h2>{post.title}</h2><p>{post.description}</p><time>{post.date}</time>
    </Link>
  )
}
