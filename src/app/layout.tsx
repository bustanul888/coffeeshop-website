import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Playfair_Display } from "next/font/google";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CartDrawer } from "@/components/cart/CartDrawer";
import { LanguageProvider } from "@/lib/language-context";
import { CartProvider } from "@/lib/cart-context";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Kuta Coffee — Good Coffee. Good Vibes.",
    template: "%s | Kuta Coffee",
  },
  description:
    "A welcoming neighborhood coffee shop in Kuta, Lombok with a bright modern industrial interior, crafted espresso, matcha, pastries, and easy WhatsApp ordering.",
  keywords: [
    "Kuta Coffee",
    "Kuta Lombok coffee shop",
    "cafe Kuta Lombok",
    "specialty coffee Lombok",
    "remote work cafe Kuta",
  ],
  openGraph: {
    title: "Kuta Coffee — Good Coffee. Good Vibes.",
    description:
      "Your favorite neighborhood coffee shop in Kuta, Lombok. Explore our menu, space, and gallery.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${playfair.variable} scroll-smooth`}
    >
      <body className="flex min-h-screen flex-col bg-warm-white font-sans text-charcoal antialiased">
        <LanguageProvider>
          <CartProvider>
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
            <CartDrawer />
          </CartProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
