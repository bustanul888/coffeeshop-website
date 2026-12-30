import { formatIdr, type MenuItem } from "@/data/menu";
import { SITE_CONFIG } from "@/data/site";

export const WHATSAPP_NUMBER = SITE_CONFIG.whatsappDisplay.replace(/[^\d]/g, "");

export interface CartOrderEntry {
  item: MenuItem;
  quantity: number;
}

export function buildWhatsAppUrl(message: string, phoneNumber: string = WHATSAPP_NUMBER): string {
  const cleanNumber = phoneNumber.replace(/[^\d]/g, "");
  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;
}

export function getGeneralOrderMessage(locale: "en" | "id"): string {
  if (locale === "id") {
    return "Halo Kuta Coffee! Saya ingin memesan kopi atau menanyakan informasi lebih lanjut.";
  }
  return "Hi Kuta Coffee! I would like to place an order or ask about your menu.";
}

export function getItemOrderMessage(itemName: string, priceLabel: string, locale: "en" | "id"): string {
  if (locale === "id") {
    return `Halo Kuta Coffee! Saya ingin memesan *${itemName}* (${priceLabel}). Apakah masih tersedia?`;
  }
  return `Hi Kuta Coffee! I would like to order *${itemName}* (${priceLabel}). Is it available?`;
}

export function getCartOrderMessage(
  entries: CartOrderEntry[],
  totalPrice: number,
  locale: "en" | "id",
  options?: { customerName?: string; note?: string }
): string {
  const lines = entries.map(
    ({ item, quantity }, index) =>
      `${index + 1}. *${item.name}* x${quantity} — ${formatIdr(item.priceIdr * quantity)}`
  );

  const trimmedName = options?.customerName?.trim();
  const trimmedNote = options?.note?.trim();

  if (locale === "id") {
    const parts = [
      "Halo Kuta Coffee! Saya ingin memesan:",
      "",
      ...lines,
      "",
      `*Total Estimasi:* ${formatIdr(totalPrice)}`,
    ];
    if (trimmedName) parts.push(`Nama: ${trimmedName}`);
    if (trimmedNote) parts.push(`Catatan: ${trimmedNote}`);
    parts.push("", "Mohon konfirmasi ketersediaannya ya. Terima kasih!");
    return parts.join("\n");
  }

  const parts = [
    "Hi Kuta Coffee! I would like to order:",
    "",
    ...lines,
    "",
    `*Estimated Total:* ${formatIdr(totalPrice)}`,
  ];
  if (trimmedName) parts.push(`Name: ${trimmedName}`);
  if (trimmedNote) parts.push(`Note: ${trimmedNote}`);
  parts.push("", "Please confirm availability. Thank you!");
  return parts.join("\n");
}
