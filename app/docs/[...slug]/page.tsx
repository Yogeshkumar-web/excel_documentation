import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote-client/rsc";
import remarkGfm from "remark-gfm";
import rehypeSlug from "rehype-slug";
import rehypePrettyCode from "rehype-pretty-code";
import {
  extractHeadings,
  getAdjacentDocs,
  getAllCategories,
  getAllDocs,
  getCategoryConfig,
  getDocBySlug,
  getDocsByCategory,
} from "@/lib/mdx";
import { mdxComponents } from "@/components/MdxComponents";
import TableOfContents from "@/components/TableOfContents";

export function generateStaticParams(): { slug: string[] }[] {
  const categoryParams = getAllCategories().map((cat) => ({
    slug: [cat.slug],
  }));
  const docParams = getAllDocs().map((doc) => ({ slug: doc.slug }));
  return [...categoryParams, ...docParams];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string[] }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const doc = getDocBySlug(slug);
  if (doc) {
    const description =
      doc.description ||
      (doc.plainText
        ? `${doc.plainText.slice(0, 155).trim()}...`
        : `${doc.title} — practical MIS & MS Excel guide.`);
    const urlPath = `/docs/${slug.join("/")}`;

    return {
      title: doc.title,
      description,
      keywords: doc.tags.length > 0 ? doc.tags : undefined,
      alternates: {
        canonical: urlPath,
      },
      openGraph: {
        type: "article",
        title: doc.title,
        description,
        url: urlPath,
        tags: doc.tags.length > 0 ? doc.tags : undefined,
      },
      twitter: {
        card: "summary_large_image",
        title: doc.title,
        description,
      },
    };
  }
  if (slug.length === 1) {
    const categoryDocs = getDocsByCategory(slug[0]);
    if (categoryDocs.length > 0) {
      const cat = getCategoryConfig(slug[0]);
      const urlPath = `/docs/${cat.slug}`;
      return {
        title: cat.label,
        description: cat.description,
        alternates: {
          canonical: urlPath,
        },
        openGraph: {
          type: "website",
          title: cat.label,
          description: cat.description,
          url: urlPath,
        },
        twitter: {
          card: "summary_large_image",
          title: cat.label,
          description: cat.description,
        },
      };
    }
  }
  return {};
}

