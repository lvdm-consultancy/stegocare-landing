"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import { useTranslations, useLocale } from "next-intl";
import LanguageSwitcher from "./LanguageSwitcher";
import {
  FEATURE_GROUPS,
  featurePath,
  findFeatureByKey,
  type Locale,
} from "./feature-pages";
import {
  ABOUT_PATH,
  CONTACT_PATH,
  DEMO_PATH,
  INTEGRATIONS_PATH,
  SECURITY_PATH,
} from "./links";

interface NavLink {
  labelKey: string;
  href: string;
}

const navLinks: NavLink[] = [
  { labelKey: "integrations", href: INTEGRATIONS_PATH },
  { labelKey: "security", href: SECURITY_PATH },
  { labelKey: "about", href: ABOUT_PATH },
  { labelKey: "contact", href: CONTACT_PATH },
];

const FEATURES_MENU_ID = "features-menu";
const MOBILE_FEATURES_ID = "mobile-features";

interface NavbarProps {
  /** White text while sitting on the hero image; turns solid on scroll. */
  light?: boolean;
}

interface FeatureLinksProps {
  onNavigate: () => void;
}

function FeatureLinks({ onNavigate }: FeatureLinksProps) {
  const t = useTranslations("navbar");
  const tFeatures = useTranslations("features");
  const locale = useLocale() as Locale;
  const pathname = usePathname();

  return FEATURE_GROUPS.map((group) => (
    <div key={group.labelKey}>
      <p className="px-3 text-xs font-medium text-ink-soft">
        {t(`groups.${group.labelKey}`)}
      </p>
      <ul className="mt-2">
        {group.features.map((key) => {
          const feature = findFeatureByKey(key);
          if (!feature) return null;
          const Icon = feature.icon;
          const href = featurePath(locale, key);
          return (
            <li key={key}>
              <a
                href={href}
                onClick={onNavigate}
                aria-current={pathname === href ? "page" : undefined}
                className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-[15px] font-medium text-ink transition-colors hover:bg-mist aria-[current=page]:bg-brand-tint"
              >
                <Icon className="h-4.5 w-4.5 shrink-0 text-brand-deep" />
                {tFeatures(`${key}.title`)}
              </a>
            </li>
          );
        })}
      </ul>
    </div>
  ));
}

