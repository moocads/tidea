"use client";

import Image from "next/image";
import {useRouter} from "next/navigation";
import {useLocale, useTranslations} from "next-intl";
import { ChevronDown, Menu, X } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";
import {getPathname, Link, usePathname} from "@/i18n/navigation";
import {getLocaleRegion, regionConfig, type Region} from "@/lib/region";
import { EASE_OUT } from "@/lib/motion";

function isCurrent(pathname: string, href: string) {
  if (href === "/") return pathname === href;
  return pathname.startsWith(href);
}

function RegionControls({mobile = false}: {mobile?: boolean}) {
  const t = useTranslations("Header");
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();
  const region = getLocaleRegion(locale);
  const [regionOpen, setRegionOpen] = useState(false);
  const regions: Region[] = ["CA", "US"];

  function selectRegion(nextRegion: Region) {
    setRegionOpen(false);
    if (nextRegion === region) return;

    const target = getPathname({href: pathname, locale: nextRegion === "US" ? "en-US" : "en-CA"});
    router.replace(`${target}${window.location.search}${window.location.hash}`, {scroll: false});
  }

  return (
    <div
      className={
        mobile
          ? "mt-8 flex items-start justify-between gap-4 border-t border-black/10 pt-6"
          : "hidden items-center gap-3 md:flex"
      }
    >
      <div className="relative">
        <button
          aria-expanded={regionOpen}
          aria-label={t("region")}
          className="flex min-h-10 items-center gap-2 rounded-full border border-black/10 bg-white/70 px-3 text-sm font-medium transition hover:bg-white"
          onClick={() => setRegionOpen((value) => !value)}
          type="button"
        >
          <span className="text-lg leading-none" role="img" aria-hidden>
            {regionConfig[region].flag}
          </span>
          <span>{region}</span>
          <ChevronDown
            aria-hidden
            className={`transition-transform ${regionOpen ? "rotate-180" : ""}`}
            size={14}
          />
        </button>
        {regionOpen ? (
          <div className={`absolute z-50 mt-2 w-48 rounded-2xl border border-black/10 bg-white p-2 shadow-[0_16px_36px_rgba(29,45,70,0.16)] ${mobile ? "left-0" : "right-0"}`}>
            {regions.map((option) => (
              <button
                className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-sm transition hover:bg-brand-100 ${option === region ? "bg-brand-50 font-semibold" : ""}`}
                key={option}
                onClick={() => selectRegion(option)}
                type="button"
              >
                <span className="text-lg" role="img" aria-hidden>
                  {regionConfig[option].flag}
                </span>
                <span>
                  {option === "CA" ? t("canada") : t("unitedStates")}
                </span>
              </button>
            ))}
          </div>
        ) : null}
      </div>

      {region === "CA" ? (
        <div aria-label={t("language")} className="flex min-h-10 items-center rounded-full border border-black/10 bg-white/70 p-1 text-xs font-semibold">
          <Link
            aria-current={locale === "en-CA" ? "page" : undefined}
            className={`rounded-full px-3 py-2 transition ${locale === "en-CA" ? "bg-brand-600 text-white" : "hover:bg-white"}`}
            href={pathname}
            locale="en-CA"
          >
            EN
          </Link>
          <Link
            aria-current={locale === "fr-CA" ? "page" : undefined}
            className={`rounded-full px-3 py-2 transition ${locale === "fr-CA" ? "bg-brand-600 text-white" : "hover:bg-white"}`}
            href={pathname}
            locale="fr-CA"
          >
            FR
          </Link>
        </div>
      ) : null}
    </div>
  );
}

export function SiteHeader() {
  const t = useTranslations("Header");
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const menuTransition = prefersReducedMotion
    ? { duration: 0 }
    : { duration: 0.3, ease: EASE_OUT };
  const mainLinks = [
    { href: "/" as const, label: t("home") },
    { href: "/aboutus" as const, label: t("about") },
    { href: "/partnership" as const, label: t("partnership") },
  ];
  const supportLinks = [
    { href: "/customer-care" as const, label: t("faq") },
    { href: "/contact-us" as const, label: t("contact") },
    { href: "/warranty" as const, label: t("warranty") },
  ];
  const isProductsPage = pathname === "/vacuums" || ["/tc-100", "/tc-200", "/tc-500"].some((path) => pathname.startsWith(path));

  useEffect(() => {
    document.body.classList.toggle("overflow-hidden", open);
    return () => document.body.classList.remove("overflow-hidden");
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 md:px-8 md:pt-6 ">
      <div className="mx-auto flex h-14 max-w-[1380px] items-center justify-between rounded-full border border-white/60 bg-white/65 px-6 shadow-[0_12px_40px_rgba(15,35,65,0.16),inset_0_1px_0_rgba(255,255,255,0.8)] backdrop-blur-xl backdrop-saturate-150 md:h-16 md:px-8 z-50">
        <Link aria-label={t("homeLabel")} href="/" className="relative z-50 block w-[116px] md:w-[132px]">
          <Image
            alt="TIDEA"
            className="h-auto w-full"
            height={267}
            preload
            src="/images/tidea/451416_ede2202648b24e5086202d58fcdc170d~mv2.png"
            width={734}
          />
        </Link>

        <nav aria-label={t("mainNavigation")} className="hidden items-center gap-8 font-[family-name:var(--font-ubuntu)] text-[15px] md:flex">
          <Link className={isCurrent(pathname, "/") ? "nav-link active" : "nav-link"} href="/">
            {t("home")}
          </Link>
          <Link className={isProductsPage ? "nav-link active" : "nav-link"} href="/vacuums">
            {t("products")}
          </Link>
          <Link className={isCurrent(pathname, "/aboutus") ? "nav-link active" : "nav-link"} href="/aboutus">
            {t("about")}
          </Link>
          <div className="group relative py-4">
            <Link className={isCurrent(pathname, "/customer-care") ? "nav-link active flex items-center gap-1" : "nav-link flex items-center gap-1"} href="/customer-care">
              {t("support")} <ChevronDown aria-hidden size={15} />
            </Link>
            <div className="invisible absolute left-1/2 top-full w-44 -translate-x-1/2 rounded-2xl bg-white p-2 opacity-0 shadow-[0_16px_36px_rgba(29,45,70,0.16)] transition group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
              {supportLinks.map((link) => (
                <Link className="block rounded-xl px-4 py-3 text-sm hover:bg-[#e9eff9]" href={link.href} key={link.href}>
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
          <Link className={isCurrent(pathname, "/partnership") ? "nav-link active" : "nav-link"} href="/partnership">
            {t("partnership")}
          </Link>
        </nav>

        <RegionControls />
        <button
          aria-expanded={open}
          aria-label={open ? t("closeNavigation") : t("openNavigation")}
          className="relative z-50 grid size-10 place-items-center rounded-full hover:bg-white md:hidden"
          onClick={() => setOpen((value) => !value)}
          type="button"
        >
          {open ? <X aria-hidden size={22} /> : <Menu aria-hidden size={22} />}
        </button>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.div
            animate={{ opacity: 1 }}
            className="fixed inset-0 z-40 overflow-y-auto bg-[#eef2f8] px-8 pb-12 pt-16 md:hidden"
            exit={{ opacity: 0 }}
            initial={{ opacity: 0 }}
            key="mobile-menu"
            transition={menuTransition}
          >
            <nav aria-label={t("mobileNavigation")} className="mx-auto mt-12 max-w-md">
              <RegionControls mobile />
              {mainLinks.slice(0, 1).map((link) => (
                <Link className="mobile-nav-link" href={link.href} key={link.href} onClick={() => setOpen(false)}>{link.label}</Link>
              ))}
              <Link className="mobile-nav-link" href="/vacuums" onClick={() => setOpen(false)}>{t("products")}</Link>
              <p className="mb-3 mt-8 text-xs font-semibold uppercase tracking-[0.15em] text-[#5676ae]">{t("company")}</p>
              {mainLinks.slice(1).map((link) => (
                <Link className="mobile-nav-link" href={link.href} key={link.href} onClick={() => setOpen(false)}>{link.label}</Link>
              ))}
              <p className="mb-3 mt-8 text-xs font-semibold uppercase tracking-[0.15em] text-[#5676ae]">{t("support")}</p>
              {supportLinks.map((link) => (
                <Link className="mobile-nav-link" href={link.href} key={link.href} onClick={() => setOpen(false)}>{link.label}</Link>
              ))}
            </nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
