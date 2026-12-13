"use client";

import { useEffect, useRef, useState, type ComponentPropsWithoutRef } from "react";

type PreProps = ComponentPropsWithoutRef<"pre"> & {
  "data-language"?: string;
  "data-theme"?: string;
};

export default function CodeBlock({
  children,
  className,
  style,
  ...props
}: PreProps) {
  const preRef = useRef<HTMLPreElement>(null);
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const language = props["data-language"];

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  async function handleCopy() {
    const raw = preRef.current?.innerText ?? preRef.current?.textContent ?? "";
    const text = raw.replace(/\n$/, "");
    if (!text) return;

    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = text;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
    }

    setCopied(true);
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div className="not-prose my-5 overflow-hidden rounded-lg border border-gray-800 bg-[#24292e] text-[#e1e4e8]">
      <div className="flex items-center justify-between border-b border-gray-700/70 bg-[#1f2428] px-3.5 py-1.5 text-xs">
        <span className="font-mono text-[11px] uppercase tracking-wider text-gray-400">
          {language || "code"}
        </span>
        <button
          type="button"
          onClick={handleCopy}
          aria-label="Copy code to clipboard"
          className="inline-flex items-center gap-1 rounded border border-gray-700 bg-gray-800/80 px-2 py-0.5 font-sans text-xs font-medium text-gray-200 transition hover:border-gray-500 hover:bg-gray-700"
        >
          {copied ? "✓ Copied!" : "Copy"}
        </button>
      </div>
      <pre
        ref={preRef}
        {...props}
        style={style}
        className={`m-0 overflow-x-auto bg-transparent p-4 font-mono text-[13px] leading-relaxed ${className ?? ""}`}
      >
        {children}
      </pre>
    </div>
  );
}
