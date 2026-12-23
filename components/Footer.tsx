"use client";

import { useTranslations, useLocale } from "next-intl";
import { CAREERS_PATH } from "./careers";
import { FEATURE_GROUPS, featurePath, type Locale } from "./feature-pages";
import {
  ABOUT_PATH,
  CONTACT_PATH,
  DEMO_PATH,
  INTEGRATIONS_PATH,
  SECURITY_PATH,
  STATUS_URL,
} from "./links";

interface FooterLink {
  label: string;
  href: string;
}

interface FooterColumn {
  title: string;
  links: FooterLink[];
}

export default function Footer() {
  const t = useTranslations("footer");
  const tNav = useTranslations("navbar");
  const tFeatures = useTranslations("features");
  const locale = useLocale() as Locale;

  const columns: FooterColumn[] = [
    // Same groups as the features menu in the header.
    ...FEATURE_GROUPS.map((group) => ({
      title: tNav(`groups.${group.labelKey}`),
      links: group.features.map((key) => ({
        label: tFeatures(`${key}.title`),
        href: featurePath(locale, key),
      })),
    })),
    {
      title: t("company"),
      links: [
        { label: tNav("about"), href: `/${locale}${ABOUT_PATH}` },
        { label: tNav("integrations"), href: `/${locale}${INTEGRATIONS_PATH}` },
        { label: tNav("security"), href: `/${locale}${SECURITY_PATH}` },
        { label: t("careers"), href: `/${locale}${CAREERS_PATH}` },
        { label: tNav("contact"), href: `/${locale}${CONTACT_PATH}` },
        { label: tNav("requestDemo"), href: `/${locale}${DEMO_PATH}` },
      ],
    },
  ];

  return (
    <footer className="relative isolate overflow-hidden" role="contentinfo">
      <div aria-hidden className="absolute inset-0 -z-10">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/backgrounds/footer.jpg"
          alt=""
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover object-[50%_58%]"
        />
        {/* Scrim so links and legal text stay readable over the painting */}
        <div className="absolute inset-0 bg-gradient-to-b from-navy/40 via-navy/55 to-navy/80" />
      </div>

      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[1fr_3fr] lg:gap-14">
          <div>
            <a
              href={`/${locale}`}
              className="flex items-center gap-2.5"
              aria-label="Stegocare home"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/logos/careville-logo-temp.png"
                alt="Stegocare logo"
                className="h-7 w-7 rounded"
              />
              <span className="text-lg font-semibold tracking-tight text-white">
                Stegocare
              </span>
            </a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/85">
              {t("tagline")}
            </p>
          </div>

          <nav
            aria-label={t("navigation")}
            className="grid grid-cols-2 gap-x-8 gap-y-10 md:grid-cols-4"
          >
            {columns.map((column) => (
              <div key={column.title}>
                <h2 className="text-sm font-semibold text-white">
                  {column.title}
                </h2>
                <ul className="mt-4 grid gap-y-3">
                  {column.links.map((link) => (
                    <li key={link.href}>
                      <a
                        href={link.href}
                        className="text-sm text-white/85 transition-colors hover:text-white"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/20 pt-8 md:flex-row">
          <p className="text-sm text-white/75">
            {t("copyright", { year: new Date().getFullYear() })}
          </p>
          <div className="flex items-center gap-6">
            <a
              href={`/${locale}/privacy`}
              className="text-sm text-white/75 transition-colors hover:text-white"
            >
              {t("privacyPolicy")}
            </a>
            <a
              href={`/${locale}/terms`}
              className="text-sm text-white/75 transition-colors hover:text-white"
            >
              {t("termsOfService")}
            </a>
            <a
              href={STATUS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-white/75 transition-colors hover:text-white"
            >
              {t("status")}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
