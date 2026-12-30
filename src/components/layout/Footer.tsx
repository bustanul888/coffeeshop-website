"use client";

import Link from "next/link";
import { Clock, MapPin, MessageCircle } from "lucide-react";
import { InstagramIcon } from "@/components/ui/InstagramIcon";
import { LogoMark } from "@/components/ui/LogoMark";
import { SITE_CONFIG, UI_COPY } from "@/data/site";
import { useLanguage } from "@/lib/language-context";
import { buildWhatsAppUrl, getGeneralOrderMessage } from "@/lib/whatsapp";

export function Footer() {
  const { locale } = useLanguage();
  const whatsappUrl = buildWhatsAppUrl(getGeneralOrderMessage(locale));
  const year = 2026;

  return (
    <footer className="border-t border-soft-gray bg-sand-beige/45">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-10 lg:py-20">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <Link href="/" className="group inline-flex items-center gap-2.5 text-charcoal">
              <LogoMark className="h-9 w-9 transition-transform duration-300 ease-out group-hover:rotate-6 group-hover:scale-105" />
              <div className="flex flex-col leading-none">
                <span className="font-serif text-xl font-semibold italic tracking-tight">
                  {SITE_CONFIG.brandName}
                </span>
                <span className="mt-1 text-[10px] font-medium tracking-[0.14em] text-walnut">
                  Kuta, Lombok
                </span>
              </div>
            </Link>
            <p className="mt-4 font-serif text-lg italic text-walnut">
              {SITE_CONFIG.tagline}
            </p>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-charcoal-soft">
              {UI_COPY.home.heroSubtext[locale]}
            </p>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-charcoal">
              {UI_COPY.footer.navigation[locale]}
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-charcoal-soft">
              <li>
                <Link href="/" className="transition-colors hover:text-walnut">
                  {UI_COPY.nav.home[locale]}
                </Link>
              </li>
              <li>
                <Link href="/menu" className="transition-colors hover:text-walnut">
                  {UI_COPY.nav.menu[locale]}
                </Link>
              </li>
              <li>
                <Link href="/about" className="transition-colors hover:text-walnut">
                  {UI_COPY.nav.about[locale]}
                </Link>
              </li>
              <li>
                <Link href="/gallery" className="transition-colors hover:text-walnut">
                  {UI_COPY.nav.gallery[locale]}
                </Link>
              </li>
              <li>
                <Link href="/contact" className="transition-colors hover:text-walnut">
                  {UI_COPY.nav.contact[locale]}
                </Link>
              </li>
            </ul>
          </div>

          {/* Visit & Hours */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-charcoal">
              {UI_COPY.footer.visitUs[locale]}
            </h3>
            <div className="mt-4 space-y-4 text-sm text-charcoal-soft">
              <div className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-walnut" aria-hidden="true" />
                <div>
                  <p>{SITE_CONFIG.address.street}</p>
                  <p>{SITE_CONFIG.address.area}</p>
                  <p>{SITE_CONFIG.address.region}</p>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-walnut" aria-hidden="true" />
                <div>
                  <p className="font-medium text-charcoal">
                    {SITE_CONFIG.hours.days[locale]}
                  </p>
                  <p>{SITE_CONFIG.hours.time}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Connect */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-charcoal">
              {UI_COPY.footer.connect[locale]}
            </h3>
            <div className="mt-4 flex flex-col gap-3">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 rounded-xl border border-soft-gray bg-cream-card px-4 py-3 text-sm font-medium text-charcoal transition-colors hover:border-olive hover:text-olive"
              >
                <MessageCircle className="h-4 w-4 text-olive" aria-hidden="true" />
                <div>
                  <span className="block leading-tight">WhatsApp</span>
                  <span className="block text-xs font-normal text-charcoal-soft">
                    {SITE_CONFIG.whatsappDisplay}
                  </span>
                </div>
              </a>
              <a
                href={SITE_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 rounded-xl border border-soft-gray bg-cream-card px-4 py-3 text-sm font-medium text-charcoal transition-colors hover:border-walnut hover:text-walnut"
              >
                <InstagramIcon className="h-4 w-4 text-walnut" />
                <div>
                  <span className="block leading-tight">Instagram</span>
                  <span className="block text-xs font-normal text-charcoal-soft">
                    {SITE_CONFIG.instagramHandle}
                  </span>
                </div>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-3 border-t border-soft-gray pt-6 text-xs text-charcoal-soft sm:flex-row sm:items-center">
          <p>
            © {year} {SITE_CONFIG.brandName}. {UI_COPY.footer.rights[locale]}
          </p>
          <p>{UI_COPY.footer.demoNote[locale]}</p>
        </div>
      </div>
    </footer>
  );
}
