// app/sitemap.ts
import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const pages: Array<[string, number, MetadataRoute.Sitemap[number]["changeFrequency"]]> = [
    ["/", 1, "weekly"],
    ["/about", 0.8, "monthly"],
    ["/skill", 0.7, "monthly"],
    ["/showcase", 0.9, "weekly"],
    ["/services", 0.8, "monthly"],
    ["/experience", 0.7, "monthly"],
    ["/gaming", 0.7, "weekly"],
    ["/contact", 0.6, "yearly"],
  ];

  return pages.map(([path, priority, changeFrequency]) => ({
    url: `${SITE_URL}${path}`,
    lastModified: now,
    changeFrequency,
    priority,
  }));
}