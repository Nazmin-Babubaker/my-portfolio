import type { MetadataRoute } from "next";

/** Generates robots.txt pointing crawlers to the sitemap. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: "https://nzabbkr.vercel.app/sitemap.xml",
  };
}
