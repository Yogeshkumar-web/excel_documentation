import type { MDXComponents } from "next-mdx-remote-client";
import Callout from "./Callout";
import CodeBlock from "./CodeBlock";

export const mdxComponents: MDXComponents = {
  Callout,
  pre: CodeBlock,
  table: (props) => (
    <div className="not-prose my-5 overflow-x-auto rounded-lg border border-gray-200 dark:border-gray-800">
      <table className="min-w-full border-collapse text-left text-sm" {...props} />
    </div>
  ),
  th: (props) => (
    <th
      className="border-b border-r border-gray-200 bg-gray-100 px-3 py-2 font-semibold text-gray-900 last:border-r-0 dark:border-gray-800 dark:bg-gray-900 dark:text-gray-100"
      {...props}
    />
  ),
  td: (props) => (
    <td
      className="border-b border-r border-gray-200 px-3 py-2 text-gray-700 last:border-r-0 dark:border-gray-800 dark:text-gray-300"
      {...props}
    />
  ),
};
