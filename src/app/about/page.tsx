import type { Metadata } from "next";
import { AboutClient } from "@/components/about/AboutClient";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Discover the story, coffee philosophy, and bright modern industrial space behind Kuta Coffee in Kuta, Lombok.",
};

export default function AboutPage() {
  return <AboutClient />;
}
