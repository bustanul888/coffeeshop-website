import type { Locale } from "./site";

export type MenuCategory = "coffee" | "non-coffee" | "food";

export interface MenuItem {
  id: string;
  name: string;
  category: MenuCategory;
  priceIdr: number;
  priceLabel: string;
  image: string;
  imageAlt: Record<Locale, string>;
  description: Record<Locale, string>;
  bestSeller?: boolean;
  featured?: boolean;
}

export function formatIdr(amount: number): string {
  return `Rp ${amount.toLocaleString("id-ID")}`;
}

export const MENU_ITEMS: MenuItem[] = [
  // Featured 4 first (exact names requested for homepage: Iced Latte, Matcha Latte, Americano, Croissant)
  {
    id: "iced-latte",
    name: "Iced Latte",
    category: "coffee",
    priceIdr: 35000,
    priceLabel: "Rp 35.000",
    image: "/images/iced-latte.jpg",
    imageAlt: {
      en: "Iced latte swirled with cold milk in a clear ribbed glass on a wooden table",
      id: "Iced latte dengan pusaran susu dingin dalam gelas bening di atas meja kayu",
    },
    description: {
      en: "Double-shot espresso poured slowly over chilled fresh milk and clear ice.",
      id: "Double shot espresso yang dituang perlahan di atas susu segar dingin dan es batu.",
    },
    bestSeller: true,
    featured: true,
  },
  {
    id: "matcha-latte",
    name: "Matcha Latte",
    category: "non-coffee",
    priceIdr: 38000,
    priceLabel: "Rp 38.000",
    image: "/images/matcha-latte.jpg",
    imageAlt: {
      en: "Layered iced matcha latte in a clear glass on a stone coaster",
      id: "Iced matcha latte berlapis dalam gelas bening di atas tatakan batu",
    },
    description: {
      en: "Whisked green tea layered smoothly over cold milk with subtle natural sweetness.",
      id: "Teh hijau matcha kocok lembut di atas susu dingin dengan rasa manis alami.",
    },
    bestSeller: true,
    featured: true,
  },
  {
    id: "americano",
    name: "Americano",
    category: "coffee",
    priceIdr: 28000,
    priceLabel: "Rp 28.000",
    image: "/images/iced-americano.jpg",
    imageAlt: {
      en: "Iced americano with dark espresso crema over clear ice cubes",
      id: "Iced americano dengan crema espresso di atas es batu bening",
    },
    description: {
      en: "Bright, clean espresso lengthened with chilled or hot water. Crisp and balanced.",
      id: "Espresso bersih dan seimbang dengan tambahan air dingin atau panas.",
    },
    featured: true,
  },
  {
    id: "croissant",
    name: "Croissant",
    category: "food",
    priceIdr: 32000,
    priceLabel: "Rp 32.000",
    image: "/images/croissant.jpg",
    imageAlt: {
      en: "Golden flaky butter croissant served beside a ceramic coffee cup",
      id: "Croissant mentega renyah keemasan disajikan di samping cangkir kopi keramik",
    },
    description: {
      en: "Flaky, golden baked butter croissant served warm throughout the morning.",
      id: "Croissant mentega renyah keemasan yang disajikan hangat setiap pagi.",
    },
    bestSeller: true,
    featured: true,
  },
  // Additional Coffee Items
  {
    id: "cappuccino",
    name: "Cappuccino",
    category: "coffee",
    priceIdr: 34000,
    priceLabel: "Rp 34.000",
    image: "/images/cappuccino.jpg",
    imageAlt: {
      en: "Hot cappuccino with leaf latte art in a white ceramic cup on oak table",
      id: "Cappuccino panas dengan latte art daun dalam cangkir keramik putih",
    },
    description: {
      en: "Rich espresso topped with velvety steamed milk and a thick, silky microfoam crown.",
      id: "Espresso kaya rasa berpadu dengan susu kukus lembut dan busa microfoam tebal.",
    },
    bestSeller: true,
  },
  {
    id: "cold-brew",
    name: "Creamy Cold Brew",
    category: "coffee",
    priceIdr: 36000,
    priceLabel: "Rp 36.000",
    image: "/images/cold-brew.jpg",
    imageAlt: {
      en: "Tall glass of cold brew coffee with milk swirling over ice",
      id: "Gelas tinggi cold brew dengan pusaran susu segar di atas es",
    },
    description: {
      en: "Slow-steeped chilled coffee finished with a light splash of fresh cream or milk.",
      id: "Kopi seduh dingin yang lembut dengan sentuhan susu atau krim segar.",
    },
  },
  {
    id: "long-black",
    name: "Hot Long Black",
    category: "coffee",
    priceIdr: 28000,
    priceLabel: "Rp 28.000",
    image: "/images/flat-white.jpg",
    imageAlt: {
      en: "Overhead shot of a hot long black coffee with golden crema",
      id: "Tampak atas kopi long black panas dengan crema keemasan",
    },
    description: {
      en: "Double espresso pulled over hot water to preserve aromatic crema and crisp body.",
      id: "Double espresso di atas air panas untuk menjaga aroma crema dan rasa yang mantap.",
    },
  },
  {
    id: "cinnamon-latte",
    name: "Spiced Cinnamon Latte",
    category: "coffee",
    priceIdr: 38000,
    priceLabel: "Rp 38.000",
    image: "/images/espresso-pour.jpg",
    imageAlt: {
      en: "Warm cinnamon-dusted cafe latte in a ceramic cup and saucer",
      id: "Cafe latte hangat dengan taburan kayu manis dalam cangkir keramik",
    },
    description: {
      en: "Smooth espresso and steamed milk finished with a gentle dusting of warm cinnamon.",
      id: "Espresso lembut dan susu hangat dengan taburan tipis kayu manis harum.",
    },
  },
  // Additional Non-Coffee Items
  {
    id: "chai-latte",
    name: "Spiced Chai Latte",
    category: "non-coffee",
    priceIdr: 36000,
    priceLabel: "Rp 36.000",
    image: "/images/chai-latte.jpg",
    imageAlt: {
      en: "Warm spiced chai latte dusted with cinnamon and topped with star anise",
      id: "Chai latte hangat berempah dengan kayu manis dan bunga lawang",
    },
    description: {
      en: "Aromatic black tea steeped with cinnamon and warm spices, steamed with creamy milk.",
      id: "Teh hitam aromatik dengan rempah kayu manis hangat yang dipadukan susu lembut.",
    },
  },
  {
    id: "signature-chocolate",
    name: "Signature Chocolate",
    category: "non-coffee",
    priceIdr: 36000,
    priceLabel: "Rp 36.000",
    image: "/images/iced-chocolate.jpg",
    imageAlt: {
      en: "Rich dark chocolate drink poured into a speckled ceramic mug",
      id: "Minuman cokelat pekat dituang ke dalam cangkir keramik",
    },
    description: {
      en: "Smooth cocoa melted into steamed milk for a comforting, not-too-sweet chocolate cup.",
      id: "Kakao halus yang dilebur bersama susu hangat — lembut dan tidak terlalu manis.",
    },
    bestSeller: true,
  },
  // Additional Food Items
  {
    id: "chocolate-croissant",
    name: "Pain au Chocolat",
    category: "food",
    priceIdr: 35000,
    priceLabel: "Rp 35.000",
    image: "/images/chocolate-croissant.jpg",
    imageAlt: {
      en: "Tray of freshly baked golden pain au chocolat pastries",
      id: "Nampan pain au chocolat keemasan yang baru dipanggang",
    },
    description: {
      en: "Crisp laminated pastry folded around two bars of rich dark baking chocolate.",
      id: "Pastry berlapis renyah berisi cokelat hitam pekat yang lumer saat hangat.",
    },
  },
  {
    id: "avocado-toast",
    name: "Avocado Sourdough Toast",
    category: "food",
    priceIdr: 55000,
    priceLabel: "Rp 55.000",
    image: "/images/avocado-toast.jpg",
    imageAlt: {
      en: "Toasted sourdough topped with sliced avocado and poached egg on ceramic plate",
      id: "Roti sourdough panggang dengan alpukat iris dan telur rebus di piring keramik",
    },
    description: {
      en: "Toasted sourdough layered with fresh sliced avocado, soft poached egg, and chili flakes.",
      id: "Sourdough panggang dengan irisan alpukat segar, poached egg lembut, dan taburan cabai.",
    },
    bestSeller: true,
  },
  {
    id: "banana-bread",
    name: "Toasted Banana Bread",
    category: "food",
    priceIdr: 34000,
    priceLabel: "Rp 34.000",
    image: "/images/banana-bread.jpg",
    imageAlt: {
      en: "Two thick slices of homemade banana bread on a minimalist plate",
      id: "Dua potong tebal roti pisang panggang di atas piring minimalis",
    },
    description: {
      en: "Moist, lightly toasted banana loaf dotted with dark chocolate and toasted nuts.",
      id: "Roti pisang lembut yang dipanggang ringan dengan potongan cokelat dan kacang.",
    },
  },
];

export const FEATURED_MENU_ITEMS = MENU_ITEMS.filter((item) => item.featured);
