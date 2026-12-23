import type { Metadata } from "next";

interface PageMetadataInput {
  locale: string;
  path: string;
  title: string;
  description: string;
}

/** Title, description and language alternates for a page with one path in all locales. */
export function pageMetadata({
  locale,
  path,
  title,
  description,
}: PageMetadataInput): Metadata {
  return {
    title,
    description,
    alternates: {
      canonical: `/${locale}${path}`,
      languages: {
        "nl-BE": `/nl${path}`,
        "fr-BE": `/fr${path}`,
        "en-BE": `/en${path}`,
        "x-default": `/nl${path}`,
      },
    },
    openGraph: {
      title,
      description,
      type: "website",
      siteName: "Stegocare",
      url: `/${locale}${path}`,
    },
  };
}
