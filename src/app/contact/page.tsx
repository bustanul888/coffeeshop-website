import type { Metadata } from "next";
import { ContactClient } from "@/components/contact/ContactClient";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Find Kuta Coffee in Kuta, Lombok. View opening hours, placeholder address and map, Instagram handle, and WhatsApp contact details.",
};

export default function ContactPage() {
  return <ContactClient />;
}
