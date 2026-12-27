import type { Metadata } from "next";
import { MenuClient } from "@/components/menu/MenuClient";

export const metadata: Metadata = {
  title: "Digital Menu",
  description:
    "Explore Kuta Coffee's demo menu featuring coffee, matcha, non-coffee drinks, and fresh pastries with direct WhatsApp ordering.",
};

export default function MenuPage() {
  return <MenuClient />;
}
