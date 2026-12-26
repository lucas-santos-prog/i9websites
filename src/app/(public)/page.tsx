import HomeAboutSection from "@/components/website/sections/HomeAboutSection";
import HomeContactSection from "@/components/website/sections/HomeContactSection";
import HomeHeroSection from "@/components/website/sections/HomeHeroSection";
import HomeProjectsSection from "@/components/website/sections/HomeProjectsSection";

export default function HomePage() {
  return (
    <>
      <HomeHeroSection />
      <HomeAboutSection />
      <HomeProjectsSection />
      <HomeContactSection />
    </>
  );
}
