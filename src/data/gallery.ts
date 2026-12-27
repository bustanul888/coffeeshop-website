import type { Locale } from "./site";

export type GalleryCategory = "interior" | "coffee" | "food" | "people";

export interface GalleryItem {
  id: string;
  src: string;
  category: GalleryCategory;
  title: Record<Locale, string>;
  caption: Record<Locale, string>;
  aspectClass: string;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "g-hero-interior",
    src: "/images/hero-interior.jpg",
    category: "interior",
    title: { en: "Main Coffee Hall", id: "Ruang Utama" },
    caption: {
      en: "Exposed concrete, black steel windows, and warm oak tables bathed in morning light.",
      id: "Beton ekspos, jendela baja hitam, dan meja kayu oak yang disinari cahaya pagi.",
    },
    aspectClass: "aspect-[16/10]",
  },
  {
    id: "g-barista-pour",
    src: "/images/barista-pour.jpg",
    category: "people",
    title: { en: "Morning Latte Pour", id: "Seduhan Latte Pagi" },
    caption: {
      en: "Textured microfoam poured carefully at our walnut espresso bar.",
      id: "Microfoam lembut dituang perlahan di bar espresso kayu walnut kami.",
    },
    aspectClass: "aspect-[4/3]",
  },
  {
    id: "g-about-corner",
    src: "/images/about-corner.jpg",
    category: "interior",
    title: { en: "Sunlit Two-Top Corner", id: "Sudut Meja Sinar Pagi" },
    caption: {
      en: "A quiet corner made for slow mornings and unhurried conversation.",
      id: "Sudut tenang untuk pagi santai dan obrolan tanpa terburu-buru.",
    },
    aspectClass: "aspect-[3/4]",
  },
  {
    id: "g-iced-latte",
    src: "/images/iced-latte.jpg",
    category: "coffee",
    title: { en: "Signature Iced Latte", id: "Iced Latte Andalan" },
    caption: {
      en: "Chilled espresso marbling into fresh milk in a ribbed glass.",
      id: "Espresso dingin berpadu perlahan dengan susu segar dalam gelas bertekstur.",
    },
    aspectClass: "aspect-square",
  },
  {
    id: "g-workspace",
    src: "/images/seating-workspace.jpg",
    category: "interior",
    title: { en: "Communal Work Table", id: "Meja Kerja Komunal" },
    caption: {
      en: "Spacious natural oak seating designed for digital nomads and group catch-ups.",
      id: "Meja kayu oak luas yang nyaman untuk pekerja jarak jauh maupun berkumpul.",
    },
    aspectClass: "aspect-[4/3]",
  },
  {
    id: "g-matcha",
    src: "/images/matcha-latte.jpg",
    category: "coffee",
    title: { en: "Layered Matcha Latte", id: "Matcha Latte Berlapis" },
    caption: {
      en: "Smooth green tea served over cold milk on a natural travertine coaster.",
      id: "Teh hijau matcha lembut di atas susu dingin dengan tatakan batu alam.",
    },
    aspectClass: "aspect-square",
  },
  {
    id: "g-espresso-bar",
    src: "/images/espresso-bar.jpg",
    category: "people",
    title: { en: "Espresso Extraction", id: "Ekstraksi Espresso" },
    caption: {
      en: "Fresh double shots pulled steadily throughout the day.",
      id: "Double shot espresso segar yang diseduh konsisten sepanjang hari.",
    },
    aspectClass: "aspect-[4/3]",
  },
  {
    id: "g-avocado-toast",
    src: "/images/avocado-toast.jpg",
    category: "food",
    title: { en: "Avocado Sourdough Toast", id: "Avocado Sourdough Toast" },
    caption: {
      en: "Crisp toasted sourdough topped with fresh avocado and a soft poached egg.",
      id: "Roti sourdough panggang dengan alpukat segar dan poached egg lembut.",
    },
    aspectClass: "aspect-[4/5]",
  },
  {
    id: "g-chocolate-croissant",
    src: "/images/chocolate-croissant.jpg",
    category: "food",
    title: { en: "Morning Pastry Tray", id: "Nampan Pastry Pagi" },
    caption: {
      en: "Freshly baked pain au chocolat ready to pair with your morning cup.",
      id: "Pain au chocolat hangat yang pas menemani kopi pagi Anda.",
    },
    aspectClass: "aspect-[4/3]",
  },
  {
    id: "g-community",
    src: "/images/cafe-community.jpg",
    category: "people",
    title: { en: "Good Company", id: "Kebersamaan" },
    caption: {
      en: "Locals, friends, and travelers gathering around coffee and conversation.",
      id: "Warga lokal, sahabat, dan wisatawan berkumpul menikmati kopi dan cerita.",
    },
    aspectClass: "aspect-[4/3]",
  },
  {
    id: "g-coffee-cheers",
    src: "/images/pastries-spread.jpg",
    category: "coffee",
    title: { en: "Shared Ritual", id: "Ritual Bersama" },
    caption: {
      en: "Hot lattes and iced brews around a warm wooden table.",
      id: "Latte hangat dan kopi dingin di meja kayu yang akrab.",
    },
    aspectClass: "aspect-[4/3]",
  },
  {
    id: "g-croissant",
    src: "/images/croissant.jpg",
    category: "food",
    title: { en: "Butter Croissant & Coffee", id: "Croissant Mentega & Kopi" },
    caption: {
      en: "Flaky laminated pastry paired with a silky hot latte.",
      id: "Croissant berlapis renyah dipadukan dengan latte panas yang lembut.",
    },
    aspectClass: "aspect-[4/3]",
  },
  {
    id: "g-chai",
    src: "/images/chai-latte.jpg",
    category: "coffee",
    title: { en: "Spiced Chai Latte", id: "Chai Latte Berempah" },
    caption: {
      en: "Steamed milk tea dusted with warm cinnamon and whole star anise.",
      id: "Teh susu berempah dengan taburan kayu manis dan bunga lawang.",
    },
    aspectClass: "aspect-[4/3]",
  },
  {
    id: "g-banana-bread",
    src: "/images/banana-bread.jpg",
    category: "food",
    title: { en: "Toasted Banana Bread", id: "Roti Pisang Panggang" },
    caption: {
      en: "Thick-cut house loaf ideal for an afternoon break.",
      id: "Potongan tebal roti pisang untuk teman istirahat sore hari.",
    },
    aspectClass: "aspect-[4/5]",
  },
];
