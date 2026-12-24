# Yusuf Mirzoev — Developer Portfolio

A Next.js App Router portfolio with:
- React Server and Client Components
- MDX blog posts
- Dynamic project and post routes
- Static generation with `generateStaticParams`
- ISR using `revalidate`
- Suspense and route-level loading UI
- Client-side project preview modal
- Responsive dark UI

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Customize

1. Update GitHub, Telegram and email links in `app/contact/page.tsx` and `components/home/Hero.tsx`.
2. Edit projects in `lib/projects.ts`.
3. Add `.mdx` files to `content/posts/` with frontmatter (`title`, `description`, `date`, `category`).
4. Update the About page with your own experience and verified skills.

## Build

```bash
npm run build
npm start
```

The example projects and biography are starter content. Replace any details that do not accurately describe you before publishing.
