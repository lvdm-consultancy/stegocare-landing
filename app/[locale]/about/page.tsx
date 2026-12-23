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
import workingShot from "@/public/lvdm-collegues-pictures/working.jpg";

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
              src={teamShot}
              alt={t("photoAlt")}
              className="aspect-[4/3] w-full rounded-3xl object-cover sm:aspect-[2/1]"
              sizes="(min-width: 1152px) 1088px, 100vw"
              placeholder="blur"
              priority
            />
          </Reveal>

          <div className="mt-16 grid gap-14 lg:grid-cols-[6fr_5fr] lg:gap-20">
            <div className="space-y-12">
              {sections.map((section) => (
                <Reveal key={section.title}>
                  <h2 className="text-2xl font-semibold tracking-tight text-ink">
                    {section.title}
                  </h2>
                  <p className="mt-3 leading-relaxed text-ink-soft">
                    {section.body}
                  </p>
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.1}>
              <Image
                src={workingShot}
                alt=""
                className="aspect-[4/5] w-full rounded-3xl object-cover object-[60%_50%]"
                sizes="(min-width: 1024px) 40vw, 100vw"
                placeholder="blur"
              />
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
          </div>
        </div>

        <ClosingCta />
      </main>
      <Footer />
    </>
  );
}
