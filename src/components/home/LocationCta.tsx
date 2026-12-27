"use client";

import Link from "next/link";
import { Clock, MapPin, MessageCircle } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SITE_CONFIG, UI_COPY } from "@/data/site";
import { useLanguage } from "@/lib/language-context";
import { buildWhatsAppUrl, getGeneralOrderMessage } from "@/lib/whatsapp";

export function LocationCta() {
  const { locale } = useLanguage();
  const whatsappUrl = buildWhatsAppUrl(getGeneralOrderMessage(locale));

  return (
    <section className="px-5 pb-20 sm:px-8 sm:pb-28 lg:px-10">
      <Reveal className="mx-auto max-w-7xl overflow-hidden rounded-[28px] border border-soft-gray bg-sand-beige/65 px-6 py-14 sm:px-12 sm:py-20 lg:px-16">
        <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-soft-gray bg-cream-card px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-walnut">
            <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
            {UI_COPY.home.locationEyebrow[locale]}
          </span>

          <h2 className="mt-6 font-serif text-3xl font-medium leading-[1.12] tracking-tight text-charcoal sm:text-4xl lg:text-5xl">
            {UI_COPY.home.locationHeadline[locale]}
          </h2>

          <p className="mt-4 max-w-lg text-base leading-relaxed text-charcoal-soft sm:text-lg">
            {UI_COPY.home.locationSubtext[locale]}
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm text-charcoal-soft">
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-4 w-4 text-walnut" aria-hidden="true" />
              {SITE_CONFIG.hours.days[locale]} · {SITE_CONFIG.hours.time}
            </span>
            <span aria-hidden="true" className="hidden text-soft-gray sm:inline">
              •
            </span>
            <span>{SITE_CONFIG.address.area}</span>
          </div>

          <div className="mt-9 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-charcoal px-7 py-3.5 text-sm font-semibold text-warm-white transition-all duration-200 hover:bg-walnut"
            >
              <MapPin className="h-4 w-4" aria-hidden="true" />
              <span>{UI_COPY.home.findLocation[locale]}</span>
            </Link>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-olive/35 bg-cream-card px-7 py-3.5 text-sm font-semibold text-olive transition-all duration-200 hover:border-olive hover:bg-olive hover:text-warm-white"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>{UI_COPY.nav.orderWhatsapp[locale]}</span>
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
