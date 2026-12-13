"use client";

import { useState, useMemo, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import type { DocMeta } from "@/lib/mdx";

interface SearchBoxProps {
  docs: DocMeta[];
  placeholder?: string;
  compact?: boolean;
  onNavigate?: () => void;
}

export default function SearchBox({
  docs,
  placeholder = "🔍 Search guides... (Ctrl+K)",
  compact = false,
  onNavigate,
}: SearchBoxProps) {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const router = useRouter();
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        inputRef.current?.focus();
        setOpen(true);
      } else if (e.key === "Escape") {
        setOpen(false);
        inputRef.current?.blur();
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const results = useMemo<DocMeta[]>(() => {
    const trimmed = query.trim().toLowerCase();
    if (trimmed.length < 2) return [];

    return docs
      .map((doc) => {
        const titleMatch = doc.title.toLowerCase().includes(trimmed) ? 3 : 0;
        const tagMatch = doc.tags.some((t) => t.toLowerCase().includes(trimmed))
          ? 2
          : 0;
        const descMatch = doc.description.toLowerCase().includes(trimmed)
          ? 2
          : 0;
        const bodyMatch = doc.plainText.toLowerCase().includes(trimmed) ? 1 : 0;
        return { doc, score: titleMatch + tagMatch + descMatch + bodyMatch };
      })
      .filter((item) => item.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 8)
      .map((item) => item.doc);
  }, [query, docs]);

  function navigateTo(slug: string[]) {
    router.push(`/docs/${slug.join("/")}`);
    setQuery("");
    setOpen(false);
    onNavigate?.();
  }

  return (
    <div
      ref={containerRef}
      className={`relative w-full ${
        compact ? "min-w-0 max-w-44 sm:max-w-xs md:max-w-sm" : "max-w-lg"
      }`}
    >
      <input
        ref={inputRef}
        type="search"
        value={query}
        onFocus={() => setOpen(true)}
        onChange={(e) => {
          setQuery(e.target.value);
          setOpen(true);
        }}
        placeholder={placeholder}
        aria-label="Search guides"
        className="w-full rounded-lg border border-gray-300 bg-white px-3.5 py-1.5 text-sm text-gray-900 placeholder:text-gray-400 focus:border-blue-500 focus:outline-none dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
      />
      {open && query.trim().length >= 2 && (
        <div
          className={`absolute z-40 mt-1.5 max-h-[70vh] overflow-y-auto rounded-lg border border-gray-200 bg-white shadow-lg dark:border-gray-800 dark:bg-gray-900 ${
            compact
              ? "right-0 w-[min(22rem,calc(100vw-1.5rem))] sm:left-0 sm:w-full"
              : "right-0 left-0"
          }`}
        >
          {results.length > 0 ? (
            <ul>
              {results.map((r) => (
                <li
                  key={r.slug.join("/")}
                  className="border-b border-gray-100 last:border-b-0 dark:border-gray-800"
                >
                  <button
                    type="button"
                    onClick={() => navigateTo(r.slug)}
                    className="block w-full px-3.5 py-2.5 text-left text-sm hover:bg-gray-50 dark:hover:bg-gray-800"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-medium text-gray-900 dark:text-gray-100">
                        {r.title}
                      </span>
                      <span className="shrink-0 rounded bg-gray-100 px-1.5 py-0.5 text-[11px] uppercase text-gray-600 dark:bg-gray-800 dark:text-gray-400">
                        {r.category}
                      </span>
                    </div>
                    {r.description && (
                      <p className="mt-0.5 line-clamp-1 text-xs text-gray-500 dark:text-gray-400">
                        {r.description}
                      </p>
                    )}
                  </button>
                </li>
              ))}
            </ul>
          ) : (
            <p className="px-3.5 py-3 text-xs text-gray-500 dark:text-gray-400">
              No guides found for &ldquo;{query.trim()}&rdquo;.
            </p>
          )}
        </div>
      )}
    </div>
  );
}
