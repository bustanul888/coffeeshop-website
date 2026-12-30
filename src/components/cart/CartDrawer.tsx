"use client";

import { useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from "lucide-react";
import { formatIdr } from "@/data/menu";
import { UI_COPY } from "@/data/site";
import { useCart } from "@/lib/cart-context";
import { useLanguage } from "@/lib/language-context";
import { buildWhatsAppUrl, getCartOrderMessage } from "@/lib/whatsapp";

export function CartDrawer() {
  const { locale } = useLanguage();
  const {
    entries,
    totalItems,
    totalPrice,
    isOpen,
    customerName,
    note,
    openCart,
    closeCart,
    updateQuantity,
    removeItem,
    clearCart,
    setCustomerName,
    setNote,
  } = useCart();

  useEffect(() => {
    if (!isOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeCart();
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, closeCart]);

  const itemCountLabel =
    totalItems === 1 ? UI_COPY.cart.itemSingular[locale] : UI_COPY.cart.itemsCount[locale];

  const whatsappUrl = buildWhatsAppUrl(
    getCartOrderMessage(entries, totalPrice, locale, { customerName, note })
  );

  return (
    <>
      {/* Subtle floating bottom pill when cart has items */}
      <AnimatePresence>
        {totalItems > 0 && !isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.96 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="fixed bottom-5 left-1/2 z-40 w-[calc(100%-2rem)] max-w-md -translate-x-1/2"
          >
            <button
              type="button"
              onClick={openCart}
              className="flex w-full items-center justify-between gap-4 rounded-full bg-charcoal px-5 py-3.5 text-warm-white shadow-[0_14px_34px_rgba(41,41,41,0.22)] transition-transform duration-200 hover:scale-[1.01] hover:bg-walnut-dark cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-walnut focus-visible:ring-offset-2 focus-visible:ring-offset-warm-white"
              aria-label={UI_COPY.cart.openLabel[locale]}
            >
              <div className="flex items-center gap-3">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-walnut text-xs font-bold text-warm-white">
                  {totalItems}
                </span>
                <div className="text-left leading-tight">
                  <span className="block text-sm font-semibold">
                    {UI_COPY.cart.viewCart[locale]}
                  </span>
                  <span className="block text-xs text-sand-beige">
                    {totalItems} {itemCountLabel}
                  </span>
                </div>
              </div>
              <span className="text-sm font-semibold tracking-tight text-warm-white">
                {formatIdr(totalPrice)}
              </span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Slide-over Cart Drawer */}
      <AnimatePresence>
        {isOpen && (
          <div
            className="fixed inset-0 z-50 flex justify-end"
            role="dialog"
            aria-modal="true"
            aria-label={UI_COPY.cart.title[locale]}
          >
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22 }}
              className="fixed inset-0 bg-charcoal/45 backdrop-blur-[2px]"
              onClick={closeCart}
              aria-hidden="true"
            />

            {/* Panel */}
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 360, damping: 34 }}
              className="relative z-10 flex h-full w-full max-w-md flex-col border-l border-soft-gray bg-warm-white shadow-2xl"
            >
              {/* Header */}
              <div className="flex items-center justify-between border-b border-soft-gray px-5 py-4 sm:px-6">
                <div className="flex items-center gap-2.5">
                  <ShoppingBag className="h-5 w-5 text-walnut" aria-hidden="true" />
                  <h2 className="font-serif text-xl font-semibold text-charcoal">
                    {UI_COPY.cart.title[locale]}
                  </h2>
                  {totalItems > 0 && (
                    <span className="rounded-full bg-sand-beige px-2.5 py-0.5 text-xs font-semibold text-charcoal">
                      {totalItems}
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-2">
                  {entries.length > 0 && (
                    <button
                      type="button"
                      onClick={clearCart}
                      className="rounded-full px-3 py-1.5 text-xs font-medium text-charcoal-soft transition-colors hover:bg-sand-beige/60 hover:text-charcoal cursor-pointer"
                    >
                      {UI_COPY.cart.clearCart[locale]}
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={closeCart}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-soft-gray bg-cream-card text-charcoal transition-colors hover:bg-sand-beige/60 cursor-pointer"
                    aria-label={UI_COPY.cart.closeLabel[locale]}
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>

              {/* Body */}
              {entries.length === 0 ? (
                <div className="flex flex-1 flex-col items-center justify-center px-6 py-12 text-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-sand-beige/60 text-walnut">
                    <ShoppingBag className="h-7 w-7" aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 font-serif text-2xl font-medium text-charcoal">
                    {UI_COPY.cart.emptyTitle[locale]}
                  </h3>
                  <p className="mt-2.5 max-w-xs text-sm leading-relaxed text-charcoal-soft">
                    {UI_COPY.cart.emptyDesc[locale]}
                  </p>
                  <Link
                    href="/menu"
                    onClick={closeCart}
                    className="mt-7 inline-flex items-center justify-center rounded-full bg-charcoal px-6 py-3 text-sm font-semibold text-warm-white transition-colors hover:bg-walnut"
                  >
                    {UI_COPY.cart.browseMenu[locale]}
                  </Link>
                </div>
              ) : (
                <>
                  <div className="flex-1 overflow-y-auto px-5 py-5 sm:px-6">
                    <ul className="space-y-4">
                      {entries.map(({ item, quantity }) => (
                        <li
                          key={item.id}
                          className="flex gap-3.5 rounded-2xl border border-soft-gray bg-cream-card p-3"
                        >
                          <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-sand-beige/40">
                            <Image
                              src={item.image}
                              alt={item.imageAlt[locale]}
                              fill
                              sizes="80px"
                              className="object-cover"
                            />
                          </div>

                          <div className="flex min-w-0 flex-1 flex-col justify-between">
                            <div className="flex items-start justify-between gap-2">
                              <div className="min-w-0">
                                <h3 className="truncate font-serif text-base font-medium text-charcoal">
                                  {item.name}
                                </h3>
                                <p className="mt-0.5 text-xs font-medium text-walnut">
                                  {item.priceLabel}
                                </p>
                              </div>
                              <button
                                type="button"
                                onClick={() => removeItem(item.id)}
                                className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-charcoal-soft/70 transition-colors hover:bg-sand-beige/60 hover:text-charcoal cursor-pointer"
                                aria-label={`${UI_COPY.cart.removeItem[locale]}: ${item.name}`}
                              >
                                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                              </button>
                            </div>

                            <div className="mt-2.5 flex items-center justify-between">
                              <div className="inline-flex items-center rounded-full border border-soft-gray bg-warm-white p-0.5">
                                <button
                                  type="button"
                                  onClick={() => updateQuantity(item.id, quantity - 1)}
                                  className="inline-flex h-7 w-7 items-center justify-center rounded-full text-charcoal transition-colors hover:bg-sand-beige/70 cursor-pointer"
                                  aria-label={`${UI_COPY.cart.decreaseQty[locale]}: ${item.name}`}
                                >
                                  <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                                </button>
                                <span className="min-w-[26px] text-center text-xs font-semibold text-charcoal">
                                  {quantity}
                                </span>
                                <button
                                  type="button"
                                  onClick={() => updateQuantity(item.id, quantity + 1)}
                                  className="inline-flex h-7 w-7 items-center justify-center rounded-full text-charcoal transition-colors hover:bg-sand-beige/70 cursor-pointer"
                                  aria-label={`${UI_COPY.cart.increaseQty[locale]}: ${item.name}`}
                                >
                                  <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                                </button>
                              </div>

                              <span className="text-sm font-semibold text-charcoal">
                                {formatIdr(item.priceIdr * quantity)}
                              </span>
                            </div>
                          </div>
                        </li>
                      ))}
                    </ul>

                    {/* Optional Customer Name & Notes */}
                    <div className="mt-6 space-y-3.5 border-t border-soft-gray pt-5">
                      <div>
                        <label
                          htmlFor="cart-customer-name"
                          className="block text-xs font-semibold text-charcoal"
                        >
                          {UI_COPY.cart.nameLabel[locale]}
                        </label>
                        <input
                          id="cart-customer-name"
                          type="text"
                          value={customerName}
                          onChange={(e) => setCustomerName(e.target.value)}
                          placeholder={UI_COPY.cart.namePlaceholder[locale]}
                          className="mt-1.5 w-full rounded-xl border border-soft-gray bg-cream-card px-3.5 py-2.5 text-sm text-charcoal placeholder:text-charcoal-soft/55 focus:border-walnut focus:outline-none focus:ring-2 focus:ring-walnut/20"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="cart-order-note"
                          className="block text-xs font-semibold text-charcoal"
                        >
                          {UI_COPY.cart.noteLabel[locale]}
                        </label>
                        <textarea
                          id="cart-order-note"
                          rows={2}
                          value={note}
                          onChange={(e) => setNote(e.target.value)}
                          placeholder={UI_COPY.cart.notePlaceholder[locale]}
                          className="mt-1.5 w-full resize-none rounded-xl border border-soft-gray bg-cream-card px-3.5 py-2.5 text-sm text-charcoal placeholder:text-charcoal-soft/55 focus:border-walnut focus:outline-none focus:ring-2 focus:ring-walnut/20"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Sticky Footer */}
                  <div className="border-t border-soft-gray bg-cream-card px-5 py-5 sm:px-6">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-charcoal-soft">
                        {UI_COPY.cart.totalLabel[locale]} ({totalItems} {itemCountLabel})
                      </span>
                      <span className="font-serif text-xl font-semibold text-charcoal">
                        {formatIdr(totalPrice)}
                      </span>
                    </div>

                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-olive px-5 py-3.5 text-sm font-semibold text-warm-white transition-colors hover:bg-charcoal focus:outline-none focus-visible:ring-2 focus-visible:ring-walnut focus-visible:ring-offset-2 focus-visible:ring-offset-cream-card"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      <span>{UI_COPY.cart.checkoutWhatsapp[locale]}</span>
                    </a>

                    <p className="mt-2.5 text-center text-[11px] text-charcoal-soft">
                      {UI_COPY.cart.whatsappHint[locale]}
                    </p>
                  </div>
                </>
              )}
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
