import type { Metadata } from "next";
import Image, { type StaticImageData } from "next/image";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { Calculator, KeyRound, Users, type LucideIcon } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ClosingCta from "@/components/ClosingCta";
import IntegrationsHub from "@/components/IntegrationsHub";
import PageHeader from "@/components/PageHeader";
import Reveal from "@/components/Reveal";
import { INTEGRATIONS_PATH } from "@/components/links";
import { pageMetadata } from "@/components/page-metadata";
import { routing } from "@/i18n/routing";
import vestaLogo from "@/public/logos/vlaamse_overheid.jpg";
import liantisLogo from "@/public/logos/liantis.webp";
import yukiLogo from "@/public/logos/yuki.svg";
import belraiLogo from "@/public/logos/belrai.png";
import ehealthLogo from "@/public/logos/ehealth.png";
import awsLogo from "@/public/logos/aws.svg";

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
  { key: "ehealth", logo: ehealthLogo },
  { key: "signIn" },
  { key: "aws", logo: awsLogo },
];

interface CustomConnection {
  /** Key into `integrationsPage.custom.items`. */
  key: string;
  icon: LucideIcon;
}

const CUSTOM_CONNECTIONS: CustomConnection[] = [
  { key: "accounting", icon: Calculator },
  { key: "payroll", icon: Users },
  { key: "signIn", icon: KeyRound },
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

        <section className="mx-auto max-w-6xl px-4 pt-16 sm:px-6 lg:px-8 lg:pt-20">
          <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-16">
            <Reveal>
              <h2 className="text-balance text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
                {t("custom.heading")}
              </h2>
              <p className="mt-5 leading-relaxed text-ink-soft">
                {t("custom.body")}
              </p>
              <ul className="mt-8 space-y-6">
                {CUSTOM_CONNECTIONS.map(({ key, icon: Icon }) => (
                  <li key={key} className="flex gap-4">
                    <Icon className="mt-0.5 h-5 w-5 shrink-0 text-brand-deep" />
                    <div>
                      <h3 className="font-semibold text-ink">
                        {t(`custom.items.${key}.name`)}
                      </h3>
                      <p className="mt-1 text-[15px] leading-relaxed text-ink-soft">
                        {t(`custom.items.${key}.body`)}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </Reveal>
            <IntegrationsHub />
          </div>
        </section>

        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <h2 className="mb-10 text-balance text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            {t("existingHeading")}
          </h2>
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
                    <h3 className="text-2xl font-semibold tracking-tight text-ink">
                      {t(`items.${key}.name`)}
                    </h3>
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
