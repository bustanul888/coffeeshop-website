"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Info, MessageCircle, Minus, Plus } from "lucide-react";
import { MENU_ITEMS, type MenuCategory } from "@/data/menu";
import { UI_COPY } from "@/data/site";
import { useCart } from "@/lib/cart-context";
import { useLanguage } from "@/lib/language-context";
import { buildWhatsAppUrl, getGeneralOrderMessage } from "@/lib/whatsapp";

type FilterValue = "all" | MenuCategory;

export function MenuClient() {
  const { locale } = useLanguage();
  const { addItem, updateQuantity, getItemQuantity } = useCart();
  const [activeCategory, setActiveCategory] = useState<FilterValue>("all");

  const filterTabs: { id: FilterValue; label: string }[] = [
    { id: "all", label: UI_COPY.menuPage.categories.all[locale] },
    { id: "coffee", label: UI_COPY.menuPage.categories.coffee[locale] },
    { id: "non-coffee", label: UI_COPY.menuPage.categories.nonCoffee[locale] },
    { id: "food", label: UI_COPY.menuPage.categories.food[locale] },
  ];

  const filteredItems = useMemo(() => {
    if (activeCategory === "all") return MENU_ITEMS;
    return MENU_ITEMS.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  const generalWhatsappUrl = buildWhatsAppUrl(getGeneralOrderMessage(locale));

  return (
    <div className="bg-warm-white">
      {/* Hero Banner */}
      <section className="px-4 pb-6 pt-4 sm:px-6 lg:px-8">
        <div className="relative mx-auto min-h-[280px] max-w-7xl overflow-hidden rounded-[26px] border border-soft-gray sm:min-h-[340px]">
          <Image
            src="/images/espresso-bar.jpg"
            alt="Espresso extraction at Kuta Coffee bar"
            fill
            priority
            sizes="(max-width: 1280px) 100vw, 1280px"
            className="object-cover object-center"
          />
          <div
            className="absolute inset-0 bg-gradient-to-r from-charcoal/80 via-charcoal/55 to-charcoal/25"
            aria-hidden="true"
          />
          <div className="relative z-10 flex min-h-[280px] flex-col justify-end p-6 sm:min-h-[340px] sm:p-10 lg:p-14">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-sand-beige">
              {UI_COPY.menuPage.eyebrow[locale]}
            </p>
            <h1 className="mt-2 font-serif text-3xl font-medium tracking-tight text-warm-white sm:text-4xl lg:text-5xl">
              {UI_COPY.menuPage.headline[locale]}
            </h1>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-warm-white/90 sm:text-base">
              {UI_COPY.menuPage.subtext[locale]}
            </p>
          </div>
        </div>
      </section>

      {/* Menu Content */}
      <section className="mx-auto max-w-7xl px-5 py-10 sm:px-8 sm:py-14 lg:px-10 lg:pb-24">
        {/* Demo Notice */}
        <div className="flex items-start gap-3 rounded-2xl border border-soft-gray bg-sand-beige/40 px-4 py-3.5 text-xs leading-relaxed text-charcoal-soft sm:items-center sm:px-5 sm:text-sm">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-walnut sm:mt-0" aria-hidden="true" />
          <p>{UI_COPY.menuPage.demoBanner[locale]}</p>
        </div>

        {/* Filter Bar */}
        <div className="mt-8 flex flex-col items-start justify-between gap-4 border-b border-soft-gray pb-6 sm:flex-row sm:items-center">
          <div
            className="flex flex-wrap items-center gap-2"
            role="tablist"
            aria-label="Menu categories"
          >
            {filterTabs.map((tab) => {
              const isActive = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(tab.id)}
                  className={`relative rounded-full px-5 py-2.5 text-sm font-medium transition-colors cursor-pointer ${
                    isActive
                      ? "text-warm-white"
                      : "border border-soft-gray bg-cream-card text-charcoal-soft hover:border-walnut/40 hover:text-charcoal"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="menu-filter-pill"
                      className="absolute inset-0 rounded-full bg-charcoal"
                      transition={{ type: "spring", stiffness: 420, damping: 32 }}
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>

          <p className="text-sm text-charcoal-soft">
            {UI_COPY.menuPage.showingItems[locale]}{" "}
            <span className="font-semibold text-charcoal">{filteredItems.length}</span>{" "}
            {UI_COPY.menuPage.itemsLabel[locale]}
          </p>
        </div>

        {/* Product Grid */}
        <motion.div
          layout
          className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.article
                layout
                key={item.id}
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                className="group flex h-full flex-col overflow-hidden rounded-[22px] border border-soft-gray bg-cream-card transition-shadow duration-300 hover:shadow-[0_12px_30px_rgba(41,41,41,0.06)]"
              >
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
                    <h2 className="font-serif text-xl font-medium leading-snug text-charcoal">
                      {item.name}
                    </h2>
                    <span className="shrink-0 pt-0.5 text-sm font-semibold text-walnut">
                      {item.priceLabel}
                    </span>
                  </div>
                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-charcoal-soft">
                    {item.description[locale]}
                  </p>

                  <div className="mt-5 flex items-center justify-between border-t border-soft-gray/70 pt-3.5">
                    <span className="text-xs font-medium text-charcoal-soft/80">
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
                          className="inline-flex items-center gap-1 rounded-full bg-olive-soft px-3.5 py-1.5 text-xs font-semibold text-olive transition-colors hover:bg-olive hover:text-warm-white cursor-pointer"
                        >
                          <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{UI_COPY.cart.addToCart[locale]}</span>
                        </button>
                      );
                    })()}
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Bottom Customization Callout */}
        <div className="mt-16 flex flex-col items-start justify-between gap-5 rounded-[24px] border border-soft-gray bg-sand-beige/45 p-6 sm:flex-row sm:items-center sm:p-8">
          <p className="max-w-xl text-sm leading-relaxed text-charcoal sm:text-base">
            {UI_COPY.menuPage.bottomNote[locale]}
          </p>
          <a
            href={generalWhatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-olive px-6 py-3 text-sm font-semibold text-warm-white transition-colors hover:bg-charcoal"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>{UI_COPY.nav.orderWhatsapp[locale]}</span>
          </a>
        </div>
      </section>
    </div>
  );
}
