# Project Index — MIS & Excel Guide (`docs`)

> Quick-reference codebase index for fast navigation and development.
> Detailed indexes live in [`project-index/`](./project-index/):
> - [`project-index/architecture.md`](./project-index/architecture.md) — Routes, data flow, RSC/client boundaries, styling, and Next.js 16.5.1 config
> - [`project-index/symbols.md`](./project-index/symbols.md) — File-by-file exports, types, props, and function signatures
> - [`project-index/content-and-issues.md`](./project-index/content-and-issues.md) — MDX content schema, inventory, and remaining backlog
> - [`PLAN.md`](./PLAN.md) — Implementation roadmap (Phases 1–3 completed)

## 1. Overview

- **Project**: MIS & Excel Guide (`name: "docs"`, `version: "0.1.0"`)
- **Purpose**: Hinglish/English practical documentation & quick-reference web app for MIS Executives (MIS fundamentals, Excel formulas, Pivot Tables, Reports & Automation).
- **Root Path**: `docs/` (Next.js App Router project; `tsconfig.json` maps `@/*` -> `./*`).

## 2. Tech Stack & Key Dependencies

| Area | Package / Tool | Version (`package.json`) |
| --- | --- | --- |
| Framework | `next` (App Router + Turbopack) | `16.5.1` |
| UI Runtime | `react`, `react-dom` | `19.3.1` |
| Styling | `tailwindcss`, `@tailwindcss/turbopack`, `@tailwindcss/typography`, `postcss`, `autoprefixer` | `4.3.3` / `4.3.3` / `0.5.20` / `8.5.35` / `10.7.1` |
| MDX Parsing & Rendering | `gray-matter`, `next-mdx-remote-client` | `^4.0.3`, `^3.0.0` |
| MDX Plugins | `remark-gfm`, `rehype-slug`, `rehype-pretty-code`, `shiki` | `^4.0.1`, `^6.0.0`, `^0.14.6`, `^4.6.1` |
| Tooling | `typescript`, `eslint`, `eslint-config-next`, `pnpm` | `^5`, `^10`, `16.5.1`, `pnpm@11.7.0` |

## 3. Commands

```bash
pnpm dev                # Start Next.js dev server (Turbopack)
pnpm build              # Production build (Next.js 16.5.1 + Turbopack)
pnpm start              # Serve production build
pnpm lint               # Run ESLint (eslint-config-next core-web-vitals + typescript)
pnpm exec tsc --noEmit  # Type-check TypeScript
```

## 4. Directory Map

| Path | Role |
| --- | --- |
| `app/` | App Router pages, root layout, global CSS, `robots.ts`, `sitemap.ts` |
| `components/` | Shared UI (`Sidebar`, `DocsShell`, `SearchBox`, `TableOfContents`, `Callout`, `MdxComponents`) |
| `lib/` | Filesystem MDX loader, category config, adjacency & TOC heading helpers (`lib/mdx.tsx`) |
| `content/` | Source `.mdx`/`.md` guides grouped by category folder (`mis/`, `excel/`) |
| `public/` | Default `create-next-app` SVG assets (`file.svg`, `globe.svg`, `next.svg`, `vercel.svg`, `window.svg`) |
| `project-index/` | Maintained codebase indexes for fast development |
| `PLAN.md` | Completed phased implementation plan |
| `AGENTS.md` | Next.js 16.5.1 agent rules (contains `next dev` managed blocks) + index pointers |
| `next.config.ts` | Next.js config (`cacheComponents: true`, `partialPrefetching: true`, Turbopack CSS loader) |
