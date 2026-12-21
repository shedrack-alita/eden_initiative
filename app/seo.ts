import type { Metadata } from "next";
import { name } from "./content";

export const origin = "https://edenisd.org";
export const preview = process.env.SITE_PREVIEW === "1";

export const organisation = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name,
  alternateName: "EDEN",
  url: origin + "/",
  logo: origin + "/assets/EDEN_Primary_Solid.svg",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Ibadan",
    addressRegion: "Oyo",
    addressCountry: "NG",
  },
};

export function pageMetadata(path: string, title: string, description: string): Metadata {
  const url = origin + path;
  const shareTitle = path === "/" ? name : title + " | EDEN";
  const image = {
    url: origin + "/optimized/share.jpg",
    width: 1200,
    height: 630,
    alt: "Solar energy in Africa, an illustration for EDEN",
  };
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      locale: "en_GB",
      siteName: name,
      title: shareTitle,
      description,
      url,
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title: shareTitle,
      description,
      images: [image],
    },
  };
}
