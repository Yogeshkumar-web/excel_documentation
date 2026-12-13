# Symbols & File Index

> Exact exported symbols, types, signatures, and dependencies observed in source files.

## `lib/mdx.tsx`

Filesystem loader and helpers for `.md` / `.mdx` guides under `path.join(process.cwd(), "content")`.

- **Constants**:
  - `SITE_URL`: resolved from `NEXT_PUBLIC_SITE_URL`, `VERCEL_PROJECT_PRODUCTION_URL`, `VERCEL_URL`, or `http://localhost:3000`
- **Types**:
  - `CategoryConfig`: `{ slug: string; label: string; description: string; order: number }`
  - `DocMeta`: `{ slug: string[]; title: string; description: string; category: string; order: number; tags: string[]; plainText: string }`
  - `Doc extends DocMeta`: `{ content: string; frontmatter: Record<string, unknown> }`
  - `TocHeading`: `{ id: string; text: string; level: 2 | 3 }`
- **Functions**:
  - `getCategoryConfig(category: string): CategoryConfig` — returns known `CATEGORY_META` entry (`mis` order 1, `excel` order 2) or title-cased fallback (order 999).
  - `getAllDocs(): DocMeta[]` — walks `content/`, infers title from frontmatter -> leading H1 -> filename, infers numeric order from `order` -> filename prefix (`01.`) -> `level`/`lesson`, and sorts by category order, category slug, guide `order`, then `title`.
  - `getDocBySlug(slugArray: string[]): Doc | null` — normalizes & validates path within `CONTENT_DIR`, strips redundant leading `# H1` matching page header, and returns full `Doc` or `null`.
  - `getDocsTree(): Record<string, DocMeta[]>` — groups `getAllDocs()` by `category`.
  - `getAllCategories(): CategoryConfig[]` — returns sorted category metadata for categories present in `content/`.
  - `getDocsByCategory(category: string): DocMeta[]` — filters `getAllDocs()` by `category`.
  - `getAdjacentDocs(slugArray: string[]): { prev: DocMeta | null; next: DocMeta | null }` — sequential prev/next guides across sorted `getAllDocs()`.
  - `extractHeadings(content: string): TocHeading[]` — extracts H2/H3 headings outside code fences with `rehype-slug`-compatible IDs.

## `components/`

| File | Exports | Props / Shape | Purpose |
| --- | --- | --- | --- |
| `components/Callout.tsx` | `default Callout` | `{ type?: "info" \| "note" \| "tip" \| "warning"; children: ReactNode }` | Styled callout box with safe fallback |
| `components/CodeBlock.tsx` | `default CodeBlock` (`"use client"`) | `ComponentPropsWithoutRef<"pre">` + `data-language` | Code block header with language badge and Copy button |
| `components/MdxComponents.tsx` | `mdxComponents: MDXComponents` | Maps `Callout`, `pre` (`CodeBlock`), `table`, `th`, `td` | Custom components for `MDXRemote` |
| `components/SearchBox.tsx` | `default SearchBox` (`"use client"`) | `{ docs: DocMeta[]; placeholder?: string; compact?: boolean; onNavigate?: () => void }` | Weighted search with `Ctrl+K` / `Escape` |
| `components/DocsShell.tsx` | `default DocsShell` (`"use client"`) | `{ categories: CategoryConfig[]; tree: Record<string, DocMeta[]>; docs: DocMeta[]; children: ReactNode }` | Sticky header, mobile drawer, sticky active sidebar nav |
| `components/Sidebar.tsx` | `default Sidebar` | `{ children?: ReactNode }` | Server wrapper loading docs data for `DocsShell` |
| `components/TableOfContents.tsx` | `default TableOfContents` (`"use client"`) | `{ headings: TocHeading[] }` | Sticky `xl:block` "On this page" TOC with `IntersectionObserver` scroll-spy |

## `app/`

| File | Exports | Notes |
| --- | --- | --- |
| `app/layout.tsx` | `metadata: Metadata`, `default RootLayout` | Configures `metadataBase`, canonical `/`, OpenGraph, Twitter, robots, Geist font variables, wraps `{children}` in `<Sidebar>` |
| `app/page.tsx` | `metadata: Metadata`, `default Home` | Home SEO metadata + Hero, `<SearchBox />`, ordered category cards, Quick Start list |
| `app/docs/page.tsx` | `metadata: Metadata`, `default DocsIndex` | Canonical `/docs`, OG metadata, category-grouped index of all guides |
| `app/docs/[...slug]/page.tsx` | `generateStaticParams`, `generateMetadata`, `default DocPage` | Full article/category SEO metadata (fallback description from `plainText`), `<Suspense>` + `"use cache"` `CachedDocOrCategory` |
| `app/sitemap.ts` | `default sitemap(): MetadataRoute.Sitemap` | Emits `/`, `/docs`, `/docs/<cat>`, and `/docs/<cat>/<slug>` |
| `app/robots.ts` | `default robots(): MetadataRoute.Robots` | Allows `*` on `/`, points sitemap to `${SITE_URL}/sitemap.xml` |
| `app/apple-icon.tsx` | `size`, `contentType`, `default AppleIcon` | `180x180` PNG Apple Touch Icon via `ImageResponse` |
| `app/opengraph-image.tsx` | `alt`, `size`, `contentType`, `default OpenGraphImage` | `1200x630` PNG social share image via `ImageResponse` |
