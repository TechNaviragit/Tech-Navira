import type { Metadata } from "next";
import { SITE_CONFIG } from "@/lib/site-config";

interface PageMetadataInput {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
}

/** Builds consistent canonical, Open Graph, and Twitter metadata for sub-routes. */
export function createPageMetadata({
  title,
  description,
  path,
  keywords = [],
}: PageMetadataInput): Metadata {
  const fullTitle = `${title} | ${SITE_CONFIG.brandName}`;
  const url = `${SITE_CONFIG.url}${path}`;

  return {
    title,
    description,
    keywords: [
      "TECH NAVIRA",
      "TechNavira",
      "Software Automation",
      "Digital Services",
      ...keywords,
    ],
    alternates: {
      canonical: path,
    },
    openGraph: {
      type: "website",
      locale: "en_IN",
      url,
      siteName: SITE_CONFIG.brandName,
      title: fullTitle,
      description,
      images: [
        {
          url: SITE_CONFIG.logoSrc,
          width: 1200,
          height: 630,
          alt: `${SITE_CONFIG.brandName} — ${SITE_CONFIG.tagline}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [SITE_CONFIG.logoSrc],
    },
  };
}
