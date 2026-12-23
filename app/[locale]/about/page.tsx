import type { Metadata } from "next";
import Image from "next/image";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ClosingCta from "@/components/ClosingCta";
import PageHeader from "@/components/PageHeader";
import Reveal from "@/components/Reveal";
import { ABOUT_PATH } from "@/components/links";
import { pageMetadata } from "@/components/page-metadata";
import { routing } from "@/i18n/routing";
import teamShot from "@/public/lvdm-collegues-pictures/siemen-and-simon.jpg";
import planningShot from "@/public/screenshots/planning-week.webp";

interface AboutSection {
  title: string;
  body: string;
}

interface PageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "aboutPage" });
  return pageMetadata({
    locale,
    path: ABOUT_PATH,
    title: t("metaTitle"),
    description: t("metaDescription"),
  });
}

export default async function AboutPage({ params }: PageProps) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);

  const t = await getTranslations("aboutPage");
  const sections = t.raw("sections") as AboutSection[];

  return (
    <>
      <Navbar />
      <main>
        <PageHeader heading={t("heading")} intro={t("intro")} />

        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <Reveal>
            <Image
              src={planningShot}
              quality={90}
              alt={t("screenshotAlt")}
              className="w-full drop-shadow-2xl"
              sizes="(min-width: 1152px) 1088px, 100vw"
              priority
            />
          </Reveal>

          <div className="mt-20 grid gap-x-12 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {sections.map((section) => (
              <Reveal key={section.title}>
                <h2 className="text-xl font-semibold tracking-tight text-ink">
                  {section.title}
                </h2>
                <p className="mt-3 leading-relaxed text-ink-soft">
                  {section.body}
                </p>
              </Reveal>
            ))}
          </div>
        </div>

        <div className="border-t border-ink/5 bg-mist">
          <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:gap-20 lg:px-8 lg:py-24">
            <Reveal>
              <h2 className="text-balance text-3xl font-semibold tracking-tight text-ink">
                {t("partners.title")}
              </h2>
              <p className="mt-4 leading-relaxed text-ink-soft">
                {t("partners.body")}
              </p>
              <div className="mt-6 flex flex-wrap gap-x-8 gap-y-2 text-[15px] font-semibold text-brand-deep">
                <a
                  href="https://lvdmconsultancy.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-brand"
                >
                  LVDM Consultancy
                </a>
                <a
                  href="https://www.gezinszorgvillers.be/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-brand"
                >
                  Gezinszorg Villers
                </a>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <Image
                src={teamShot}
                alt={t("photoAlt")}
                className="w-full rounded-3xl object-cover"
                sizes="(min-width: 1024px) 50vw, 100vw"
                placeholder="blur"
              />
            </Reveal>
          </div>
        </div>

        <ClosingCta />
      </main>
      <Footer />
    </>
  );
}
