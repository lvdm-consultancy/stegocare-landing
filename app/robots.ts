import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      // Leave /_next/ open: it serves the CSS, scripts and images Google needs.
      disallow: "/api/",
    },
    sitemap: "https://www.stego.care/sitemap.xml",
  };
}
