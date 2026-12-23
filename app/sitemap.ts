import { MetadataRoute } from "next";
import {
  FEATURE_PAGES,
  featurePath,
  type Locale,
} from "@/components/feature-pages";
import { SITE_URL } from "@/components/page-metadata";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = SITE_URL;
  const locales: Locale[] = ["en", "nl", "fr"];
  const routes = ["", "/demo", "/integrations", "/security", "/about", "/contact", "/careers"];

  const sitemap: MetadataRoute.Sitemap = [];

  routes.forEach((route) => {
    locales.forEach((locale) => {
      sitemap.push({
        url: `${baseUrl}/${locale}${route}`,
        changeFrequency: route === "" ? "weekly" : "monthly",
        priority: route === "" ? 1.0 : 0.5,
      });
    });
  });

  FEATURE_PAGES.forEach((feature) => {
    locales.forEach((locale) => {
      sitemap.push({
        url: `${baseUrl}${featurePath(locale, feature.key)}`,
        changeFrequency: "monthly",
        priority: 0.8,
      });
    });
  });

  // These exist in English only.
  ["/terms", "/privacy"].forEach((route) => {
    sitemap.push({
      url: `${baseUrl}/en${route}`,
      changeFrequency: "yearly",
      priority: 0.2,
    });
  });

  return sitemap;
}
