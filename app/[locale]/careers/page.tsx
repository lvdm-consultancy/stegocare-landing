import type { Metadata } from "next";
import Image from "next/image";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { ArrowUpRight, Briefcase, Mail, MapPin } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import { CONTACT_URL } from "@/components/links";
import { CAREERS_PATH, JOB_OPENINGS } from "@/components/careers";
import { routing } from "@/i18n/routing";
import teamShot from "@/public/lvdm-collegues-pictures/working.jpg";

interface CareersPageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({
  params,
}: CareersPageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "careersPage" });

  return {
    title: t("metaTitle"),
    description: t("metaDescription"),
    alternates: {
      canonical: `/${locale}${CAREERS_PATH}`,
      languages: {
        "nl-BE": `/nl${CAREERS_PATH}`,
        "fr-BE": `/fr${CAREERS_PATH}`,
        "en-BE": `/en${CAREERS_PATH}`,
        "x-default": `/nl${CAREERS_PATH}`,
      },
    },
  };
}

export default async function CareersPage({ params }: CareersPageProps) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);

  const t = await getTranslations("careersPage");

  return (
    <>
      <Navbar />
      <main>
        {/* Header band */}
        <div className="border-b border-ink/5 bg-mist">
          <div className="mx-auto max-w-6xl px-4 pb-14 pt-32 sm:px-6 lg:px-8">
            <h1 className="text-balance text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
              {t("heading")}
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-soft">
              {t("intro")}
            </p>
          </div>
        </div>

        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="grid items-start gap-14 lg:grid-cols-[6fr_5fr] lg:gap-20">
            <Reveal>
              <h2 className="text-sm font-medium uppercase tracking-wider text-ink-soft">
                {t("openingsTitle")}
              </h2>

              {JOB_OPENINGS.length > 0 ? (
                <ul className="mt-5 space-y-4">
                  {JOB_OPENINGS.map((job) => (
                    <li key={job.id}>
                      <a
                        href={job.applyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex items-center justify-between gap-6 rounded-3xl bg-white p-6 ring-1 ring-ink/10 transition-all hover:-translate-y-0.5 hover:shadow-lg hover:ring-brand/30 sm:p-8"
                      >
                        <div>
                          <h3 className="text-xl font-semibold tracking-tight text-ink sm:text-2xl">
                            {t(`jobs.${job.id}.title`)}
                          </h3>
                          <p className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-1.5 text-[15px] text-ink-soft">
                            <span className="inline-flex items-center gap-1.5">
                              <MapPin className="h-4 w-4 text-brand" />
                              {t(`jobs.${job.id}.location`)}
                            </span>
                            <span className="inline-flex items-center gap-1.5">
                              <Briefcase className="h-4 w-4 text-brand" />
                              {t(`jobs.${job.id}.workplace`)}
                            </span>
                          </p>
                          <p className="mt-4 text-sm font-semibold text-brand-deep transition-colors group-hover:text-brand">
                            {t("applyOnLinkedIn")}
                          </p>
                        </div>
                        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-neutral-900 text-white transition-colors group-hover:bg-neutral-700">
                          <ArrowUpRight className="h-5 w-5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-5 leading-relaxed text-ink-soft">
                  {t("noOpenings")}
                </p>
              )}

              {/* Open application */}
              <div className="mt-12 flex items-start gap-4">
                <span className="mt-1 flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand-tint">
                  <Mail className="h-5 w-5 text-brand-deep" />
                </span>
                <div>
                  <h2 className="text-xl font-semibold tracking-tight text-ink">
                    {t("openApplication.title")}
                  </h2>
                  <p className="mt-2 leading-relaxed text-ink-soft">
                    {t("openApplication.body")}
                  </p>
                  <a
                    href={CONTACT_URL}
                    className="mt-3 inline-block font-semibold text-brand-deep underline decoration-brand/30 decoration-2 underline-offset-4 transition-colors hover:text-brand"
                  >
                    {CONTACT_URL.replace("mailto:", "")}
                  </a>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.15}>
              <Image
                src={teamShot}
                alt={t("photoAlt")}
                className="w-full rounded-3xl object-cover shadow-xl ring-1 ring-ink/10"
                sizes="(min-width: 1024px) 40vw, 100vw"
                placeholder="blur"
              />
            </Reveal>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
