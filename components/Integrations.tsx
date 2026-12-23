"use client";

import Link from "next/link";
import { ArrowRight, Plug } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import IntegrationsHub from "./IntegrationsHub";
import Reveal from "./Reveal";
import { INTEGRATIONS_PATH } from "./links";

export default function Integrations() {
  const t = useTranslations("integrations");
  const locale = useLocale();

  return (
    <section>
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <Reveal className="max-w-2xl">
            <p className="inline-flex w-fit items-center gap-2 rounded-full bg-brand-tint px-3.5 py-1.5 text-sm font-medium text-brand-deep">
              <Plug className="h-4 w-4" />
              {t("title")}
            </p>
            <h2 className="mt-4 text-balance text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
              {t("heading")}
            </h2>
            <p className="mt-5 leading-relaxed text-ink-soft">
              {t("description")}
            </p>
            <p className="mt-4 leading-relaxed text-ink-soft">
              {t("otherSoftware")}
            </p>
            <Link
              href={`/${locale}${INTEGRATIONS_PATH}`}
              className="group mt-7 inline-flex items-center gap-2 font-medium text-brand-deep hover:underline"
            >
              {t("link")}
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </Reveal>

          <IntegrationsHub />
        </div>
      </div>
    </section>
  );
}
