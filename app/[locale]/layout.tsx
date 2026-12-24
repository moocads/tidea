import type { Metadata } from "next";
import { Ubuntu } from "next/font/google";
import "../globals.css";
import {hasLocale, NextIntlClientProvider} from "next-intl";
import {getMessages, getTranslations, setRequestLocale} from "next-intl/server";
import {notFound} from "next/navigation";
import {Suspense} from "react";
import {OpenAIPageViews} from "@/components/openai-page-views";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import {getPathname} from "@/i18n/navigation";
import {routing} from "@/i18n/routing";
import {products} from "@/lib/content";
import {getSitePageAlternates, TIDEA_ORIGIN} from "@/lib/site-config";

const ubuntu = Ubuntu({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-ubuntu",
  weight: ["300", "400", "500", "700"],
});

export function generateStaticParams() {
  return routing.locales.map((locale) => ({locale}));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{locale: string}>;
}): Promise<Metadata> {
  const {locale} = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  const t = await getTranslations({locale, namespace: "Metadata"});

  return {
    metadataBase: new URL(TIDEA_ORIGIN),
    title: {default: t("title"), template: "%s | TIDEA"},
    description: t("description"),
    alternates: getSitePageAlternates("/", locale),
  };
}

export default async function RootLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{locale: string}>;
}>) {
  const {locale} = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const messages = await getMessages();
  const productPaths = Object.keys(products).map((slug) =>
    getPathname({href: `/${slug}`, locale}),
  );

  return (
    <html className={ubuntu.variable} lang={locale}>
      <head>
        <script
          id="openai-measurement-pixel"
          dangerouslySetInnerHTML={{
            __html: `
              (function (w, d, s, u) {
                if (w.oaiq) return;
                var q = function () { q.q.push(arguments); };
                q.q = [];
                w.oaiq = q;
                var j = d.createElement(s);
                j.async = true;
                j.src = u;
                var f = d.getElementsByTagName(s)[0];
                f.parentNode.insertBefore(j, f);
                w.oaiq("init", {pixelId: "F5bitTqQvQwXEDcZVrafbJ", debug: true});
              })(window, document, "script", "https://bzrcdn.openai.com/sdk/oaiq.min.js");
            `,
          }}
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag() { window.dataLayer.push(arguments); }
              gtag('js', new Date());
            `,
          }}
        />
        <script async src="https://www.googletagmanager.com/gtm.js?id=GTM-PFSDR54B" />
      </head>
      <body>
        <NextIntlClientProvider messages={messages}>
          <Suspense fallback={null}>
            <OpenAIPageViews productPaths={productPaths} />
            <SiteHeader />
            {children}
            <SiteFooter />
          </Suspense>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
