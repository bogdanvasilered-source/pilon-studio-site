import type { MetadataRoute } from "next";
import { sitemapFor } from "@/lib/sitemap";

export default function sitemap(): MetadataRoute.Sitemap {
  return sitemapFor("en");
}
