import { AboutSection } from "@/components/sections/about-section";
import { ContactSection } from "@/components/sections/contact-section";
import { HeroSection } from "@/components/sections/hero-section";
import { ImageGallery } from "@/components/sections/image-gallery";
import { ServicesSection } from "@/components/sections/services-section";
import { VideoReel } from "@/components/sections/video-reel";
import { WorkCategoriesSection } from "@/components/sections/work-categories-section";
import { WorkMarquee } from "@/components/sections/work-marquee";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main className="flex-1">
        <HeroSection />
        <WorkMarquee />
        <WorkCategoriesSection />
        <ImageGallery />
        <VideoReel />
        <ServicesSection />
        <AboutSection />
        <ContactSection />
      </main>
      <SiteFooter />
    </>
  );
}
