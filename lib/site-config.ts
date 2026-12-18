// Single source of truth for site-wide constants. No magic strings in components.

import {hasLocale} from "next-intl";
import {getPathname} from "@/i18n/navigation";
import {routing} from "@/i18n/routing";

export const GA_PLACEHOLDER_ID = "GA_MEASUREMENT_ID";
export const TIDEA_ORIGIN = "https://www.tidea-tech.com";

export function getSitePageUrl(href: string, locale: string) {
  const pathname = getPathname({
    href,
    locale: hasLocale(routing.locales, locale) ? locale : routing.defaultLocale,
  });

  return new URL(pathname, TIDEA_ORIGIN).href;
}

export function getSitePageAlternates(href: string, locale: string) {
  return {
    canonical: getSitePageUrl(href, locale),
    languages: Object.fromEntries([
      ...routing.locales.map((variant) => [variant, getSitePageUrl(href, variant)]),
      ["x-default", getSitePageUrl(href, routing.defaultLocale)],
    ]),
  };
}

export const siteConfig = {
  name: "__SITE_NAME__",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  ogImage: "/og/og-default.jpg",
  gaMeasurementId:
    process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID ?? GA_PLACEHOLDER_ID,
  contact: {
    email: "info@example.com",
    phone: "",
  },
  nav: [
    { key: "home", href: "/" },
    { key: "about", href: "/#about" },
    { key: "services", href: "/#services" },
    { key: "contact", href: "/#contact" },
  ],
} as const;

export type NavKey = (typeof siteConfig.nav)[number]["key"];
