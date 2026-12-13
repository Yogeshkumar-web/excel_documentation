import type { MetadataRoute } from "next";
import { getAllCategories, getAllDocs, SITE_URL } from "@/lib/mdx";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE_URL,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${SITE_URL}/docs`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    ...getAllCategories().map((cat) => ({
      url: `${SITE_URL}/docs/${cat.slug}`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: 0.85,
    })),
    ...getAllDocs().map((d) => ({
      url: `${SITE_URL}/docs/${d.slug.join("/")}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
