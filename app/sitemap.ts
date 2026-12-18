import type { MetadataRoute } from "next";
import {routing} from "@/i18n/routing";
import {getSitePageAlternates} from "@/lib/site-config";

const routes = ["/", "/vacuums", "/tc-100", "/tc-500", "/tc-200", "/aboutus", "/customer-care", "/contact-us", "/warranty", "/partnership", "/privacy-policy", "/terms-and-conditions"];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return routes.flatMap((route) => routing.locales.map((locale) => {
    const {canonical, languages} = getSitePageAlternates(route, locale);
    return {
      url: canonical,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: route === "/" ? 1 : 0.8,
      alternates: {languages},
    };
  }));
}
