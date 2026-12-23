import type { Metadata } from "next";
import type { Locale } from "./feature-pages";

export const SITE_URL = "https://www.stego.care";

const OG_LOCALE: Record<Locale, string> = {
  nl: "nl_BE",
  fr: "fr_BE",
  en: "en_BE",
};

interface PageMetadataInput {
  locale: string;
  /** Path after the locale, or the full path per locale when it is translated. */
  path: string | Record<Locale, string>;
  title: string;
  description: string;
  /** For pages whose text exists in one language only: search engines index that version. */
  onlyIn?: Locale;
}

/** Everything search engines and link previews need. Every page uses this. */
export function pageMetadata({
  locale,
  path,
  title,
  description,
  onlyIn,
}: PageMetadataInput): Metadata {
  const current = locale as Locale;
  const pathIn = (l: Locale) =>
    typeof path === "string" ? `/${l}${path}` : path[l];
  const image = {
    url: `/og/${current}.jpg`,
    width: 1200,
    height: 630,
    alt: "Stegocare",
  };

  return {
    title,
    description,
    alternates: onlyIn
      ? { canonical: pathIn(onlyIn) }
      : {
          canonical: pathIn(current),
          languages: {
            "nl-BE": pathIn("nl"),
            "fr-BE": pathIn("fr"),
            "en-BE": pathIn("en"),
            "x-default": pathIn("nl"),
          },
        },
    openGraph: {
      title,
      description,
      type: "website",
      siteName: "Stegocare",
      locale: OG_LOCALE[current],
      url: pathIn(onlyIn ?? current),
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}
