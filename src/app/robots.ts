import type { MetadataRoute } from "next";
import { robotsFor } from "@/lib/sitemap";

export default function robots(): MetadataRoute.Robots {
  return robotsFor("ro");
}
