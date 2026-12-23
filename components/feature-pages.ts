import type { LucideIcon } from "lucide-react";
import {
  CalendarRange,
  ChartColumn,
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
import type { StaticImageData } from "next/image";
import academyCoursesShot from "@/public/screenshots/academy-courses.webp";
import atlasChatShot from "@/public/screenshots/atlas-chat.webp";
import clientDocumentsShot from "@/public/screenshots/client-documents.webp";
import clientFileShot from "@/public/screenshots/client-file.webp";
import clientTimelineShot from "@/public/screenshots/client-timeline.webp";
import clientTraitsShot from "@/public/screenshots/client-traits.webp";
import employeeContractShot from "@/public/screenshots/employee-contract.webp";
import employeeTraitsShot from "@/public/screenshots/employee-traits.webp";
import invoicingListShot from "@/public/screenshots/invoicing-list.webp";
import invoicingRunShot from "@/public/screenshots/invoicing-run.webp";
import phoneCalendarShot from "@/public/screenshots/phone-calendar.webp";
import phoneHomeShot from "@/public/screenshots/phone-home.webp";
import phoneLeaveShot from "@/public/screenshots/phone-leave.webp";
import phoneWeekShot from "@/public/screenshots/phone-week.webp";
import planningVisitShot from "@/public/screenshots/planning-visit.webp";
import reportingDashboardShot from "@/public/screenshots/reporting-dashboard.webp";

export type Locale = "en" | "fr" | "nl";

/** Localized URL segment the feature pages live under. */
export const FEATURE_SEGMENT: Record<Locale, string> = {
  en: "features",
  nl: "functies",
  fr: "fonctionnalites",
};

export interface FeatureShot {
  image: StaticImageData;
  /** Render inside the phone bezel instead of a full-width browser shot. */
  phone?: boolean;
}

export interface FeaturePage {
  /** Key into the `features` and `featurePages` message namespaces. */
  key: string;
  icon: LucideIcon;
  shots: FeatureShot[];
  slugs: Record<Locale, string>;
}

export const FEATURE_PAGES: FeaturePage[] = [
  {
    key: "planning",
    icon: CalendarRange,
    shots: [{ image: planningVisitShot }, { image: clientTraitsShot }],
    slugs: {
      nl: "zorgplanning",
      en: "care-planning",
      fr: "planification",
    },
  },
  {
    key: "mobile",
    icon: Smartphone,
    shots: [
      { image: phoneHomeShot, phone: true },
      { image: phoneCalendarShot, phone: true },
      { image: phoneLeaveShot, phone: true },
    ],
    slugs: {
      nl: "mobiele-app",
      en: "mobile-app",
      fr: "application-mobile",
    },
  },
  {
    key: "clients",
    icon: FolderOpen,
    shots: [{ image: clientFileShot }, { image: clientTimelineShot }],
    slugs: {
      nl: "clientbeheer",
      en: "client-management",
      fr: "gestion-clients",
    },
  },
  {
    key: "documents",
    icon: FileText,
    shots: [{ image: clientDocumentsShot }],
    slugs: {
      nl: "documenten-en-formulieren",
      en: "documents-and-forms",
      fr: "documents-et-formulaires",
    },
  },
  {
    key: "timeAndTravel",
    icon: Route,
    shots: [{ image: phoneWeekShot, phone: true }],
    slugs: {
      nl: "tijdsregistratie-en-verplaatsingen",
      en: "time-and-travel-registration",
      fr: "temps-et-deplacements",
    },
  },
  {
    key: "vesta",
    icon: Landmark,
    shots: [],
    slugs: {
      nl: "vesta-rapportering",
      en: "vesta-reporting",
      fr: "vesta-rapports",
    },
  },
  {
    key: "invoicing",
    icon: Receipt,
    shots: [{ image: invoicingRunShot }, { image: invoicingListShot }],
    slugs: {
      nl: "facturatie",
      en: "invoicing",
      fr: "facturation",
    },
  },
  {
    key: "employees",
    icon: Users,
    shots: [{ image: employeeContractShot }, { image: employeeTraitsShot }],
    slugs: {
      nl: "medewerkers",
      en: "employees",
      fr: "collaborateurs",
    },
  },
  {
    key: "reporting",
    icon: ChartColumn,
    shots: [{ image: reportingDashboardShot }],
    slugs: {
      nl: "rapportering",
      en: "reporting",
      fr: "rapports",
    },
  },
  {
    key: "atlas",
    icon: Compass,
    shots: [{ image: atlasChatShot }],
    slugs: {
      nl: "atlas",
      en: "atlas",
      fr: "atlas",
    },
  },
  {
    key: "academy",
    icon: GraduationCap,
    shots: [{ image: academyCoursesShot }],
    slugs: {
      nl: "academy",
      en: "academy",
      fr: "academy",
    },
  },
];

export interface FeatureGroup {
  /** Key into `navbar.groups`. */
  labelKey: string;
  features: string[];
}

/** How the feature pages are grouped in the header menu. */
export const FEATURE_GROUPS: FeatureGroup[] = [
  { labelKey: "care", features: ["planning", "clients", "documents"] },
  {
    labelKey: "staff",
    features: ["mobile", "timeAndTravel", "employees", "academy"],
  },
  {
    labelKey: "admin",
    features: ["invoicing", "vesta", "reporting", "atlas"],
  },
];

export function findFeatureByKey(key: string): FeaturePage | undefined {
  return FEATURE_PAGES.find((f) => f.key === key);
}

export function findFeatureBySlug(
  locale: Locale,
  slug: string
): FeaturePage | undefined {
  return FEATURE_PAGES.find((f) => f.slugs[locale] === slug);
}

/** Public, localized path of a feature page, e.g. /nl/functies/zorgplanning */
export function featurePath(locale: Locale, key: string): string {
  const feature = findFeatureByKey(key);
  if (!feature) return `/${locale}`;
  return `/${locale}/${FEATURE_SEGMENT[locale]}/${feature.slugs[locale]}`;
}
