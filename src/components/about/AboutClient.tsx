"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Coffee, Laptop, MessageCircle, Sun, Users } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { UI_COPY } from "@/data/site";
import { useLanguage } from "@/lib/language-context";

export function AboutClient() {
  const { locale } = useLanguage();
  const reasonIcons = [Sun, Laptop, MessageCircle, Users];

  return (
    <div className="bg-warm-white">
      {/* Hero Banner */}
      <section className="px-4 pb-6 pt-4 sm:px-6 lg:px-8">
        <div className="relative mx-auto min-h-[340px] max-w-7xl overflow-hidden rounded-[26px] border border-soft-gray sm:min-h-[420px]">
          <Image
            src="/images/seating-workspace.jpg"
            alt="Bright modern industrial seating space at Kuta Coffee"
            fill
            priority
            sizes="(max-width: 1280px) 100vw, 1280px"
            className="object-cover object-center"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-charcoal/40 to-charcoal/15"
            aria-hidden="true"
          />
          <div className="relative z-10 flex min-h-[340px] flex-col justify-end p-6 sm:min-h-[420px] sm:p-10 lg:p-14">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-sand-beige">
              {UI_COPY.aboutPage.eyebrow[locale]}
            </p>
            <h1 className="mt-2 max-w-2xl font-serif text-3xl font-medium leading-[1.12] tracking-tight text-warm-white sm:text-4xl lg:text-5xl">
              {UI_COPY.aboutPage.headline[locale]}
            </h1>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-warm-white/90 sm:text-base">
              {UI_COPY.aboutPage.subtext[locale]}
            </p>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16 lg:px-10">
          <Reveal className="lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-walnut">
              {UI_COPY.aboutPage.storyEyebrow[locale]}
            </p>
            <h2 className="mt-3 font-serif text-3xl font-medium leading-[1.15] tracking-tight text-charcoal sm:text-4xl">
              {UI_COPY.aboutPage.storyTitle[locale]}
            </h2>
            <p className="mt-6 text-base leading-relaxed text-charcoal sm:text-lg">
              {UI_COPY.aboutPage.storyP1[locale]}
            </p>
            <p className="mt-4 text-base leading-relaxed text-charcoal-soft">
              {UI_COPY.aboutPage.storyP2[locale]}
            </p>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-6">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[24px] border border-soft-gray bg-sand-beige">
              <Image
                src="/images/cafe-community.jpg"
                alt="Guests enjoying relaxed coffee conversation at Kuta Coffee"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Coffee Philosophy */}
      <section className="border-y border-soft-gray/80 bg-sand-beige/35 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-walnut">
              {UI_COPY.aboutPage.philosophyEyebrow[locale]}
            </p>
            <h2 className="mt-3 font-serif text-3xl font-medium leading-[1.15] tracking-tight text-charcoal sm:text-4xl">
              {UI_COPY.aboutPage.philosophyTitle[locale]}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-charcoal-soft">
              {UI_COPY.aboutPage.philosophyP1[locale]}
            </p>
          </Reveal>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {UI_COPY.aboutPage.philosophyPillars.map((pillar, idx) => (
              <Reveal key={pillar.title.en} delay={idx * 0.06}>
                <div className="flex h-full flex-col rounded-[22px] border border-soft-gray bg-cream-card p-7">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-sand-beige/70 text-walnut">
                    <Coffee className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 font-serif text-xl font-medium text-charcoal">
                    {pillar.title[locale]}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-charcoal-soft">
                    {pillar.desc[locale]}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Our Space */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16 lg:px-10">
          <Reveal className="order-2 lg:order-1 lg:col-span-6">
            <div className="grid grid-cols-2 gap-4">
              <div className="relative aspect-[3/4] overflow-hidden rounded-[20px] border border-soft-gray">
                <Image
                  src="/images/about-corner.jpg"
                  alt="Walnut coffee table against exposed concrete wall"
                  fill
                  sizes="(max-width: 1024px) 50vw, 25vw"
                  className="object-cover"
                />
              </div>
              <div className="relative mt-8 aspect-[3/4] overflow-hidden rounded-[20px] border border-soft-gray">
                <Image
                  src="/images/barista-pour.jpg"
                  alt="Barista pouring latte art at walnut espresso bar"
                  fill
                  sizes="(max-width: 1024px) 50vw, 25vw"
                  className="object-cover"
                />
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="order-1 lg:order-2 lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-walnut">
              {UI_COPY.aboutPage.spaceEyebrow[locale]}
            </p>
            <h2 className="mt-3 font-serif text-3xl font-medium leading-[1.15] tracking-tight text-charcoal sm:text-4xl">
              {UI_COPY.aboutPage.spaceTitle[locale]}
            </h2>
            <p className="mt-6 text-base leading-relaxed text-charcoal">
              {UI_COPY.aboutPage.spaceP1[locale]}
            </p>
            <p className="mt-4 text-base leading-relaxed text-charcoal-soft">
              {UI_COPY.aboutPage.spaceP2[locale]}
            </p>

            {/* Palette Swatch Strip reflecting the interior */}
            <div className="mt-8 flex flex-wrap items-center gap-3 pt-2">
              {[
                { name: "Warm White", hex: "#F7F5F0", border: true },
                { name: "Sand Beige", hex: "#E8DDCD", border: false },
                { name: "Walnut", hex: "#966744", border: false },
                { name: "Charcoal", hex: "#292929", border: false },
                { name: "Olive", hex: "#596747", border: false },
              ].map((swatch) => (
                <div
                  key={swatch.name}
                  className="inline-flex items-center gap-2 rounded-full border border-soft-gray bg-cream-card px-3 py-1.5 text-xs text-charcoal-soft"
                >
                  <span
                    className={`h-3.5 w-3.5 rounded-full ${
                      swatch.border ? "border border-soft-gray" : ""
                    }`}
                    style={{ backgroundColor: swatch.hex }}
                    aria-hidden="true"
                  />
                  <span>{swatch.name}</span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Why Visit Kuta Coffee */}
      <section className="px-5 pb-20 sm:px-8 sm:pb-28 lg:px-10">
        <div className="mx-auto max-w-7xl rounded-[28px] border border-soft-gray bg-sand-beige/45 px-6 py-14 sm:px-12 sm:py-16">
          <Reveal className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-walnut">
              {UI_COPY.aboutPage.whyEyebrow[locale]}
            </p>
            <h2 className="mt-3 font-serif text-3xl font-medium leading-[1.15] tracking-tight text-charcoal sm:text-4xl">
              {UI_COPY.aboutPage.whyTitle[locale]}
            </h2>
          </Reveal>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {UI_COPY.aboutPage.reasons.map((reason, idx) => {
              const Icon = reasonIcons[idx];
              return (
                <Reveal key={reason.title.en} delay={idx * 0.05}>
                  <div className="h-full rounded-2xl border border-soft-gray bg-cream-card p-6">
                    <Icon className="h-5 w-5 text-olive" aria-hidden="true" />
                    <h3 className="mt-4 font-serif text-lg font-medium text-charcoal">
                      {reason.title[locale]}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-charcoal-soft">
                      {reason.desc[locale]}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>

          <div className="mt-10 flex flex-wrap gap-3">
            <Link
              href="/menu"
              className="group inline-flex items-center gap-2 rounded-full bg-charcoal px-6 py-3 text-sm font-semibold text-warm-white transition-colors hover:bg-walnut"
            >
              <span>{UI_COPY.home.exploreMenu[locale]}</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full border border-charcoal/25 bg-cream-card px-6 py-3 text-sm font-semibold text-charcoal transition-colors hover:border-charcoal"
            >
              <span>{UI_COPY.home.findLocation[locale]}</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
