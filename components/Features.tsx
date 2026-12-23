"use client";

import Image from "next/image";
import {
  ArrowRight,
  CalendarRange,
  ChartColumn,
  Check,
  Compass,
  FileText,
  FolderOpen,
  GraduationCap,
  Landmark,
  Receipt,
  Route,
  Smartphone,
  Users,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import Reveal from "./Reveal";
import { featurePath, type Locale } from "./feature-pages";
import planningShot from "@/public/screenshots/planning-week.webp";
import mobileShot from "@/public/screenshots/phone-home.webp";
import atlasShot from "@/public/screenshots/atlas-chat.webp";
import clientFileShot from "@/public/screenshots/client-file.webp";
import invoiceShot from "@/public/screenshots/invoicing-run.webp";

function Bullets({ items, columns = false }: { items: string[]; columns?: boolean }) {
  return (
    <ul
      className={`mt-7 gap-x-8 gap-y-3.5 ${
        columns ? "grid sm:grid-cols-2" : "grid"
      }`}
    >
      {items.map((item) => (
        <li key={item} className="flex items-start gap-3">
          <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-tint">
            <Check className="h-3 w-3 text-brand" strokeWidth={3} />
          </span>
          <span className="text-[15px] leading-snug text-ink-soft">{item}</span>
        </li>
      ))}
    </ul>
  );
}

function LearnMore({ href, label }: { href: string; label: string }) {
  return (
    <a
      href={href}
      className="group mt-7 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-deep transition-colors hover:text-brand"
    >
      {label}
      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
    </a>
  );
}

function Chip({ icon: Icon, children }: { icon: LucideIcon; children: React.ReactNode }) {
  return (
    <p className="inline-flex w-fit items-center gap-2 rounded-full bg-brand-tint px-3.5 py-1.5 text-sm font-medium text-brand-deep">
      <Icon className="h-4 w-4" />
      {children}
    </p>
  );
}

/** The two features that lead the homepage: planning and the mobile app. */
export function FlagshipFeatures() {
  const t = useTranslations("features");
  const locale = useLocale() as Locale;

  return (
    <section id="features" className="scroll-mt-20 overflow-x-clip">
      {/* Planning — the flagship feature, screenshot right */}
      <div className="mx-auto w-full max-w-[1800px] px-4 py-20 sm:px-6 lg:px-12 lg:py-28 2xl:px-20">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal className="max-w-2xl">
            <Chip icon={CalendarRange}>{t("planning.title")}</Chip>
            <h2 className="mt-4 text-balance text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
              {t("planning.tagline")}
            </h2>
            <p className="mt-5 leading-relaxed text-ink-soft">
              {t("planning.description")}
            </p>
            <Bullets items={t.raw("planning.bullets") as string[]} />
            <LearnMore href={featurePath(locale, "planning")} label={t("viewMore")} />
          </Reveal>
          <Reveal delay={0.15} className="lg:-mr-16 xl:-mr-24">
            <Image
              src={planningShot}
              quality={90}
              alt={t("planning.tagline")}
              className="w-full drop-shadow-2xl"
              sizes="(min-width: 1024px) 50vw, 100vw"
            />
          </Reveal>
        </div>
      </div>

      {/* Mobile app — phone left */}
      <div className="bg-mist">
        <div className="mx-auto w-full max-w-[1800px] px-4 py-20 sm:px-6 lg:px-12 lg:py-28 2xl:px-20">
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <Reveal delay={0.15} className="order-last lg:order-first">
              <div className="mx-auto w-60 overflow-hidden rounded-[2.6rem] border-[9px] border-navy bg-navy shadow-2xl sm:w-72">
                <Image
                  src={mobileShot}
                  quality={90}
                  alt={t("mobile.tagline")}
                  className="w-full"
                  sizes="288px"
                />
              </div>
            </Reveal>
            <Reveal className="max-w-2xl">
              <Chip icon={Smartphone}>{t("mobile.title")}</Chip>
              <h2 className="mt-4 text-balance text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
                {t("mobile.tagline")}
              </h2>
              <p className="mt-5 leading-relaxed text-ink-soft">
                {t("mobile.description")}
              </p>
              <Bullets items={t.raw("mobile.bullets") as string[]} columns />
              <LearnMore href={featurePath(locale, "mobile")} label={t("viewMore")} />
            </Reveal>
          </div>
        </div>
      </div>

    </section>
  );
}

/** The rest of the platform as a card grid. */
export function MoreFeatures() {
  const t = useTranslations("features");
  const locale = useLocale() as Locale;

  return (
    <section>
      <div className="mx-auto w-full max-w-[1800px] px-4 sm:px-6 lg:px-12 2xl:px-20">
        <div className="space-y-6">
          {/* Clients — full-width, complete screenshot beside the story */}
          <Reveal className="rounded-3xl bg-mist p-8 ring-1 ring-ink/5 sm:p-10">
            <div className="grid items-center gap-10 lg:grid-cols-2">
              <div className="max-w-2xl">
                <Chip icon={FolderOpen}>{t("clients.title")}</Chip>
                <h3 className="mt-5 text-2xl font-semibold tracking-tight text-ink">
                  {t("clients.tagline")}
                </h3>
                <p className="mt-4 text-[15px] leading-relaxed text-ink-soft">
                  {t("clients.description")}
                </p>
                <Bullets items={t.raw("clients.bullets") as string[]} />
                <LearnMore href={featurePath(locale, "clients")} label={t("viewMore")} />
              </div>
              <Image
                src={clientFileShot}
                quality={90}
                alt={t("clients.tagline")}
                className="w-full rounded-xl shadow-lg"
                sizes="(min-width: 1024px) 50vw, 100vw"
              />
            </div>
          </Reveal>

          {/* Three compact cards */}
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            <Reveal className="flex flex-col rounded-3xl bg-mist p-8 ring-1 ring-ink/5 sm:p-10">
              <Chip icon={FileText}>{t("documents.title")}</Chip>
              <h3 className="mt-5 text-2xl font-semibold tracking-tight text-ink">
                {t("documents.tagline")}
              </h3>
              <p className="mt-4 text-[15px] leading-relaxed text-ink-soft">
                {t("documents.description")}
              </p>
              <Bullets items={t.raw("documents.bullets") as string[]} />
              <LearnMore href={featurePath(locale, "documents")} label={t("viewMore")} />
            </Reveal>

            <Reveal delay={0.08} className="flex flex-col rounded-3xl bg-mist p-8 ring-1 ring-ink/5 sm:p-10">
              <Chip icon={Route}>{t("timeAndTravel.title")}</Chip>
              <h3 className="mt-5 text-2xl font-semibold tracking-tight text-ink">
                {t("timeAndTravel.tagline")}
              </h3>
              <p className="mt-4 text-[15px] leading-relaxed text-ink-soft">
                {t("timeAndTravel.description")}
              </p>
              <Bullets items={t.raw("timeAndTravel.bullets") as string[]} />
              <LearnMore href={featurePath(locale, "timeAndTravel")} label={t("viewMore")} />
            </Reveal>

            <Reveal delay={0.16} className="flex flex-col rounded-3xl bg-mist p-8 ring-1 ring-ink/5 sm:p-10 md:col-span-2 xl:col-span-1">
              <Chip icon={Landmark}>{t("vesta.title")}</Chip>
              <h3 className="mt-5 text-2xl font-semibold tracking-tight text-ink">
                {t("vesta.tagline")}
              </h3>
              <p className="mt-4 text-[15px] leading-relaxed text-ink-soft">
                {t("vesta.description")}
              </p>
              <Bullets items={t.raw("vesta.bullets") as string[]} />
              <LearnMore href={featurePath(locale, "vesta")} label={t("viewMore")} />
            </Reveal>
          </div>

          {/* Invoicing — full-width, screenshot left for rhythm */}
          <Reveal className="rounded-3xl bg-mist p-8 ring-1 ring-ink/5 sm:p-10">
            <div className="grid items-center gap-10 lg:grid-cols-2">
              <Image
                src={invoiceShot}
                quality={90}
                alt={t("invoicing.tagline")}
                className="order-last w-full rounded-xl shadow-lg lg:order-first"
                sizes="(min-width: 1024px) 50vw, 100vw"
              />
              <div className="max-w-2xl">
                <Chip icon={Receipt}>{t("invoicing.title")}</Chip>
                <h3 className="mt-5 text-2xl font-semibold tracking-tight text-ink">
                  {t("invoicing.tagline")}
                </h3>
                <p className="mt-4 text-[15px] leading-relaxed text-ink-soft">
                  {t("invoicing.description")}
                </p>
                <LearnMore href={featurePath(locale, "invoicing")} label={t("viewMore")} />
              </div>
            </div>
          </Reveal>

          {/* People, insight and training */}
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            <Reveal className="flex flex-col rounded-3xl bg-mist p-8 ring-1 ring-ink/5 sm:p-10">
              <Chip icon={Users}>{t("employees.title")}</Chip>
              <h3 className="mt-5 text-2xl font-semibold tracking-tight text-ink">
                {t("employees.tagline")}
              </h3>
              <p className="mt-4 text-[15px] leading-relaxed text-ink-soft">
                {t("employees.description")}
              </p>
              <Bullets items={t.raw("employees.bullets") as string[]} />
              <LearnMore href={featurePath(locale, "employees")} label={t("viewMore")} />
            </Reveal>

            <Reveal delay={0.08} className="flex flex-col rounded-3xl bg-mist p-8 ring-1 ring-ink/5 sm:p-10">
              <Chip icon={ChartColumn}>{t("reporting.title")}</Chip>
              <h3 className="mt-5 text-2xl font-semibold tracking-tight text-ink">
                {t("reporting.tagline")}
              </h3>
              <p className="mt-4 text-[15px] leading-relaxed text-ink-soft">
                {t("reporting.description")}
              </p>
              <Bullets items={t.raw("reporting.bullets") as string[]} />
              <LearnMore href={featurePath(locale, "reporting")} label={t("viewMore")} />
            </Reveal>

            <Reveal delay={0.16} className="flex flex-col rounded-3xl bg-mist p-8 ring-1 ring-ink/5 sm:p-10 md:col-span-2 xl:col-span-1">
              <Chip icon={GraduationCap}>{t("academy.title")}</Chip>
              <h3 className="mt-5 text-2xl font-semibold tracking-tight text-ink">
                {t("academy.tagline")}
              </h3>
              <p className="mt-4 text-[15px] leading-relaxed text-ink-soft">
                {t("academy.description")}
              </p>
              <Bullets items={t.raw("academy.bullets") as string[]} />
              <LearnMore href={featurePath(locale, "academy")} label={t("viewMore")} />
            </Reveal>
          </div>

          {/* Atlas — full-width, conversation beside the story */}
          <Reveal className="rounded-3xl bg-mist p-8 ring-1 ring-ink/5 sm:p-10">
            <div className="grid items-center gap-10 lg:grid-cols-2">
              <div className="max-w-2xl">
                <Chip icon={Compass}>{t("atlas.title")}</Chip>
                <h3 className="mt-5 text-2xl font-semibold tracking-tight text-ink">
                  {t("atlas.tagline")}
                </h3>
                <p className="mt-4 text-[15px] leading-relaxed text-ink-soft">
                  {t("atlas.description")}
                </p>
                <Bullets items={t.raw("atlas.bullets") as string[]} />
                <LearnMore href={featurePath(locale, "atlas")} label={t("viewMore")} />
              </div>
              <Image
                src={atlasShot}
                quality={90}
                alt={t("atlas.tagline")}
                className="w-full rounded-xl shadow-lg"
                sizes="(min-width: 1024px) 50vw, 100vw"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
