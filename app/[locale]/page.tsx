import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import { FlagshipFeatures, MoreFeatures } from "@/components/Features";
import Integrations from "@/components/Integrations";
import Security from "@/components/Security";
import Builders from "@/components/Builders";
import ClosingCta from "@/components/ClosingCta";
import Footer from "@/components/Footer";
import { SITE_URL, pageMetadata } from "@/components/page-metadata";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta" });

  return pageMetadata({
    locale,
    path: "",
    title: t("title"),
    description: t("description"),
  });
}

interface HomeProps {
  params: Promise<{ locale: string }>;
}

export default async function Home({ params }: HomeProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const tMeta = await getTranslations("meta");
  const tVideo = await getTranslations("hero.video");

  const videoJsonLd = {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    name: tVideo("label"),
    description: tMeta("description"),
    thumbnailUrl: `${SITE_URL}/video/poster.webp`,
    contentUrl: `${SITE_URL}/video/stegocare-1080.mp4`,
    uploadDate: "2026-12-23T12:00:00+01:00",
    duration: "PT2M1S",
    inLanguage: "nl",
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(videoJsonLd) }}
      />
      <Navbar light />
      <main>
        <Hero />
        <FlagshipFeatures />
        <Integrations />
        <MoreFeatures />
        <Security />
        <Builders />
        <ClosingCta />
      </main>
      <Footer />
    </>
  );
}
