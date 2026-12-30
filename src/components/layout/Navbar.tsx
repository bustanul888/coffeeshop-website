"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, MessageCircle, ShoppingBag, X } from "lucide-react";
import { LogoMark } from "@/components/ui/LogoMark";
import { UI_COPY, SITE_CONFIG } from "@/data/site";
import { useCart } from "@/lib/cart-context";
import { useLanguage } from "@/lib/language-context";
import { buildWhatsAppUrl, getGeneralOrderMessage } from "@/lib/whatsapp";

const NAV_LINKS = [
  { href: "/", key: "home" as const },
  { href: "/menu", key: "menu" as const },
  { href: "/about", key: "about" as const },
  { href: "/gallery", key: "gallery" as const },
  { href: "/contact", key: "contact" as const },
];

export function Navbar() {
  const pathname = usePathname();
  const { locale, setLocale } = useLanguage();
  const { totalItems, openCart } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const whatsappUrl = buildWhatsAppUrl(getGeneralOrderMessage(locale));

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-soft-gray/90 bg-warm-white/95 backdrop-blur-md shadow-[0_2px_20px_rgba(41,41,41,0.04)]"
          : "border-b border-transparent bg-warm-white/90 backdrop-blur-sm"
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10">
        {/* Brand */}
        <Link
          href="/"
          className="group flex items-center gap-2.5 text-charcoal focus:outline-none focus-visible:ring-2 focus-visible:ring-walnut rounded-md"
          onClick={() => setMobileOpen(false)}
        >
          <LogoMark className="h-9 w-9 text-charcoal transition-transform duration-300 ease-out group-hover:rotate-6 group-hover:scale-105" />
          <div className="flex flex-col leading-none">
            <span className="font-serif text-lg font-semibold italic tracking-tight text-charcoal sm:text-xl">
              {SITE_CONFIG.brandName}
            </span>
            <span className="mt-1 text-[10px] font-medium tracking-[0.14em] text-walnut">
              Kuta, Lombok
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-8 lg:flex" aria-label="Main navigation">
          {NAV_LINKS.map((link) => {
            const isActive =
              link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative py-1.5 text-sm font-medium transition-colors duration-200 ${
                  isActive ? "text-charcoal" : "text-charcoal-soft hover:text-charcoal"
                }`}
              >
                {UI_COPY.nav[link.key][locale]}
                {isActive && (
                  <motion.span
                    layoutId="nav-active-underline"
                    className="absolute bottom-0 left-0 right-0 h-[2px] rounded-full bg-walnut"
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Desktop Controls */}
        <div className="hidden items-center gap-3.5 lg:flex">
          <div
            className="flex items-center rounded-full border border-soft-gray bg-cream-card p-0.5 text-xs font-semibold"
            role="group"
            aria-label="Language selector"
          >
            <button
              type="button"
              onClick={() => setLocale("en")}
              className={`rounded-full px-2.5 py-1 transition-colors cursor-pointer ${
                locale === "en"
                  ? "bg-sand-beige text-charcoal"
                  : "text-charcoal-soft hover:text-charcoal"
              }`}
              aria-pressed={locale === "en"}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLocale("id")}
              className={`rounded-full px-2.5 py-1 transition-colors cursor-pointer ${
                locale === "id"
                  ? "bg-sand-beige text-charcoal"
                  : "text-charcoal-soft hover:text-charcoal"
              }`}
              aria-pressed={locale === "id"}
            >
              ID
            </button>
          </div>

          <button
            type="button"
            onClick={openCart}
            className="relative inline-flex h-10 w-10 items-center justify-center rounded-full border border-soft-gray bg-cream-card text-charcoal transition-colors hover:border-walnut/50 hover:bg-sand-beige/60 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-walnut"
            aria-label={UI_COPY.cart.openLabel[locale]}
          >
            <ShoppingBag className="h-4 w-4" aria-hidden="true" />
            {totalItems > 0 && (
              <span className="absolute -right-1 -top-1 flex h-5 min-w-[20px] items-center justify-center rounded-full bg-walnut px-1 text-[10px] font-bold text-warm-white">
                {totalItems}
              </span>
            )}
          </button>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-olive px-4 py-2.5 text-sm font-medium text-warm-white transition-all duration-200 hover:bg-charcoal focus:outline-none focus-visible:ring-2 focus-visible:ring-walnut focus-visible:ring-offset-2 focus-visible:ring-offset-warm-white"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>{UI_COPY.nav.orderWhatsapp[locale]}</span>
          </a>
        </div>

        {/* Mobile Controls */}
        <div className="flex items-center gap-2 lg:hidden">
          <button
            type="button"
            onClick={openCart}
            className="relative inline-flex h-10 w-10 items-center justify-center rounded-full border border-soft-gray bg-cream-card text-charcoal transition-colors hover:bg-sand-beige/60 cursor-pointer"
            aria-label={UI_COPY.cart.openLabel[locale]}
          >
            <ShoppingBag className="h-4 w-4" aria-hidden="true" />
            {totalItems > 0 && (
              <span className="absolute -right-1 -top-1 flex h-5 min-w-[20px] items-center justify-center rounded-full bg-walnut px-1 text-[10px] font-bold text-warm-white">
                {totalItems}
              </span>
            )}
          </button>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full bg-olive px-3.5 py-2 text-xs font-medium text-warm-white transition-colors hover:bg-charcoal"
            aria-label={UI_COPY.nav.orderWhatsapp[locale]}
          >
            <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{UI_COPY.nav.shortWhatsapp[locale]}</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-soft-gray bg-cream-card text-charcoal transition-colors hover:bg-sand-beige/60 cursor-pointer"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-b border-soft-gray bg-warm-white lg:hidden"
          >
            <div className="mx-auto max-w-7xl space-y-6 px-5 py-6 sm:px-8">
              <nav className="flex flex-col space-y-1" aria-label="Mobile navigation">
                {NAV_LINKS.map((link) => {
                  const isActive =
                    link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      className={`flex items-center justify-between rounded-xl px-4 py-3 text-base font-medium transition-colors ${
                        isActive
                          ? "bg-sand-beige/70 text-charcoal"
                          : "text-charcoal-soft hover:bg-sand-beige/40 hover:text-charcoal"
                      }`}
                    >
                      <span>{UI_COPY.nav[link.key][locale]}</span>
                      {isActive && (
                        <span className="h-2 w-2 rounded-full bg-walnut" aria-hidden="true" />
                      )}
                    </Link>
                  );
                })}
              </nav>

              <div className="flex items-center justify-between border-t border-soft-gray pt-5">
                <span className="text-xs font-semibold uppercase tracking-[0.14em] text-charcoal-soft">
                  Language / Bahasa
                </span>
                <div
                  className="flex items-center rounded-full border border-soft-gray bg-cream-card p-0.5 text-xs font-semibold"
                  role="group"
                  aria-label="Mobile language selector"
                >
                  <button
                    type="button"
                    onClick={() => setLocale("en")}
                    className={`rounded-full px-3 py-1.5 transition-colors cursor-pointer ${
                      locale === "en" ? "bg-sand-beige text-charcoal" : "text-charcoal-soft"
                    }`}
                  >
                    EN
                  </button>
                  <button
                    type="button"
                    onClick={() => setLocale("id")}
                    className={`rounded-full px-3 py-1.5 transition-colors cursor-pointer ${
                      locale === "id" ? "bg-sand-beige text-charcoal" : "text-charcoal-soft"
                    }`}
                  >
                    ID
                  </button>
                </div>
              </div>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-olive px-5 py-3.5 text-sm font-semibold text-warm-white transition-colors hover:bg-charcoal"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>{UI_COPY.nav.orderWhatsapp[locale]}</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
