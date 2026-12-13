import type { Metadata } from "next";
import Link from "next/link";
import { getAllCategories, getAllDocs } from "@/lib/mdx";
import SearchBox from "@/components/SearchBox";

export const metadata: Metadata = {
  title: "MIS & Excel Guide — Practical Formulas, Lookups, Pivot & Power Query",
  description:
    "Job par quick reference ke liye — MIS fundamentals se lekar practical MS Excel formulas, VLOOKUP, XLOOKUP, Pivot Tables aur Power Query tak.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    url: "/",
    title: "MIS & Excel Guide — Practical Formulas, Lookups, Pivot & Power Query",
    description:
      "Job par quick reference ke liye — MIS fundamentals se lekar practical MS Excel formulas, VLOOKUP, XLOOKUP, Pivot Tables aur Power Query tak.",
  },
};

export default function Home() {
  const docs = getAllDocs();
  const categories = getAllCategories();

  return (
    <div className="mx-auto max-w-5xl py-4 sm:py-8">
      <h1 className="mb-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
        📊 MIS &amp; Excel Guide
      </h1>
      <p className="mb-8 text-base text-gray-600 sm:text-lg dark:text-gray-400">
        Job par quick reference ke liye — MIS fundamentals se lekar practical
        MS Excel formulas aur reporting automation tak.
      </p>

      <div className="mb-10">
        <SearchBox
          docs={docs}
          placeholder="🔍 Guide search karein... (e.g. VLOOKUP, MIS, Pivot)"
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        {categories.map((cat) => {
          const catDocs = docs.filter((d) => d.category === cat.slug);
          return (
            <Link
              key={cat.slug}
              href={`/docs/${cat.slug}`}
              className="group rounded-xl border border-gray-200 p-6 transition hover:border-blue-400 hover:shadow-md dark:border-gray-800 dark:hover:border-blue-600"
            >
              <div className="flex items-center justify-between gap-2">
                <h2 className="text-xl font-bold text-gray-900 group-hover:text-blue-600 dark:text-gray-100 dark:group-hover:text-blue-400">
                  {cat.label}
                </h2>
                <span className="rounded-full bg-gray-100 px-2.5 py-0.5 text-xs font-medium text-gray-600 dark:bg-gray-800 dark:text-gray-300">
                  {catDocs.length} {catDocs.length === 1 ? "guide" : "guides"}
                </span>
              </div>
              <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
                {cat.description}
              </p>
            </Link>
          );
        })}
      </div>

      {docs.length > 0 && (
        <section className="mt-12">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-bold text-gray-900 dark:text-gray-100">
              Quick Start Guides
            </h2>
            <Link
              href="/docs"
              className="text-sm font-medium text-blue-600 hover:underline dark:text-blue-400"
            >
              View all ({docs.length}) →
            </Link>
          </div>
          <ul className="space-y-2.5">
            {docs.slice(0, 6).map((doc) => (
              <li key={doc.slug.join("/")}>
                <Link
                  href={`/docs/${doc.slug.join("/")}`}
                  className="flex items-center justify-between gap-4 rounded-lg border border-gray-200 px-4 py-3 transition hover:bg-gray-50 dark:border-gray-800 dark:hover:bg-gray-900"
                >
                  <div>
                    <p className="font-medium text-gray-900 dark:text-gray-100">
                      {doc.title}
                    </p>
                    {doc.description && (
                      <p className="mt-0.5 text-xs text-gray-500 dark:text-gray-400">
                        {doc.description}
                      </p>
                    )}
                  </div>
                  <span className="shrink-0 text-xs text-gray-400">→</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
