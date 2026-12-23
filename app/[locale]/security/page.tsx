import type { Metadata } from "next";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import {
  ArrowRight,
  DatabaseBackup,
  FileSearch,
  Fingerprint,
  Lock,
  Server,
  UserCheck,
  type LucideIcon,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ClosingCta from "@/components/ClosingCta";
import PageHeader from "@/components/PageHeader";
import Reveal from "@/components/Reveal";
import { CONTACT_PATH, SECURITY_PATH, STATUS_URL } from "@/components/links";
import { pageMetadata } from "@/components/page-metadata";
import { routing } from "@/i18n/routing";

interface SecurityTopic {
  /** Key into `securityPage.topics`. */
  key: string;
  icon: LucideIcon;
}

const TOPICS: SecurityTopic[] = [
  { key: "hosting", icon: Server },
  { key: "signIn", icon: Fingerprint },
  { key: "access", icon: UserCheck },
  { key: "audit", icon: FileSearch },
  { key: "encryption", icon: Lock },
  { key: "backups", icon: DatabaseBackup },
];

interface PageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "securityPage" });
  return pageMetadata({
    locale,
    path: SECURITY_PATH,
    title: t("metaTitle"),
    description: t("metaDescription"),
  });
}

export default async function SecurityPage({ params }: PageProps) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);

  const t = await getTranslations("securityPage");

  return (
    <>
      <Navbar />
      <main>
        <PageHeader heading={t("heading")} intro={t("intro")} />

        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="grid gap-x-16 gap-y-14 md:grid-cols-2">
            {TOPICS.map(({ key, icon: Icon }) => (
              <Reveal key={key} className="flex items-start gap-5">
                <span className="mt-1 flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand-tint">
                  <Icon className="h-5 w-5 text-brand-deep" />
                </span>
                <div>
                  <h2 className="text-xl font-semibold tracking-tight text-ink">
                    {t(`topics.${key}.title`)}
                  </h2>
                  <p className="mt-2 leading-relaxed text-ink-soft">
                    {t(`topics.${key}.body`)}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-20 rounded-3xl bg-navy p-8 sm:p-12">
            <h2 className="text-2xl font-semibold tracking-tight text-white">
              {t("questions.title")}
            </h2>
            <p className="mt-3 max-w-2xl leading-relaxed text-white/75">
              {t("questions.body")}
            </p>
            <div className="mt-6 flex flex-wrap gap-x-8 gap-y-3 text-sm font-semibold text-white">
              <a
                href={`/${locale}${CONTACT_PATH}`}
                className="group inline-flex items-center gap-1.5"
              >
                {t("questions.contact")}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </a>
              <a
                href={STATUS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-1.5"
              >
                {t("questions.status")}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </a>
            </div>
          </Reveal>
        </div>

        <ClosingCta />
      </main>
      <Footer />
    </>
  );
}