export default function Navbar({ light = false }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isFeaturesOpen, setIsFeaturesOpen] = useState(false);
  const [isMobileFeaturesOpen, setIsMobileFeaturesOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const featuresButtonRef = useRef<HTMLButtonElement>(null);
  const t = useTranslations("navbar");
  const tPages = useTranslations("featurePages");
  const locale = useLocale();
  const pathname = usePathname();
  const isSolid = isScrolled || isMobileMenuOpen || isFeaturesOpen;
  const isLight = light && !isSolid;

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!isFeaturesOpen) return;
    const closeOutside = (event: Event) => {
      if (!navRef.current?.contains(event.target as Node)) {
        setIsFeaturesOpen(false);
      }
    };
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setIsFeaturesOpen(false);
      featuresButtonRef.current?.focus();
    };
    document.addEventListener("pointerdown", closeOutside);
    document.addEventListener("focusin", closeOutside);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("pointerdown", closeOutside);
      document.removeEventListener("focusin", closeOutside);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [isFeaturesOpen]);

  const linkClass = `text-sm font-medium transition-colors ${
    isLight
      ? "text-white/85 hover:text-white"
      : "text-ink-soft hover:text-ink aria-[current=page]:text-ink"
  }`;

  const closeMenus = () => {
    setIsFeaturesOpen(false);
    setIsMobileMenuOpen(false);
  };

  return (
    <nav
      ref={navRef}
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        isMobileMenuOpen || isFeaturesOpen
          ? "bg-white"
          : isScrolled
            ? "bg-white/95 backdrop-blur-md shadow-[0_1px_0_rgba(36,49,61,0.08)]"
            : "bg-transparent"
      }`}
      aria-label={t("label")}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <a
            href={`/${locale}`}
            className="flex items-center gap-2.5"
            aria-label="Stegocare home"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/logos/careville-logo-temp.png"
              alt="Stegocare logo"
              className="h-8 w-8 rounded"
            />
            <span
              className={`text-lg font-semibold tracking-tight ${
                isLight ? "text-white" : "text-ink"
              }`}
            >
              Stegocare
            </span>
          </a>

          <div className="hidden items-center gap-7 lg:flex">
            <button
              ref={featuresButtonRef}
              type="button"
              onClick={() => setIsFeaturesOpen((open) => !open)}
              aria-expanded={isFeaturesOpen}
              aria-controls={FEATURES_MENU_ID}
              className={`${linkClass} inline-flex cursor-pointer items-center gap-1`}
            >
              {t("features")}
              <ChevronDown
                className={`h-4 w-4 transition-transform ${
                  isFeaturesOpen ? "rotate-180" : ""
                }`}
              />
            </button>
            {navLinks.map((link) => {
              const href = `/${locale}${link.href}`;
              return (
                <a
                  key={link.href}
                  href={href}
                  aria-current={pathname === href ? "page" : undefined}
                  className={linkClass}
                >
                  {t(link.labelKey)}
                </a>
              );
            })}
          </div>

          <div className="flex items-center gap-2 sm:gap-4">
            <LanguageSwitcher light={isLight} />
            <a
              href={`/${locale}${DEMO_PATH}`}
              className={`hidden items-center rounded-full bg-neutral-900 px-4.5 py-2 text-sm font-medium text-white shadow-sm transition-colors hover:bg-neutral-700 md:inline-flex ${
                isLight ? "ring-1 ring-white/40" : ""
              }`}
            >
              {t("requestDemo")}
            </a>
            <button
              type="button"
              className="p-2 lg:hidden"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label={isMobileMenuOpen ? t("closeMenu") : t("openMenu")}
              aria-expanded={isMobileMenuOpen}
            >
              {isMobileMenuOpen ? (
                <X className="h-5 w-5 text-ink" />
              ) : (
                <Menu className={`h-5 w-5 ${isLight ? "text-white" : "text-ink"}`} />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Desktop: all features, grouped */}
      <div
        id={FEATURES_MENU_ID}
        hidden={!isFeaturesOpen}
        className="absolute inset-x-0 top-full border-t border-ink/5 bg-white shadow-xl max-lg:hidden"
      >
        <div className="mx-auto max-w-6xl px-5 py-8">
          <div className="grid grid-cols-3 gap-8">
            <FeatureLinks onNavigate={closeMenus} />
          </div>
          <a
            href={`/${locale}#features`}
            onClick={closeMenus}
            className="group mx-3 mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-deep transition-colors hover:text-brand"
          >
            {tPages("common.allFeatures")}
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </a>
        </div>
      </div>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-ink/5 bg-white lg:hidden"
          >
            <div className="space-y-1 px-4 py-4">
              <button
                type="button"
                onClick={() => setIsMobileFeaturesOpen((open) => !open)}
                aria-expanded={isMobileFeaturesOpen}
                aria-controls={MOBILE_FEATURES_ID}
                className="flex w-full items-center justify-between rounded-lg px-3 py-3 font-medium text-ink-soft transition-colors hover:bg-mist hover:text-ink"
              >
                {t("features")}
                <ChevronDown
                  className={`h-5 w-5 transition-transform ${
                    isMobileFeaturesOpen ? "rotate-180" : ""
                  }`}
                />
              </button>
              <div
                id={MOBILE_FEATURES_ID}
                hidden={!isMobileFeaturesOpen}
                className="space-y-5 pb-4 pt-2"
              >
                <FeatureLinks onNavigate={closeMenus} />
              </div>
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={`/${locale}${link.href}`}
                  className="block rounded-lg px-3 py-3 font-medium text-ink-soft transition-colors hover:bg-mist hover:text-ink"
                  onClick={closeMenus}
                >
                  {t(link.labelKey)}
                </a>
              ))}
              <div className="pt-3">
                <a
                  href={`/${locale}${DEMO_PATH}`}
                  className="block rounded-full bg-neutral-900 py-2.5 text-center font-medium text-white"
                  onClick={closeMenus}
                >
                  {t("requestDemo")}
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
