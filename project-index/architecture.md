# Architecture & Conventions Index

## 1. Route Map (`app/`)

| File | Route / Output | Rendering Type | Notes |
| --- | --- | --- | --- |
| `app/layout.tsx` | Wraps all routes | Server Component | `<html lang="hi">` with Geist font CSS variables; wraps `{children}` in `<Sidebar>` |
| `app/page.tsx` | `/` | Server Component | Reads `getAllCategories()` & `getAllDocs()`, renders `<SearchBox />`, category cards (`/docs/<category>`), and Quick Start list |
| `app/docs/page.tsx` | `/docs` | Server Component | Lists all guides grouped by `getAllCategories()` |
| `app/docs/[...slug]/page.tsx` | `/docs/<category>` & `/docs/<category>/<slug>` | Server + `<Suspense>` + `"use cache"` | Renders category overview pages (`slug.length === 1`) or full MDX guide with Breadcrumbs, Header, `<MDXRemote />`, Prev/Next pagination, and `<TableOfContents />` |
| `app/sitemap.ts` | `/sitemap.xml` | Metadata Route | Uses `SITE_URL`; includes `/`, `/docs`, categories, and all guide routes |
| `app/robots.ts` | `/robots.txt` | Metadata Route | Allows `*` on `/`, points sitemap to `${SITE_URL}/sitemap.xml` |
| `app/favicon.ico`, `app/icon.svg`, `app/apple-icon.tsx` | App Icons | Metadata Assets | Custom brand icon (`16/32/48` `.ico`, scalable `.svg`, `180x180` Apple touch icon) |
| `app/opengraph-image.tsx` | `/opengraph-image` | Metadata Asset | Generated `1200x630` social share OG card via `next/og` |

## 2. Data & Rendering Pipeline

```text
content/<category>/<guide>.mdx
        │
        ├── (list/search/nav) ──▶ lib/mdx.tsx: getAllDocs() / getAllCategories() / getDocsTree()
        │                              │
        │                              ├── components/Sidebar.tsx ─▶ components/DocsShell.tsx ("use client")
        │                              ├── app/page.tsx (Home + SearchBox)
        │                              ├── app/docs/page.tsx (Grouped All Guides)
        │                              └── app/sitemap.ts (URL entries)
        │
        └── (category / guide) ─▶ app/docs/[...slug]/page.tsx (<Suspense> -> CachedDocOrCategory "use cache")
                                       ├── getDocsByCategory() (if 1-segment category slug)
                                       └── getDocBySlug() + getAdjacentDocs() + extractHeadings()
                                              └── next-mdx-remote-client/rsc <MDXRemote />
                                                    ├── remarkPlugins: [remarkGfm]
                                                    ├── rehypePlugins: [rehypeSlug, [rehypePrettyCode, { theme: "github-dark" }]]
                                                    └── components: mdxComponents (Callout, styled table/th/td)
```

## 3. Server vs. Client Boundary

- **Server Components (default)**:
  - `app/layout.tsx`, `app/page.tsx`, `app/docs/page.tsx`, `app/docs/[...slug]/page.tsx`
  - `components/Sidebar.tsx` (reads filesystem via `lib/mdx.tsx` and passes serializable `categories`, `tree`, `docs` to `DocsShell`)
  - `components/MdxComponents.tsx`, `components/Callout.tsx`
- **Client Components (`"use client"`)**:
  - `components/DocsShell.tsx` — sticky header, mobile drawer toggle, sticky active sidebar nav via `usePathname()`, wraps `{children}` slot.
  - `components/TableOfContents.tsx` — sticky right-hand "On this page" TOC with `IntersectionObserver` scroll-spy highlighting.
  - `components/CodeBlock.tsx` — interactive code block wrapper with language label and clipboard Copy button.
  - `components/SearchBox.tsx` — weighted client-side search across `title`, `tags`, `description`, `plainText` with `Ctrl+K` / `⌘K` and `Escape` keyboard support.

## 4. Next.js `16.5.1` Configuration & Rules

`next.config.ts`:
- `cacheComponents: true` & `partialPrefetching: true` — dynamic `params` access is wrapped in `<Suspense>`, and guide/category rendering runs inside `CachedDocOrCategory` (`"use cache"`).
- `turbopack.rules["*.css"]` — routes CSS through `@tailwindcss/turbopack`.

Always consult `node_modules/next/dist/docs/` before modifying Next.js APIs, caching, metadata conventions, or route config.

## 5. Styling & Typography

- `app/globals.css`:
  - Tailwind CSS v4 (`@import "tailwindcss";`) + `@plugin "@tailwindcss/typography";`.
  - Uses `--font-sans` (`--font-geist-sans`) and `--font-mono` (`--font-geist-mono`) via `@theme inline`.
  - Includes `scroll-behavior: smooth`, `scroll-padding-top: 5rem`, and mobile overflow guards for inline code / `<pre>` blocks.
  - `prose prose-gray max-w-none dark:prose-invert` is applied directly to `<article>` inside `max-w-4xl` (within a `max-w-[96rem]` responsive shell) in `app/docs/[...slug]/page.tsx`.
