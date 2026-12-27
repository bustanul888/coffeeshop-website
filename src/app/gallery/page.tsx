import type { Metadata } from "next";
import { GalleryClient } from "@/components/gallery/GalleryClient";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Browse photos of Kuta Coffee's bright industrial interior, espresso bar, matcha lattes, pastries, and daily neighborhood vibe.",
};

export default function GalleryPage() {
  return <GalleryClient />;
}
