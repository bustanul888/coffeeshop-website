"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { UI_COPY } from "@/data/site";
import { useLanguage } from "@/lib/language-context";

export function AtmosphereSection() {
  const { locale } = useLanguage();

  const cards = [
    {
      src: "/images/barista-pour.jpg",
      alt: "Barista pouring silky latte art at Kuta Coffee espresso counter",
      label: { en: "Crafted Daily", id: "Diseduh Setiap Hari" },
      span: "md:col-span-7 aspect-[4/3]",
    },
    {
      src: "/images/espresso-bar.jpg",
      alt: "Close-up of fresh espresso pulling from a stainless portafilter",
      label: { en: "Espresso Bar", id: "Bar Espresso" },
      span: "md:col-span-5 aspect-[4/3] md:aspect-auto",
    },
    {
      src: "/images/cafe-community.jpg",
      alt: "Friends relaxing and chatting over coffee in a bright cafe",
      label: { en: "Good Company", id: "Kebersamaan" },
      span: "md:col-span-5 aspect-[4/3]",
    },
    {
      src: "/images/seating-workspace.jpg",
      alt: "Communal natural oak table with laptop and iced coffee in sunlit concrete interior",
      label: { en: "Work & Unwind", id: "Bekerja & Bersantai" },
      span: "md:col-span-7 aspect-[4/3]",
    },
  ];

  return (
    <section className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <Reveal className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-walnut">
              {UI_COPY.home.atmosphereEyebrow[locale]}
            </p>
            <h2 className="mt-3 font-serif text-3xl font-medium leading-[1.15] tracking-tight text-charcoal sm:text-4xl lg:text-5xl">
              {UI_COPY.home.atmosphereHeadline[locale]}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-charcoal-soft">
              {UI_COPY.home.atmosphereSubtext[locale]}
            </p>
          </div>
          <Link
            href="/gallery"
            className="group inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-charcoal transition-colors hover:text-walnut"
          >
            <span>{UI_COPY.home.viewGallery[locale]}</span>
            <ArrowRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </Reveal>

        <div className="mt-12 grid gap-5 md:grid-cols-12 md:auto-rows-[320px] lg:auto-rows-[360px]">
          {cards.map((card, idx) => (
            <Reveal
              key={card.src}
              delay={idx * 0.06}
              className={`group relative overflow-hidden rounded-[24px] border border-soft-gray bg-sand-beige ${card.span}`}
            >
              <Link href="/gallery" className="block h-full w-full">
                <Image
                  src={card.src}
                  alt={card.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 55vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-charcoal/55 via-transparent to-transparent opacity-85 transition-opacity duration-300 group-hover:opacity-100"
                  aria-hidden="true"
                />
                <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between">
                  <span className="rounded-full bg-warm-white/90 px-3.5 py-1.5 text-xs font-semibold text-charcoal backdrop-blur-sm">
                    {card.label[locale]}
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
