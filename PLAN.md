# Implementation Plan — MIS & Excel Personal Documentation App

> Created: 2026-12-13
> Status: **Completed (Phases 1–3 implemented & verified)**
> Goal: Make the foundation rock-solid (clean build, typography, types, SEO) and upgrade docs navigation so writing and reading MIS + MS Excel Markdown/MDX guides is effortless.

---

## Part 1: Current Assessment

### A. Foundation — Verdict: **Right direction, needs key fixes before scaling content**

**What is working well:**
- Next.js App Router + local `content/<category>/<slug>.mdx` files is ideal for a personal docs site (no DB, Git-friendly, simple to author).
- `gray-matter`, `remark-gfm`, `rehype-slug`, and `rehype-pretty-code` (`shiki`) give tables, heading IDs, and syntax highlighting.
- `<Callout>` (`info`, `tip`, `warning`) and styled tables in `components/MdxComponents.tsx` fit MIS & Excel tutorials well.

**Foundation issues found:**
1. **`pnpm build` fails** on `/docs/[...slug]` (`cacheComponents: true` in `next.config.ts` rejects uncached/runtime `params` & async `MDXRemote` outside `<Suspense>` / `"use cache"`).
2. **Missing typography styles**: `app/layout.tsx` and `app/docs/page.tsx` use `prose`, `dark:prose-invert`, and `not-prose`, but `@tailwindcss/typography` is not installed or configured.
3. **MDX page header missing**: `app/docs/[...slug]/page.tsx` renders `doc.content` only—`frontmatter.title`, `description`, and `tags` are never rendered on the page.
4. **Metadata routes & hardcoded domain**: `app/robot.tsx` is misnamed (Next.js requires `app/robots.ts`), `app/sitemap.tsx` should be `app/sitemap.ts`, and both hardcode `https://your-domain.vercel.app`.
5. **Font & lint cleanup**: `geistSans` and `geistMono` in `app/layout.tsx` are unused (2 ESLint warnings), and `app/globals.css` hardcodes `Arial, Helvetica, sans-serif`.
6. **Loader & dependency cleanup**: `lib/mdx.tsx` `getDocBySlug` returns a partial object cast `as Doc` (missing `DocMeta` fields) and lacks a missing-dir/path-safety guard; `package.json` includes unused `next-mdx-remote` alongside `next-mdx-remote-client`.
7. **Broken sample MDX**: `content/excel/vlookup-xlookup.mdx` ends mid-code-block (unclosed ```` ```excel ````).

---

### B. Docs Navigation — Verdict: **Basic skeleton only; several UX gaps & 1 broken link**

**Navigation gaps found:**
1. **Home category cards 404**: `app/page.tsx` links cards to `/docs/${firstDoc.slug[0]}` (e.g. `/docs/excel`), which has no route or file and returns 404.
2. **No link back to Home / All Guides**: Sidebar title `"📊 MIS & Excel Guide"` in `components/Sidebar.tsx` is plain `<h2>`, not a `<Link href="/">`, and `/docs` is not linked from the sidebar.
3. **No active state in Sidebar**: Users cannot see which guide is currently open.
4. **Not mobile-friendly**: Fixed `w-64` sidebar sits beside `<main>` on all screen sizes with no mobile menu/drawer.
5. **Search only on Home (`/`)**: `SearchBox` is unavailable while reading any `/docs/...` page, and it ignores `description` and `tags`.
6. **No Breadcrumbs or Prev / Next pagination**: Readers cannot move sequentially through a category (e.g., MIS Lesson 1 → Lesson 2) or see `Home / Category / Guide`.
7. **Category labels & order**: `getDocsTree()` sorts alphabetically (`excel` before `mis`) and displays raw folder names (`mis`, `excel`) instead of custom display titles and intentional learning order (`MIS` first, then `MS Excel`, etc.).
8. **No On-Page Table of Contents (TOC)**: `rehype-slug` already creates heading `id`s, but long Excel/MIS guides lack a quick section jump list.

---

## Part 2: Phased Implementation Plan

### Phase 1 — Fix Foundation & Build (Must-Have First)

1. **Fix `pnpm build` (`cacheComponents: true` compatibility)**
   - Update `app/docs/[...slug]/page.tsx` using Next.js 16.5.1 patterns (`node_modules/next/dist/docs/app/getting-started/caching.md`): wrap the async slug/MDX rendering child in `<Suspense>` and/or cache guide loading/rendering with `"use cache"` + `cacheLife`, then verify `pnpm build` passes cleanly.
2. **Install & configure `@tailwindcss/typography`**
   - Install `@tailwindcss/typography` as a dev dependency and register `@plugin "@tailwindcss/typography";` in `app/globals.css` so `prose`, `dark:prose-invert`, and `not-prose` style all Markdown elements properly.
3. **Fix fonts, ESLint warnings, and unused package**
   - Apply `${geistSans.variable} ${geistMono.variable}` in `app/layout.tsx` and use `var(--font-sans)` / `var(--font-mono)` in `app/globals.css`.
   - Remove unused `next-mdx-remote` from `package.json`.
4. **Fix SEO metadata routes**
   - Rename `app/robot.tsx` → `app/robots.ts` and `app/sitemap.tsx` → `app/sitemap.ts`.
   - Read site URL from `process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"`.
5. **Harden `lib/mdx.tsx`**
   - Make `getDocBySlug()` return a complete `Doc` object (`title`, `description`, `category`, `order`, `tags`, `plainText`, `content`, `frontmatter`) and add safe path normalization (`path.resolve`) inside `CONTENT_DIR`.
   - Add category config/metadata helper (`CATEGORIES` map for display name & sort order: e.g. `mis` → `"MIS Fundamentals"` order 1, `excel` → `"MS Excel Guides"` order 2).
   - Extract full searchable text (strip MDX JSX tags too, include `title`, `description`, `tags`).

### Phase 2 — Fix & Upgrade Docs Navigation

1. **Fix Category Routing & Category Landing Pages**
   - In `app/docs/[...slug]/page.tsx` (or `getCategoryBySlug`), if `slug.length === 1` matches a known category (e.g. `/docs/mis` or `/docs/excel`), render a clean Category Overview page listing all guides in that category in `order`.
   - This immediately fixes the Home page category card links (`/docs/mis`, `/docs/excel`) and gives each topic a proper hub.
2. **Upgrade Layout & Responsive Sidebar (`components/Sidebar.tsx`, new `components/MobileNav.tsx` / `components/SidebarNav.tsx`)**
   - Turn the sidebar header into `<Link href="/">` and add a `"📚 All Guides"` (`/docs`) link.
   - Split a small `"use client"` `SidebarNav` component using `usePathname()` to highlight the active guide and expand/group categories clearly.
   - Add a responsive top bar (with site title, quick search trigger, and mobile drawer toggle) so the docs work cleanly on both phone and desktop.
3. **Global Search (`components/SearchBox.tsx`)**
   - Include `SearchBox` in the top header (or sidebar) across all pages—not just `/`—and search across `title`, `description`, `tags`, and body text.
4. **Guide Page Chrome (`app/docs/[...slug]/page.tsx`)**
   - Render Breadcrumbs (`Home / Category / Guide Title`), frontmatter `title` (`<h1>`), `description`, and `tags` badges above `<MDXRemote />`.
   - Render `← Previous` / `Next →` guide cards at the bottom of each guide using the sorted `getAllDocs()` list.

### Phase 3 — Reading Experience & Content Authoring Setup

1. **On-Page Table of Contents ("On this page")**
   - Extract `h2` / `h3` headings from `doc.content` (matching `rehype-slug` IDs) and show a sticky right-hand TOC on desktop (`xl:block`) for long Excel formula & MIS guides.
2. **MDX Authoring Components & Template**
   - Keep `<Callout type="info | tip | warning">`, and optionally add small MIS/Excel-specific helpers as needed (e.g. `<Shortcut keys={["Ctrl", "Shift", "L"]} />` or `<FormulaBox>`).
   - Fix `content/excel/vlookup-xlookup.mdx` and structure starter guides:
     - `content/mis/fundamentals.mdx` (MIS kya hota hai, kyun zaruri hai, daily workflow, KPIs)
     - `content/excel/vlookup-xlookup.mdx` (Practical lookup comparison)
     - Future categories ready out of the box (e.g. `content/mis/`, `content/excel/`, `content/reporting/`).
3. **Update Index Files**
   - Sync `PROJECT_INDEX.md` and `project-index/*.md` after each phase completes.

---

## Verification Checklist (After Each Phase)

- `pnpm exec tsc --noEmit` — 0 TypeScript errors
- `pnpm lint` — 0 ESLint errors, 0 warnings
- `pnpm build` — full Next.js production build & prerender succeeds
- Manual route check: `/`, `/docs`, `/docs/mis`, `/docs/mis/fundamentals`, `/docs/excel`, `/docs/excel/vlookup-xlookup`, `/robots.txt`, `/sitemap.xml`
