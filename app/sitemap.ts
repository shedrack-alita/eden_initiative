import type { MetadataRoute } from "next";
import { pages } from "./content";
import { origin } from "./seo";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", ...Object.keys(pages).map((slug) => `/${slug}/`)].map(
    (path) => ({ url: origin + path }),
  );
}
