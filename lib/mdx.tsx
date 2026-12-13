import fs from "fs";
import path from "path";
import matter from "gray-matter";

const CONTENT_DIR = path.join(process.cwd(), "content");

const rawSiteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL}`
      : "http://localhost:3000");

export const SITE_URL = rawSiteUrl.replace(/\/$/, "");

export interface CategoryConfig {
  slug: string;
  label: string;
  description: string;
  order: number;
}

const CATEGORY_META: Record<string, Omit<CategoryConfig, "slug">> = {
  mis: {
    label: "MIS Fundamentals",
    description:
      "MIS kya hota hai, kyun zaruri hai, KPIs aur daily reporting workflow.",
    order: 1,
  },
  excel: {
    label: "MS Excel Guides",
    description:
      "Practical Excel formulas, lookups, pivot tables aur Power Query guides.",
    order: 2,
  },
};

export function getCategoryConfig(category: string): CategoryConfig {
  const known = CATEGORY_META[category];
  if (known) {
    return { slug: category, ...known };
  }
  const label = category
    .split(/[-_]/g)
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
  return {
    slug: category,
    label: label || category,
    description: `${label || category} guides and practical references.`,
    order: 999,
  };
}

export interface DocMeta {
  slug: string[];
  title: string;
  description: string;
  category: string;
  order: number;
  tags: string[];
  plainText: string;
}

export interface Doc extends DocMeta {
  content: string;
  frontmatter: Record<string, unknown>;
}

function toPlainText(content: string): string {
  return content
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/[#*`>\[\]\(\)|_-]/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 8000);
}

/**
 * Extracts a leading `# Heading` (skipping leading MDX comments) so files
 * without frontmatter still get clean titles and we avoid rendering duplicate H1s.
 */
function extractAndStripLeadingH1(content: string): {
  headingTitle: string | null;
  bodyWithoutLeadingH1: string;
} {
  const lines = content.split(/\r?\n/);
  let idx = 0;

  while (idx < lines.length) {
    const trimmed = lines[idx].trim();
    if (!trimmed) {
      idx++;
      continue;
    }
    if (trimmed.startsWith("{/*")) {
      while (idx < lines.length && !lines[idx].includes("*/}")) {
        idx++;
      }
      idx++;
      continue;
    }
    break;
  }

  if (idx < lines.length) {
    const h1Match = /^#\s+(.+?)\s*#*$/.exec(lines[idx].trim());
    if (h1Match) {
      const remaining = [...lines.slice(0, idx), ...lines.slice(idx + 1)].join(
        "\n"
      );
      return {
        headingTitle: h1Match[1].trim(),
        bodyWithoutLeadingH1: remaining.replace(/^\s+/, ""),
      };
    }
  }

  return { headingTitle: null, bodyWithoutLeadingH1: content };
}

function formatSlugTitle(lastSegment: string): string {
  const match = /^(\d+)\.(.+)$/.exec(lastSegment);
  const num = match ? Number.parseInt(match[1], 10) : null;
  const cleanName = (match ? match[2] : lastSegment)
    .replace(/[_-]+/g, " ")
    .trim();
  return num !== null ? `Level ${num}: ${cleanName}` : cleanName;
}

function inferOrder(slug: string[], data: Record<string, unknown>): number {
  if (typeof data.order === "number") return data.order;
  const last = slug[slug.length - 1] ?? "";
  const prefixMatch = /^(\d+)\./.exec(last);
  if (prefixMatch) return Number.parseInt(prefixMatch[1], 10);
  if (typeof data.level === "number") {
    const lesson = typeof data.lesson === "number" ? data.lesson : 0;
    return data.level * 100 + lesson;
  }
  return 999;
}

function parseDocMeta(
  slug: string[],
  data: Record<string, unknown>,
  content: string,
  headingTitle: string | null
): DocMeta {
  const fallbackTitle = headingTitle || formatSlugTitle(slug[slug.length - 1] ?? "");

  return {
    slug,
    title:
      typeof data.title === "string" && data.title.trim()
        ? data.title.trim()
        : fallbackTitle,
    description:
      typeof data.description === "string" ? data.description.trim() : "",
    category:
      typeof data.category === "string" && data.category.trim()
        ? data.category.trim()
        : slug[0] ?? "general",
    order: inferOrder(slug, data),
    tags: Array.isArray(data.tags)
      ? data.tags.filter((t): t is string => typeof t === "string")
      : [],
    plainText: toPlainText(content),
  };
}

