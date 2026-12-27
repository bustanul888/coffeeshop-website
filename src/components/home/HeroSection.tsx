"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Clock, MapPin } from "lucide-react";
import { SITE_CONFIG, UI_COPY } from "@/data/site";
import { useLanguage } from "@/lib/language-context";

export function HeroSection() {
  const { locale } = useLanguage();

  return (
    <section className="relative overflow-hidden bg-warm-white px-4 pb-8 pt-4 sm:px-6 lg:px-8">
      <div className="relative mx-auto min-h-[580px] max-w-7xl overflow-hidden rounded-[28px] border border-soft-gray/70 sm:min-h-[640px] lg:min-h-[690px]">
        <Image
          src="/images/hero-interior.jpg"
          alt="Bright modern industrial interior of Kuta Coffee with exposed concrete walls, oak tables, and morning daylight"
          fill
          priority
          sizes="(max-width: 1280px) 100vw, 1280px"
          className="object-cover object-center"
        />

        {/* Soft architectural gradient scrim — keeps right/top bright & airy */}
        <div
          className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-charcoal/35 to-charcoal/10 sm:bg-gradient-to-r sm:from-charcoal/72 sm:via-charcoal/30 sm:to-transparent"
          aria-hidden="true"
        />

        <div className="relative z-10 flex min-h-[580px] flex-col justify-end p-6 sm:min-h-[640px] sm:justify-between sm:p-10 lg:min-h-[690px] lg:p-14">
          {/* Top metadata badge */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="hidden sm:block"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-warm-white/30 bg-warm-white/15 px-4 py-1.5 text-xs font-medium tracking-[0.12em] text-warm-white uppercase backdrop-blur-md">
              <span className="h-1.5 w-1.5 rounded-full bg-sand-beige" aria-hidden="true" />
              {UI_COPY.home.heroEyebrow[locale]}
            </span>
          </motion.div>

          {/* Main hero copy */}
          <div className="max-w-xl">
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
              className="mb-3 text-xs font-medium uppercase tracking-[0.16em] text-sand-beige sm:hidden"
            >
              {UI_COPY.home.heroEyebrow[locale]}
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="font-serif text-4xl font-medium leading-[1.08] tracking-tight text-warm-white sm:text-5xl lg:text-6xl"
            >
              {UI_COPY.home.heroHeadline[locale]}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
              className="mt-4 max-w-md text-base leading-relaxed text-warm-white/90 sm:text-lg"
            >
              {UI_COPY.home.heroSubtext[locale]}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center"
            >
              <Link
                href="/menu"
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-warm-white px-6 py-3.5 text-sm font-semibold text-charcoal transition-all duration-200 hover:bg-sand-beige"
              >
                <span>{UI_COPY.home.exploreMenu[locale]}</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-warm-white/55 bg-charcoal/20 px-6 py-3.5 text-sm font-semibold text-warm-white backdrop-blur-sm transition-all duration-200 hover:bg-warm-white/15"
              >
                <MapPin className="h-4 w-4" aria-hidden="true" />
                <span>{UI_COPY.home.findLocation[locale]}</span>
              </Link>
            </motion.div>
          </div>

          {/* Bottom quick info bar */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-warm-white/25 pt-5 text-xs font-medium text-warm-white/90 sm:mt-10 sm:text-sm"
          >
            <div className="inline-flex items-center gap-2">
              <Clock className="h-4 w-4 text-sand-beige" aria-hidden="true" />
              <span>
                {UI_COPY.home.heroHoursLabel[locale]} · {SITE_CONFIG.hours.time}
              </span>
            </div>
            <div className="inline-flex items-center gap-2">
              <MapPin className="h-4 w-4 text-sand-beige" aria-hidden="true" />
              <span>{UI_COPY.home.heroAddressLabel[locale]}</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
