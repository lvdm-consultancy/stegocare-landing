import type { Metadata } from "next";
import Image, { type StaticImageData } from "next/image";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { KeyRound } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ClosingCta from "@/components/ClosingCta";
import PageHeader from "@/components/PageHeader";
import Reveal from "@/components/Reveal";
import { INTEGRATIONS_PATH } from "@/components/links";
import { pageMetadata } from "@/components/page-metadata";
import { routing } from "@/i18n/routing";
import vestaLogo from "@/public/logos/vlaamse_overheid.jpg";
import liantisLogo from "@/public/logos/liantis.webp";
import yukiLogo from "@/public/logos/yuki.svg";
import belraiLogo from "@/public/logos/belrai.png";

interface Integration {
  /** Key into `integrationsPage.items`. */
  key: string;
  /** Falls back to an icon when there is no single partner logo. */
  logo?: StaticImageData;
}

const INTEGRATIONS: Integration[] = [
  { key: "vesta", logo: vestaLogo },
  { key: "liantis", logo: liantisLogo },
  { key: "yuki", logo: yukiLogo },
  { key: "belrai", logo: belraiLogo },
  { key: "signIn" },
];

interface PageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "integrationsPage" });
  return pageMetadata({
    locale,
    path: INTEGRATIONS_PATH,
    title: t("metaTitle"),
    description: t("metaDescription"),
  });
}

export default async function IntegrationsPage({ params }: PageProps) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);

  const t = await getTranslations("integrationsPage");

  return (
    <>
      <Navbar />
      <main>
        <PageHeader heading={t("heading")} intro={t("intro")} />

        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <ul className="divide-y divide-ink/10">
            {INTEGRATIONS.map(({ key, logo }) => (
              <li key={key} className="py-10 first:pt-0 last:pb-0">
                <Reveal className="grid gap-6 md:grid-cols-[10rem_1fr_1.4fr] md:gap-12">
                  <div className="flex h-20 w-32 items-center justify-center rounded-2xl bg-white p-4 ring-1 ring-ink/10">
                    {logo ? (
                      <Image
                        src={logo}
                        alt=""
                        className="max-h-full w-auto object-contain"
                        sizes="128px"
                      />
                    ) : (
                      <KeyRound className="h-8 w-8 text-brand-deep" />
                    )}
                  </div>
                  <div>
                    <h2 className="text-2xl font-semibold tracking-tight text-ink">
                      {t(`items.${key}.name`)}
                    </h2>
                    <p className="mt-2 text-[15px] text-ink-soft">
                      {t(`items.${key}.purpose`)}
                    </p>
                  </div>
                  <p className="leading-relaxed text-ink-soft">
                    {t(`items.${key}.body`)}
                  </p>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>

        <ClosingCta />
      </main>
      <Footer />
    </>
  );
}