export function getAllDocs(): DocMeta[] {
  if (!fs.existsSync(CONTENT_DIR)) return [];
  const docs: DocMeta[] = [];

  function walk(dir: string): void {
    const entries = fs.readdirSync(dir, { withFileTypes: true });
    for (const entry of entries) {
      const fullPath = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        walk(fullPath);
      } else if (/\.(md|mdx)$/.test(entry.name)) {
        const raw = fs.readFileSync(fullPath, "utf8");
        const { data, content } = matter(raw);
        const relative = path.relative(CONTENT_DIR, fullPath);
        const slug = relative.replace(/\.(md|mdx)$/, "").split(path.sep);
        const { headingTitle } = extractAndStripLeadingH1(content);
        docs.push(
          parseDocMeta(
            slug,
            data as Record<string, unknown>,
            content,
            headingTitle
          )
        );
      }
    }
  }

  walk(CONTENT_DIR);
  return docs.sort((a, b) => {
    const catOrderDiff =
      getCategoryConfig(a.category).order - getCategoryConfig(b.category).order;
    if (catOrderDiff !== 0) return catOrderDiff;
    const catNameDiff = a.category.localeCompare(b.category);
    if (catNameDiff !== 0) return catNameDiff;
    if (a.order !== b.order) return a.order - b.order;
    return a.title.localeCompare(b.title);
  });
}

export function getDocBySlug(slugArray: string[]): Doc | null {
  if (slugArray.length === 0) return null;
  const resolvedBase = path.resolve(CONTENT_DIR, ...slugArray);
  if (
    resolvedBase !== CONTENT_DIR &&
    !resolvedBase.startsWith(CONTENT_DIR + path.sep)
  ) {
    return null;
  }
  const filePath = [".mdx", ".md"]
    .map((ext) => resolvedBase + ext)
    .find(
      (candidate) => fs.existsSync(candidate) && fs.statSync(candidate).isFile()
    );
  if (!filePath) return null;
  const raw = fs.readFileSync(filePath, "utf8");
  const { data, content } = matter(raw);
  const frontmatter = data as Record<string, unknown>;
  const { headingTitle, bodyWithoutLeadingH1 } =
    extractAndStripLeadingH1(content);
  const meta = parseDocMeta(
    slugArray,
    frontmatter,
    bodyWithoutLeadingH1,
    headingTitle
  );
  return { ...meta, content: bodyWithoutLeadingH1, frontmatter };
}

export function getDocsTree(): Record<string, DocMeta[]> {
  const docs = getAllDocs();
  const tree: Record<string, DocMeta[]> = {};
  for (const doc of docs) {
    if (!tree[doc.category]) tree[doc.category] = [];
    tree[doc.category].push(doc);
  }
  return tree;
}

export function getAllCategories(): CategoryConfig[] {
  const tree = getDocsTree();
  return Object.keys(tree)
    .map(getCategoryConfig)
    .sort((a, b) => a.order - b.order || a.slug.localeCompare(b.slug));
}

export function getDocsByCategory(category: string): DocMeta[] {
  return getAllDocs().filter((doc) => doc.category === category);
}

export function getAdjacentDocs(slugArray: string[]): {
  prev: DocMeta | null;
  next: DocMeta | null;
} {
  const target = slugArray.join("/");
  const docs = getAllDocs();
  const index = docs.findIndex((doc) => doc.slug.join("/") === target);
  if (index === -1) return { prev: null, next: null };
  return {
    prev: index > 0 ? docs[index - 1] : null,
    next: index < docs.length - 1 ? docs[index + 1] : null,
  };
}

export interface TocHeading {
  id: string;
  text: string;
  level: 2 | 3;
}

function slugifyHeading(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\p{L}\p{N}\s-]/gu, "")
    .replace(/\s+/g, "-");
}

/**
 * Extracts H2 and H3 headings from MDX source (outside fenced code blocks)
 * with IDs matching rehype-slug / github-slugger conventions.
 */
export function extractHeadings(content: string): TocHeading[] {
  const headings: TocHeading[] = [];
  const seen = new Map<string, number>();
  let inFence = false;

  for (const line of content.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (/^(```|~~~)/.test(trimmed)) {
      inFence = !inFence;
      continue;
    }
    if (inFence) continue;

    const match = /^(#{2,3})\s+(.+?)\s*#*$/.exec(trimmed);
    if (!match) continue;

    const level = match[1].length as 2 | 3;
    const rawText = match[2]
      .replace(/`([^`]+)`/g, "$1")
      .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
      .replace(/[*_~]/g, "")
      .trim();

    if (!rawText) continue;
    const base = slugifyHeading(rawText);
    if (!base) continue;

    const count = seen.get(base) ?? 0;
    seen.set(base, count + 1);
    const id = count === 0 ? base : `${base}-${count}`;

    headings.push({ id, text: rawText, level });
  }

  return headings;
}
