import { HeroSection } from "@/components/home/HeroSection";
import { AboutPreview } from "@/components/home/AboutPreview";
import { FeaturedMenu } from "@/components/home/FeaturedMenu";
import { AtmosphereSection } from "@/components/home/AtmosphereSection";
import { LocationCta } from "@/components/home/LocationCta";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <AboutPreview />
      <FeaturedMenu />
      <AtmosphereSection />
      <LocationCta />
    </>
  );
}
