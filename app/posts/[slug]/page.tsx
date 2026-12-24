import { getAllPosts, getPostBySlug } from "@/lib/posts"
import { MDXRemote } from "next-mdx-remote/rsc"
import { notFound } from "next/navigation"

export const revalidate = 3600

export function generateStaticParams() {
  return getAllPosts().map(post => ({ slug: post.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const post = getPostBySlug(slug)
  return post ? { title: `${post.title} | Yusuf Mirzoev`, description: post.description } : { title: "Post not found" }
}

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const post = getPostBySlug(slug)
  if (!post) notFound()
  return (
    <main className="article-page">
      <div className="article-header"><span>{post.category}</span><h1>{post.title}</h1><p>{post.description}</p><time>{post.date}</time></div>
      <article className="article-content"><MDXRemote source={post.content} /></article>
    </main>
  )
}
