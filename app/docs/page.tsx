import Link from "next/link";
import type { Metadata } from "next";
import { getAllCategories, getAllDocs, getDocsTree } from "@/lib/mdx";

export const metadata: Metadata = {
  title: "All Guides",
  description:
    "Category-wise sabhi MIS aur MS Excel documentation guides — Excel Basics se Power Query tak.",
  alternates: {
    canonical: "/docs",
  },
  openGraph: {
    url: "/docs",
    title: "All Guides | MIS & Excel Guide",
    description:
      "Category-wise sabhi MIS aur MS Excel documentation guides — Excel Basics se Power Query tak.",
  },
};

export default function DocsIndex() {
  const docs = getAllDocs();
  const categories = getAllCategories();
  const tree = getDocsTree();

  return (
    <div className="mx-auto max-w-5xl">
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold tracking-tight">
          📚 All Guides ({docs.length})
        </h1>
        <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
          Category-wise sabhi MIS aur MS Excel documentation guides.
        </p>
      </div>

      <div className="space-y-10">
        {categories.map((cat) => {
          const catDocs = tree[cat.slug] ?? [];
          return (
            <section key={cat.slug}>
              <div className="mb-3 flex items-baseline justify-between border-b border-gray-200 pb-2 dark:border-gray-800">
                <Link
                  href={`/docs/${cat.slug}`}
                  className="text-xl font-bold text-gray-900 hover:text-blue-600 dark:text-gray-100 dark:hover:text-blue-400"
                >
                  {cat.label}
                </Link>
                <span className="text-xs text-gray-500">
                  {catDocs.length} {catDocs.length === 1 ? "guide" : "guides"}
                </span>
              </div>
              <ul className="space-y-3">
                {catDocs.map((d) => (
                  <li key={d.slug.join("/")}>
                    <Link
                      href={`/docs/${d.slug.join("/")}`}
                      className="block rounded-lg border border-gray-200 p-4 transition hover:bg-gray-50 dark:border-gray-800 dark:hover:bg-gray-900"
                    >
                      <span className="font-semibold text-gray-900 dark:text-gray-100">
                        {d.title}
                      </span>
                      {d.description && (
                        <span className="mt-1 block text-sm text-gray-500 dark:text-gray-400">
                          {d.description}
                        </span>
                      )}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </div>
    </div>
  );
}
