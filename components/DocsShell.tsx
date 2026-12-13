"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { CategoryConfig, DocMeta } from "@/lib/mdx";
import SearchBox from "./SearchBox";

interface DocsShellProps {
  categories: CategoryConfig[];
  tree: Record<string, DocMeta[]>;
  docs: DocMeta[];
  children: ReactNode;
}

function SidebarLinks({
  categories,
  tree,
  pathname,
  onNavigate,
}: {
  categories: CategoryConfig[];
  tree: Record<string, DocMeta[]>;
  pathname: string;
  onNavigate?: () => void;
}) {
  const navItemClass = (active: boolean) =>
    `block rounded-md px-2.5 py-1.5 text-sm transition ${
      active
        ? "bg-blue-50 font-semibold text-blue-700 dark:bg-blue-950/60 dark:text-blue-300"
        : "text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800/70"
    }`;

  return (
    <nav aria-label="Documentation navigation" className="space-y-5">
      <div className="space-y-1">
        <Link
          href="/"
          onClick={onNavigate}
          className={navItemClass(pathname === "/")}
        >
          🏠 Home
        </Link>
        <Link
          href="/docs"
          onClick={onNavigate}
          className={navItemClass(pathname === "/docs")}
        >
          📚 All Guides
        </Link>
      </div>

      {categories.map((category) => {
        const categoryDocs = tree[category.slug] ?? [];
        const categoryHref = `/docs/${category.slug}`;
        const isCategoryActive = pathname === categoryHref;

        return (
          <div key={category.slug}>
            <Link
              href={categoryHref}
              onClick={onNavigate}
              className={`mb-1.5 block rounded px-2.5 py-1 text-xs font-bold uppercase tracking-wider transition ${
                isCategoryActive
                  ? "text-blue-700 dark:text-blue-300"
                  : "text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-100"
              }`}
            >
              {category.label}
            </Link>
            <ul className="space-y-0.5">
              {categoryDocs.map((doc) => {
                const href = `/docs/${doc.slug.join("/")}`;
                const active = pathname === href;
                return (
                  <li key={href}>
                    <Link
                      href={href}
                      onClick={onNavigate}
                      aria-current={active ? "page" : undefined}
                      className={navItemClass(active)}
                    >
                      {doc.title}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        );
      })}
    </nav>
  );
}

export default function DocsShell({
  categories,
  tree,
  docs,
  children,
}: DocsShellProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();
  const desktopSidebarRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const activeLink = desktopSidebarRef.current?.querySelector<HTMLElement>(
      '[aria-current="page"]'
    );
    activeLink?.scrollIntoView({ block: "nearest" });
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setMobileOpen(false);
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-30 border-b border-gray-200 bg-white/95 backdrop-blur dark:border-gray-800 dark:bg-gray-950/95">
        <div className="mx-auto flex h-14 max-w-[96rem] items-center justify-between gap-2 px-3 sm:gap-4 sm:px-6 lg:px-8">
          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileOpen}
              className="rounded-md border border-gray-200 px-2.5 py-1.5 text-sm font-medium text-gray-700 hover:bg-gray-100 md:hidden dark:border-gray-800 dark:text-gray-200 dark:hover:bg-gray-800"
            >
              {mobileOpen ? "✕" : "☰"}
            </button>
            <Link
              href="/"
              className="flex items-center gap-1.5 whitespace-nowrap text-sm font-bold tracking-tight text-gray-900 sm:gap-2 sm:text-base dark:text-gray-100"
            >
              <span>📊</span>
              <span className="sm:hidden">MIS &amp; Excel</span>
              <span className="hidden sm:inline">MIS &amp; Excel Guide</span>
            </Link>
          </div>

          <div className="flex min-w-0 flex-1 items-center justify-end gap-3 sm:gap-4">
            <SearchBox docs={docs} compact placeholder="🔍 Search... (Ctrl+K)" />
            <Link
              href="/docs"
              className="hidden shrink-0 text-sm font-medium text-gray-600 hover:text-gray-900 sm:inline-block dark:text-gray-400 dark:hover:text-gray-100"
            >
              All Guides
            </Link>
          </div>
        </div>
      </header>

      {mobileOpen && (
        <div className="fixed inset-0 top-14 z-30 flex md:hidden">
          <div
            className="fixed inset-0 top-14 bg-black/40"
            onClick={() => setMobileOpen(false)}
            aria-hidden="true"
          />
          <aside className="relative z-10 h-full w-[min(19rem,85vw)] overflow-y-auto border-r border-gray-200 bg-white p-4 dark:border-gray-800 dark:bg-gray-950">
            <SidebarLinks
              categories={categories}
              tree={tree}
              pathname={pathname}
              onNavigate={() => setMobileOpen(false)}
            />
          </aside>
        </div>
      )}

      <div className="mx-auto flex w-full max-w-[96rem] flex-1">
        <aside
          ref={desktopSidebarRef}
          className="sticky top-14 hidden h-[calc(100vh-3.5rem)] w-64 shrink-0 overflow-y-auto border-r border-gray-200 p-4 md:block lg:w-72 dark:border-gray-800"
        >
          <SidebarLinks
            categories={categories}
            tree={tree}
            pathname={pathname}
          />
        </aside>

        <main className="min-w-0 flex-1 px-4 py-6 sm:px-8 sm:py-8 lg:px-10">
          {children}
        </main>
      </div>
    </div>
  );
}