async function CachedDocOrCategory({ slug }: { slug: string[] }) {
  "use cache";
  const doc = getDocBySlug(slug);

  if (!doc && slug.length === 1) {
    const categoryDocs = getDocsByCategory(slug[0]);
    if (categoryDocs.length > 0) {
      const category = getCategoryConfig(slug[0]);
      return (
        <div className="mx-auto max-w-5xl">
          <nav
            aria-label="Breadcrumb"
            className="mb-4 flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400"
          >
            <Link href="/" className="hover:text-gray-900 dark:hover:text-gray-100">
              Home
            </Link>
            <span>/</span>
            <Link
              href="/docs"
              className="hover:text-gray-900 dark:hover:text-gray-100"
            >
              Docs
            </Link>
            <span>/</span>
            <span className="font-medium text-gray-900 dark:text-gray-100">
              {category.label}
            </span>
          </nav>

          <header className="mb-8 border-b border-gray-200 pb-6 dark:border-gray-800">
            <h1 className="text-3xl font-extrabold tracking-tight">
              {category.label}
            </h1>
            <p className="mt-2 text-base text-gray-600 dark:text-gray-400">
              {category.description}
            </p>
          </header>

          <ul className="space-y-3">
            {categoryDocs.map((item, idx) => (
              <li key={item.slug.join("/")}>
                <Link
                  href={`/docs/${item.slug.join("/")}`}
                  className="block rounded-xl border border-gray-200 p-4 transition hover:border-blue-400 hover:bg-gray-50 dark:border-gray-800 dark:hover:border-blue-600 dark:hover:bg-gray-900"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-semibold text-gray-900 dark:text-gray-100">
                      {idx + 1}. {item.title}
                    </span>
                    <span className="text-xs text-gray-400">→</span>
                  </div>
                  {item.description && (
                    <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                      {item.description}
                    </p>
                  )}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      );
    }
  }

  if (!doc) notFound();

  const category = getCategoryConfig(doc.category);
  const { prev, next } = getAdjacentDocs(slug);
  const headings = extractHeadings(doc.content);

  return (
    <div className="mx-auto flex max-w-6xl items-start gap-8 xl:gap-10">
      <div className="min-w-0 max-w-4xl flex-1">
      <nav
        aria-label="Breadcrumb"
        className="mb-4 flex flex-wrap items-center gap-2 text-xs text-gray-500 dark:text-gray-400"
      >
        <Link href="/" className="hover:text-gray-900 dark:hover:text-gray-100">
          Home
        </Link>
        <span>/</span>
        <Link
          href={`/docs/${category.slug}`}
          className="hover:text-gray-900 dark:hover:text-gray-100"
        >
          {category.label}
        </Link>
        <span>/</span>
        <span className="font-medium text-gray-900 dark:text-gray-100">
          {doc.title}
        </span>
      </nav>

      <header className="mb-8 border-b border-gray-200 pb-6 dark:border-gray-800">
        <h1 className="text-3xl font-extrabold tracking-tight text-gray-900 dark:text-gray-100">
          {doc.title}
        </h1>
        {doc.description && (
          <p className="mt-2 text-base text-gray-600 dark:text-gray-400">
            {doc.description}
          </p>
        )}
        {doc.tags.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-2">
            {doc.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-gray-100 px-2.5 py-0.5 text-xs font-medium text-gray-600 dark:bg-gray-800 dark:text-gray-300"
              >
                #{tag}
              </span>
            ))}
          </div>
        )}
      </header>

      <article className="prose prose-gray max-w-none dark:prose-invert">
        <MDXRemote
          source={doc.content}
          components={mdxComponents}
          options={{
            mdxOptions: {
              remarkPlugins: [remarkGfm],
              rehypePlugins: [
                rehypeSlug,
                [rehypePrettyCode, { theme: "github-dark" }],
              ],
            },
          }}
        />
      </article>

      {(prev || next) && (
        <nav
          aria-label="Guide pagination"
          className="mt-12 grid gap-4 border-t border-gray-200 pt-6 sm:grid-cols-2 dark:border-gray-800"
        >
          {prev ? (
            <Link
              href={`/docs/${prev.slug.join("/")}`}
              className="rounded-xl border border-gray-200 p-4 transition hover:border-blue-400 hover:bg-gray-50 dark:border-gray-800 dark:hover:border-blue-600 dark:hover:bg-gray-900"
            >
              <span className="block text-xs text-gray-500 dark:text-gray-400">
                ← Previous
              </span>
              <span className="mt-1 block font-semibold text-gray-900 dark:text-gray-100">
                {prev.title}
              </span>
            </Link>
          ) : (
            <div />
          )}
          {next && (
            <Link
              href={`/docs/${next.slug.join("/")}`}
              className="rounded-xl border border-gray-200 p-4 text-right transition hover:border-blue-400 hover:bg-gray-50 dark:border-gray-800 dark:hover:border-blue-600 dark:hover:bg-gray-900"
            >
              <span className="block text-xs text-gray-500 dark:text-gray-400">
                Next →
              </span>
              <span className="mt-1 block font-semibold text-gray-900 dark:text-gray-100">
                {next.title}
              </span>
            </Link>
          )}
        </nav>
      )}
      </div>

      <TableOfContents headings={headings} />
    </div>
  );
}

async function DocContent({ params }: { params: Promise<{ slug: string[] }> }) {
  const { slug } = await params;
  return <CachedDocOrCategory slug={slug} />;
}

export default function DocPage({
  params,
}: {
  params: Promise<{ slug: string[] }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-5xl py-8 text-sm text-gray-500 dark:text-gray-400">
          Loading guide...
        </div>
      }
    >
      <DocContent params={params} />
    </Suspense>
  );
}
