import type { MetadataRoute } from "next";
import { origin, preview } from "./seo";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: preview ? undefined : origin + "/sitemap.xml",
  };
}
