import fs from "node:fs"
import path from "node:path"
import matter from "gray-matter"

const postsDirectory = path.join(process.cwd(), "content", "posts")

export type Post = {
  slug: string
  title: string
  description: string
  date: string
  category: string
  content: string
}

export function getAllPosts(): Post[] {
  const files = fs.readdirSync(postsDirectory).filter(file => file.endsWith(".mdx"))
  return files.map(file => {
    const slug = file.replace(/\.mdx$/, "")
    const fullPath = path.join(postsDirectory, file)
    const { data, content } = matter(fs.readFileSync(fullPath, "utf8"))
    return {
      slug,
      title: String(data.title ?? "Untitled"),
      description: String(data.description ?? ""),
      date: String(data.date ?? ""),
      category: String(data.category ?? "Development"),
      content
    }
  }).sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
}

export function getPostBySlug(slug: string): Post | null {
  const safeSlug = slug.replace(/[^a-zA-Z0-9-_]/g, "")
  const fullPath = path.join(postsDirectory, `${safeSlug}.mdx`)
  if (!fs.existsSync(fullPath)) return null
  const { data, content } = matter(fs.readFileSync(fullPath, "utf8"))
  return {
    slug: safeSlug,
    title: String(data.title ?? "Untitled"),
    description: String(data.description ?? ""),
    date: String(data.date ?? ""),
    category: String(data.category ?? "Development"),
    content
  }
}
