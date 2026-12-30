"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Minus, Plus } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { FEATURED_MENU_ITEMS } from "@/data/menu";
import { UI_COPY } from "@/data/site";
import { useCart } from "@/lib/cart-context";
import { useLanguage } from "@/lib/language-context";

export function FeaturedMenu() {
  const { locale } = useLanguage();
  const { addItem, updateQuantity, getItemQuantity } = useCart();

  return (
    <section className="border-y border-soft-gray/70 bg-sand-beige/35 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <Reveal className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-walnut">
              {UI_COPY.home.featuredEyebrow[locale]}
            </p>
            <h2 className="mt-3 font-serif text-3xl font-medium leading-[1.15] tracking-tight text-charcoal sm:text-4xl lg:text-5xl">
              {UI_COPY.home.featuredHeadline[locale]}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-charcoal-soft">
              {UI_COPY.home.featuredSubtext[locale]}
            </p>
          </div>
          <Link
            href="/menu"
            className="group hidden items-center gap-2 rounded-full border border-charcoal/20 bg-cream-card px-5 py-2.5 text-sm font-semibold text-charcoal transition-all duration-200 hover:border-charcoal hover:bg-charcoal hover:text-warm-white sm:inline-flex"
          >
            <span>{UI_COPY.home.viewFullMenu[locale]}</span>
            <ArrowRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
        </Reveal>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURED_MENU_ITEMS.map((item, idx) => (
            <Reveal key={item.id} delay={idx * 0.06}>
              <article className="group flex h-full flex-col overflow-hidden rounded-[22px] border border-soft-gray bg-cream-card transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_32px_rgba(41,41,41,0.06)]">
                <div className="relative aspect-square overflow-hidden bg-sand-beige/40">
                  <Image
                    src={item.image}
                    alt={item.imageAlt[locale]}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                  {item.bestSeller && (
                    <span className="absolute left-3.5 top-3.5 rounded-full bg-olive/95 px-3 py-1 text-[11px] font-semibold tracking-wide text-warm-white backdrop-blur-sm">
                      {UI_COPY.menuPage.bestSeller[locale]}
                    </span>
                  )}
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-serif text-xl font-medium text-charcoal">
                      {item.name}
                    </h3>
                    <span className="shrink-0 pt-0.5 text-sm font-semibold text-walnut">
                      {item.priceLabel}
                    </span>
                  </div>
                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-charcoal-soft">
                    {item.description[locale]}
                  </p>
                  <div className="mt-5 flex items-center justify-between border-t border-soft-gray/70 pt-3.5">
                    <span className="text-xs font-medium capitalize text-charcoal-soft/80">
                      {item.category === "non-coffee"
                        ? UI_COPY.menuPage.categories.nonCoffee[locale]
                        : item.category === "coffee"
                        ? UI_COPY.menuPage.categories.coffee[locale]
                        : UI_COPY.menuPage.categories.food[locale]}
                    </span>
                    {(() => {
                      const qty = getItemQuantity(item.id);
                      if (qty > 0) {
                        return (
                          <div className="inline-flex items-center rounded-full border border-olive/30 bg-olive-soft p-0.5">
                            <button
                              type="button"
                              onClick={() => updateQuantity(item.id, qty - 1)}
                              className="inline-flex h-6 w-6 items-center justify-center rounded-full text-olive transition-colors hover:bg-olive hover:text-warm-white cursor-pointer"
                              aria-label={`${UI_COPY.cart.decreaseQty[locale]}: ${item.name}`}
                            >
                              <Minus className="h-3 w-3" aria-hidden="true" />
                            </button>
                            <span className="min-w-[22px] text-center text-xs font-semibold text-charcoal">
                              {qty}
                            </span>
                            <button
                              type="button"
                              onClick={() => updateQuantity(item.id, qty + 1)}
                              className="inline-flex h-6 w-6 items-center justify-center rounded-full text-olive transition-colors hover:bg-olive hover:text-warm-white cursor-pointer"
                              aria-label={`${UI_COPY.cart.increaseQty[locale]}: ${item.name}`}
                            >
                              <Plus className="h-3 w-3" aria-hidden="true" />
                            </button>
                          </div>
                        );
                      }
                      return (
                        <button
                          type="button"
                          onClick={() => addItem(item.id)}
                          className="inline-flex items-center gap-1 rounded-full bg-olive-soft px-3 py-1.5 text-xs font-semibold text-olive transition-colors hover:bg-olive hover:text-warm-white cursor-pointer"
                        >
                          <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{UI_COPY.cart.addToCart[locale]}</span>
                        </button>
                      );
                    })()}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <div className="mt-10 text-center sm:hidden">
          <Link
            href="/menu"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-charcoal px-6 py-3.5 text-sm font-semibold text-warm-white transition-colors hover:bg-walnut"
          >
            <span>{UI_COPY.home.viewFullMenu[locale]}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
