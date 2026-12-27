"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { GALLERY_ITEMS, type GalleryCategory } from "@/data/gallery";
import { UI_COPY } from "@/data/site";
import { useLanguage } from "@/lib/language-context";

type GalleryFilter = "all" | GalleryCategory;

export function GalleryClient() {
  const { locale } = useLanguage();
  const [activeFilter, setActiveFilter] = useState<GalleryFilter>("all");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filters: { id: GalleryFilter; label: string }[] = [
    { id: "all", label: UI_COPY.galleryPage.filters.all[locale] },
    { id: "interior", label: UI_COPY.galleryPage.filters.interior[locale] },
    { id: "coffee", label: UI_COPY.galleryPage.filters.coffee[locale] },
    { id: "food", label: UI_COPY.galleryPage.filters.food[locale] },
    { id: "people", label: UI_COPY.galleryPage.filters.people[locale] },
  ];

  const items = useMemo(() => {
    if (activeFilter === "all") return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter((item) => item.category === activeFilter);
  }, [activeFilter]);

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);

  const showNext = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev + 1) % items.length
    );
  }, [items.length]);

  const showPrev = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev - 1 + items.length) % items.length
    );
  }, [items.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    document.body.style.overflow = "hidden";

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowRight") showNext();
      if (e.key === "ArrowLeft") showPrev();
    };
    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKey);
    };
  }, [lightboxIndex, closeLightbox, showNext, showPrev]);

  const currentItem = lightboxIndex !== null ? items[lightboxIndex] : null;

  return (
    <div className="bg-warm-white">
      {/* Page Header */}
      <section className="mx-auto max-w-7xl px-5 pb-8 pt-12 sm:px-8 sm:pt-16 lg:px-10">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-walnut">
          {UI_COPY.galleryPage.eyebrow[locale]}
        </p>
        <h1 className="mt-3 font-serif text-4xl font-medium tracking-tight text-charcoal sm:text-5xl">
          {UI_COPY.galleryPage.headline[locale]}
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-charcoal-soft sm:text-lg">
          {UI_COPY.galleryPage.subtext[locale]}
        </p>

        {/* Filter Chips */}
        <div
          className="mt-8 flex flex-wrap items-center gap-2 border-b border-soft-gray pb-6"
          role="tablist"
          aria-label="Gallery filters"
        >
          {filters.map((filter) => {
            const isActive = activeFilter === filter.id;
            return (
              <button
                key={filter.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => {
                  setActiveFilter(filter.id);
                  setLightboxIndex(null);
                }}
                className={`relative rounded-full px-4 py-2 text-sm font-medium transition-colors cursor-pointer ${
                  isActive
                    ? "text-warm-white"
                    : "border border-soft-gray bg-cream-card text-charcoal-soft hover:border-walnut/40 hover:text-charcoal"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="gallery-filter-pill"
                    className="absolute inset-0 rounded-full bg-charcoal"
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                  />
                )}
                <span className="relative z-10">{filter.label}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Responsive Masonry Columns */}
      <section className="mx-auto max-w-7xl px-5 pb-24 sm:px-8 lg:px-10">
        <div className="columns-1 gap-5 space-y-5 sm:columns-2 lg:columns-3">
          {items.map((item, idx) => (
            <motion.button
              key={item.id}
              type="button"
              layout
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              onClick={() => setLightboxIndex(idx)}
              className="group relative block w-full break-inside-avoid overflow-hidden rounded-[22px] border border-soft-gray bg-sand-beige/40 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-walnut cursor-pointer"
              aria-label={`View ${item.title[locale]}`}
            >
              <div className={`relative w-full ${item.aspectClass}`}>
                <Image
                  src={item.src}
                  alt={item.title[locale]}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-charcoal/70 via-charcoal/10 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  aria-hidden="true"
                />
                <div className="absolute right-3.5 top-3.5 flex h-9 w-9 items-center justify-center rounded-full bg-warm-white/90 text-charcoal opacity-0 backdrop-blur-sm transition-all duration-300 group-hover:opacity-100">
                  <Expand className="h-4 w-4" aria-hidden="true" />
                </div>
                <div className="absolute bottom-0 left-0 right-0 translate-y-2 p-5 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                  <p className="font-serif text-lg font-medium text-warm-white">
                    {item.title[locale]}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-warm-white/85">
                    {item.caption[locale]}
                  </p>
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </section>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {currentItem && lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={closeLightbox}
            className="fixed inset-0 z-50 flex items-center justify-center bg-charcoal/90 p-4 backdrop-blur-md sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label={currentItem.title[locale]}
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={closeLightbox}
              className="absolute right-4 top-4 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full border border-warm-white/25 bg-charcoal/60 text-warm-white transition-colors hover:bg-warm-white hover:text-charcoal cursor-pointer sm:right-6 sm:top-6"
              aria-label="Close lightbox"
            >
              <X className="h-5 w-5" />
            </button>

            {/* Previous */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                showPrev();
              }}
              className="absolute left-3 top-1/2 z-10 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-warm-white/25 bg-charcoal/60 text-warm-white transition-colors hover:bg-warm-white hover:text-charcoal cursor-pointer sm:left-6"
              aria-label="Previous image"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            {/* Next */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                showNext();
              }}
              className="absolute right-3 top-1/2 z-10 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-warm-white/25 bg-charcoal/60 text-warm-white transition-colors hover:bg-warm-white hover:text-charcoal cursor-pointer sm:right-6"
              aria-label="Next image"
            >
              <ChevronRight className="h-5 w-5" />
            </button>

            <motion.div
              key={currentItem.id}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-[24px] border border-warm-white/15 bg-warm-white shadow-2xl"
            >
              <div className="relative h-[55vh] w-full bg-sand-beige/30 sm:h-[65vh]">
                <Image
                  src={currentItem.src}
                  alt={currentItem.title[locale]}
                  fill
                  sizes="(max-width: 1024px) 100vw, 896px"
                  className="object-contain bg-charcoal/5"
                />
              </div>
              <div className="flex flex-col items-start justify-between gap-2 px-6 py-4 sm:flex-row sm:items-center">
                <div>
                  <h2 className="font-serif text-xl font-medium text-charcoal">
                    {currentItem.title[locale]}
                  </h2>
                  <p className="mt-0.5 text-sm text-charcoal-soft">
                    {currentItem.caption[locale]}
                  </p>
                </div>
                <div className="shrink-0 text-right">
                  <span className="inline-block rounded-full bg-sand-beige px-3 py-1 text-xs font-semibold text-charcoal">
                    {lightboxIndex + 1} / {items.length}
                  </span>
                  <p className="mt-1 hidden text-[11px] text-charcoal-soft sm:block">
                    {UI_COPY.galleryPage.closeHint[locale]}
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
