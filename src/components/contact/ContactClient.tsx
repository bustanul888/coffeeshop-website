"use client";

import {
  Clock,
  ExternalLink,
  Info,
  MapPin,
  MessageCircle,
  Navigation,
} from "lucide-react";
import { InstagramIcon } from "@/components/ui/InstagramIcon";
import { Reveal } from "@/components/ui/Reveal";
import { SITE_CONFIG, UI_COPY } from "@/data/site";
import { useLanguage } from "@/lib/language-context";
import { buildWhatsAppUrl, getGeneralOrderMessage } from "@/lib/whatsapp";

export function ContactClient() {
  const { locale } = useLanguage();
  const whatsappUrl = buildWhatsAppUrl(getGeneralOrderMessage(locale));

  return (
    <div className="bg-warm-white">
      {/* Header */}
      <section className="mx-auto max-w-7xl px-5 pb-10 pt-12 sm:px-8 sm:pt-16 lg:px-10">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-walnut">
          {UI_COPY.contactPage.eyebrow[locale]}
        </p>
        <h1 className="mt-3 font-serif text-4xl font-medium tracking-tight text-charcoal sm:text-5xl">
          {UI_COPY.contactPage.headline[locale]}
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-charcoal-soft sm:text-lg">
          {UI_COPY.contactPage.subtext[locale]}
        </p>

        {/* Placeholder Notice */}
        <div className="mt-8 flex items-start gap-3 rounded-2xl border border-soft-gray bg-sand-beige/40 px-4 py-3.5 text-xs leading-relaxed text-charcoal-soft sm:items-center sm:px-5 sm:text-sm">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-walnut sm:mt-0" aria-hidden="true" />
          <p>{UI_COPY.contactPage.placeholderNotice[locale]}</p>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="mx-auto max-w-7xl px-5 pb-14 sm:px-8 lg:px-10">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <Reveal>
            <div className="flex h-full flex-col rounded-[22px] border border-soft-gray bg-cream-card p-6">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-sand-beige/70 text-walnut">
                <MapPin className="h-5 w-5" aria-hidden="true" />
              </span>
              <h2 className="mt-5 font-serif text-lg font-medium text-charcoal">
                {UI_COPY.contactPage.cards.address[locale]}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-charcoal-soft">
                {SITE_CONFIG.address.street}
                <br />
                {SITE_CONFIG.address.area}
                <br />
                {SITE_CONFIG.address.region}
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.05}>
            <div className="flex h-full flex-col rounded-[22px] border border-soft-gray bg-cream-card p-6">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-sand-beige/70 text-walnut">
                <Clock className="h-5 w-5" aria-hidden="true" />
              </span>
              <h2 className="mt-5 font-serif text-lg font-medium text-charcoal">
                {UI_COPY.contactPage.cards.hours[locale]}
              </h2>
              <p className="mt-2 text-sm font-medium text-charcoal">
                {SITE_CONFIG.hours.days[locale]}
              </p>
              <p className="mt-1 text-sm text-charcoal-soft">
                {SITE_CONFIG.hours.time}
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex h-full flex-col rounded-[22px] border border-soft-gray bg-cream-card p-6 transition-all duration-200 hover:border-olive hover:shadow-[0_10px_28px_rgba(41,41,41,0.05)]"
            >
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-olive-soft text-olive transition-colors group-hover:bg-olive group-hover:text-warm-white">
                <MessageCircle className="h-5 w-5" aria-hidden="true" />
              </span>
              <h2 className="mt-5 flex items-center gap-1.5 font-serif text-lg font-medium text-charcoal">
                {UI_COPY.contactPage.cards.whatsapp[locale]}
                <ExternalLink
                  className="h-3.5 w-3.5 text-charcoal-soft transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </h2>
              <p className="mt-2 text-sm font-medium text-olive">
                {SITE_CONFIG.whatsappDisplay}
              </p>
              <p className="mt-1 text-xs text-charcoal-soft">
                {SITE_CONFIG.whatsappNote[locale]}
              </p>
            </a>
          </Reveal>

          <Reveal delay={0.15}>
            <a
              href={SITE_CONFIG.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex h-full flex-col rounded-[22px] border border-soft-gray bg-cream-card p-6 transition-all duration-200 hover:border-walnut hover:shadow-[0_10px_28px_rgba(41,41,41,0.05)]"
            >
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-sand-beige/70 text-walnut transition-colors group-hover:bg-walnut group-hover:text-warm-white">
                <InstagramIcon className="h-5 w-5" />
              </span>
              <h2 className="mt-5 flex items-center gap-1.5 font-serif text-lg font-medium text-charcoal">
                {UI_COPY.contactPage.cards.instagram[locale]}
                <ExternalLink
                  className="h-3.5 w-3.5 text-charcoal-soft transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </h2>
              <p className="mt-2 text-sm font-medium text-walnut">
                {SITE_CONFIG.instagramHandle}
              </p>
              <p className="mt-1 text-xs text-charcoal-soft">
                {SITE_CONFIG.email}
              </p>
            </a>
          </Reveal>
        </div>
      </section>

      {/* Map Placeholder + Direct Contact CTA */}
      <section className="mx-auto max-w-7xl px-5 pb-24 sm:px-8 lg:px-10">
        <div className="grid gap-8 lg:grid-cols-12">
          {/* Architectural Styled Google Maps Embed Placeholder */}
          <Reveal className="lg:col-span-7">
            <div className="relative flex min-h-[380px] flex-col items-center justify-center overflow-hidden rounded-[26px] border border-soft-gray bg-sand-beige/45 p-8 text-center sm:min-h-[430px]">
              {/* Subtle architectural street grid lines */}
              <div
                className="pointer-events-none absolute inset-0 opacity-45"
                style={{
                  backgroundImage:
                    "linear-gradient(to right, #D8D5CF 1px, transparent 1px), linear-gradient(to bottom, #D8D5CF 1px, transparent 1px)",
                  backgroundSize: "48px 48px",
                }}
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(247,245,240,0.85)_0%,rgba(232,221,205,0.25)_75%)]"
                aria-hidden="true"
              />

              <div className="relative z-10 flex max-w-md flex-col items-center">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-soft-gray bg-cream-card px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.12em] text-walnut">
                  {UI_COPY.contactPage.mapBadge[locale]}
                </span>

                <div className="mt-6 flex h-16 w-16 items-center justify-center rounded-full border-4 border-warm-white bg-walnut text-warm-white shadow-lg">
                  <MapPin className="h-7 w-7" aria-hidden="true" />
                </div>

                <h2 className="mt-5 font-serif text-2xl font-medium text-charcoal">
                  {UI_COPY.contactPage.mapTitle[locale]}
                </h2>
                <p className="mt-1 text-xs font-medium tracking-wider text-walnut">
                  {SITE_CONFIG.coordinates}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-charcoal-soft">
                  {UI_COPY.contactPage.mapSubtext[locale]}
                </p>

                <a
                  href={SITE_CONFIG.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex items-center gap-2 rounded-full bg-charcoal px-6 py-3 text-sm font-semibold text-warm-white transition-colors hover:bg-walnut"
                >
                  <Navigation className="h-4 w-4" aria-hidden="true" />
                  <span>{UI_COPY.contactPage.openInMaps[locale]}</span>
                </a>
              </div>
            </div>
          </Reveal>

          {/* Direct Contact Card */}
          <Reveal delay={0.08} className="lg:col-span-5">
            <div className="flex h-full flex-col justify-between rounded-[26px] border border-soft-gray bg-cream-card p-8 sm:p-10">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-walnut">
                  {SITE_CONFIG.brandName} · Kuta
                </p>
                <h2 className="mt-3 font-serif text-3xl font-medium leading-tight text-charcoal">
                  {UI_COPY.contactPage.directContactTitle[locale]}
                </h2>
                <p className="mt-4 text-base leading-relaxed text-charcoal-soft">
                  {UI_COPY.contactPage.directContactBody[locale]}
                </p>
              </div>

              <div className="mt-10 flex flex-col gap-3">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-olive px-6 py-3.5 text-sm font-semibold text-warm-white transition-colors hover:bg-charcoal"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>{UI_COPY.contactPage.chatWhatsapp[locale]}</span>
                </a>

                <a
                  href={SITE_CONFIG.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-soft-gray bg-warm-white px-6 py-3.5 text-sm font-semibold text-charcoal transition-colors hover:border-walnut hover:text-walnut"
                >
                  <InstagramIcon className="h-4 w-4" />
                  <span>{UI_COPY.contactPage.followInstagram[locale]}</span>
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
