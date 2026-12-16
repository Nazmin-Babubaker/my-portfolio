import type { MetadataRoute } from "next";

/** Generates sitemap.xml for search engine indexing. */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://nzabbkr.vercel.app/",
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
