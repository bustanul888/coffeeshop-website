export const WHATSAPP_NUMBER = "6281234567890"; // Demo placeholder number — replace with real business number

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
