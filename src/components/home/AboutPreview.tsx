"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { UI_COPY } from "@/data/site";
import { useLanguage } from "@/lib/language-context";

export function AboutPreview() {
  const { locale } = useLanguage();

  return (
    <section className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Editorial Photo Column */}
          <Reveal className="lg:col-span-5">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              <div
                className="absolute -bottom-4 -right-4 hidden h-full w-full rounded-[24px] border border-soft-gray bg-sand-beige/55 sm:block"
                aria-hidden="true"
              />
              <div className="relative aspect-[3/4] overflow-hidden rounded-[24px] border border-soft-gray bg-sand-beige">
                <Image
                  src="/images/about-corner.jpg"
                  alt="Cozy sunlit walnut wood coffee table beside an exposed concrete wall at Kuta Coffee"
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
              </div>
            </div>
          </Reveal>

          {/* Editorial Copy Column */}
          <Reveal delay={0.1} className="lg:col-span-7 lg:pl-6">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-walnut">
              {UI_COPY.home.aboutEyebrow[locale]}
            </p>
            <h2 className="mt-3 font-serif text-3xl font-medium leading-[1.15] tracking-tight text-charcoal sm:text-4xl lg:text-5xl">
              {UI_COPY.home.aboutHeadline[locale]}
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-charcoal sm:text-xl">
              {UI_COPY.home.aboutDescription[locale]}
            </p>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-charcoal-soft">
              {UI_COPY.home.aboutSecondary[locale]}
            </p>

            {/* Clean Divider Stats */}
            <div className="mt-10 grid grid-cols-1 gap-6 border-y border-soft-gray py-6 sm:grid-cols-3">
              {UI_COPY.home.highlights.map((item) => (
                <div key={item.label.en}>
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-walnut">
                    {item.label[locale]}
                  </p>
                  <p className="mt-1.5 text-sm font-medium text-charcoal">
                    {item.value[locale]}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-8">
              <Link
                href="/about"
                className="group inline-flex items-center gap-2 text-sm font-semibold text-charcoal transition-colors hover:text-walnut"
              >
                <span>{UI_COPY.home.aboutCta[locale]}</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
