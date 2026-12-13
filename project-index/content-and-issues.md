# Content Schema & Backlog

## 1. Content Directory (`content/`)

Guides live in `content/<category>/<slug>.mdx` (or `.md`). Do **not** place non-guide `.md`/`.mdx` files inside `content/`, because `lib/mdx.tsx` recursively indexes every `.md`/`.mdx` file there as a published guide.

### Frontmatter Schema

```yaml
---
title: "Page Title"       # Optional if guide starts with `# Title` or `NN.Name.mdx`
description: "Short summary shown in metadata, cards, and search"
category: "excel"         # Defaults to top-level folder name if omitted
order: 1                  # Optional; falls back to filename `NN.` prefix or `level`/`lesson`
tags: ["tag1", "tag2"]    # Optional array of tags (indexed in SearchBox)
---
```

### Category Ordering & Labels

Configured in `CATEGORY_META` inside `lib/mdx.tsx`:
- `mis` → **MIS Fundamentals** (`order: 1`)
- `excel` → **MS Excel Guides** (`order: 2`)
- Any new folder added under `content/<new-cat>/` works automatically with a title-cased label and `order: 999`.

### Available MDX Features

- **GFM**: Tables, task lists, strikethrough (`remark-gfm`)
- **Heading anchors & TOC**: Auto IDs (`rehype-slug`) + sticky right-hand `<TableOfContents />` with scroll-spy highlighting for `##` / `###` headings
- **Code blocks**: Highlighted via `rehype-pretty-code` (`theme: "github-dark"`) + `shiki`
- **Custom components** (`components/MdxComponents.tsx`):
  - `<Callout type="info | note | tip | warning">...</Callout>`
  - Styled responsive `<table>`, `<th>`, `<td>` wrappers

### Current Content Inventory (`content/excel/`, 15 guides)

| File | Route | Order |
| --- | --- | --- |
| `content/excel/01.Baiscs.mdx` | `/docs/excel/01.Baiscs` | `1` |
| `content/excel/02.Maths_Formulas.mdx` | `/docs/excel/02.Maths_Formulas` | `2` |
| `content/excel/03.Logical_Functions.mdx` | `/docs/excel/03.Logical_Functions` | `3` |
| `content/excel/04.Conditional_Aggregate_Functions.mdx` | `/docs/excel/04.Conditional_Aggregate_Functions` | `4` |
| `content/excel/05.Text_Functions.mdx` | `/docs/excel/05.Text_Functions` | `5` |
| `content/excel/06.Date_Time_Functions.mdx` | `/docs/excel/06.Date_Time_Functions` | `6` |
| `content/excel/07.Information_Functions.mdx` | `/docs/excel/07.Information_Functions` | `7` |
| `content/excel/08.Reference_Functions.mdx` | `/docs/excel/08.Reference_Functions` | `8` |
| `content/excel/09.Important_Features_Tools.mdx` | `/docs/excel/09.Important_Features_Tools` | `9` |
| `content/excel/10.vlookup.mdx` | `/docs/excel/10.vlookup` | `10` |
| `content/excel/11.hlookup.mdx` | `/docs/excel/11.hlookup` | `11` |
| `content/excel/12.xlookup.mdx` | `/docs/excel/12.xlookup` | `12` |
| `content/excel/13.Pivot_Table.mdx` | `/docs/excel/13.Pivot_Table` | `13` |
| `content/excel/14.Power_Query.mdx` | `/docs/excel/14.Power_Query` | `14` |
| `content/excel/15.Power_Query_Use_Cases.mdx` | `/docs/excel/15.Power_Query_Use_Cases` | `15` |

---

## 2. Optional Future Enhancements

- Add `NEXT_PUBLIC_SITE_URL` in deployment env vars (auto-falls back to `VERCEL_PROJECT_PRODUCTION_URL` / `VERCEL_URL` / `http://localhost:3000`).
- Add `content/mis/` guides whenever ready (the `mis` category config is already wired in `lib/mdx.tsx`).
- Optional: add frontmatter `description` to guides `01`–`08` for richer search/card summaries.
