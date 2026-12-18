import {defineRouting} from "next-intl/routing";

export const routing = defineRouting({
  locales: ["en-US", "en-CA", "fr-CA"],
  defaultLocale: "en-US",
  localePrefix: {
    mode: "as-needed",
    prefixes: {"en-CA": "/ca", "fr-CA": "/ca/fr"},
  },
  localeDetection: false,
  localeCookie: false,
  alternateLinks: false,
});

export type Locale = (typeof routing.locales)[number];

export function getLocaleLanguage(locale: string): "en" | "fr" {
  return locale.split("-")[0] === "fr" ? "fr" : "en";
}
