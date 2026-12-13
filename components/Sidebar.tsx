import type { ReactNode } from "react";
import { getAllCategories, getAllDocs, getDocsTree } from "@/lib/mdx";
import DocsShell from "./DocsShell";

export default function Sidebar({ children }: { children?: ReactNode }) {
  const categories = getAllCategories();
  const tree = getDocsTree();
  const docs = getAllDocs();

  return (
    <DocsShell categories={categories} tree={tree} docs={docs}>
      {children}
    </DocsShell>
  );
}
